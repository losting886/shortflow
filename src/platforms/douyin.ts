/**
 * 抖音适配器。
 *
 * 抖音的 Web 信息流接口需要 a_bogus 签名，插件进程里无法可靠复现，所以这里走两条稳的路：
 * 1) 分享短链 → 逐跳跟随重定向 → 分享页 HTML → 解析出直链（可用，无需登录）
 * 2) 热榜接口（尽力而为，失败时给出可操作提示，不假装成功）
 */
import { FlowError, follow, request, requestJson } from '../lib/http';
import type { CommentItem, CommentPage, FeedItem, FeedPage, PlayInfo } from '../lib/types';
import { clamp, decodeHtmlEntities, num, pick, safeJson, str, truncate } from '../lib/util';

const SHARE_HOST = 'https://www.iesdouyin.com';

interface VideoNode {
  aweme_id?: string;
  desc?: string;
  create_time?: number;
  author?: { nickname?: string; uid?: string; avatar_thumb?: { url_list?: string[] } };
  video?: {
    duration?: number;
    play_addr?: { url_list?: string[] };
    cover?: { url_list?: string[] };
    origin_cover?: { url_list?: string[] };
    dynamic_cover?: { url_list?: string[] };
    width?: number;
    height?: number;
  };
  statistics?: { digg_count?: number; comment_count?: number; share_count?: number; play_count?: number };
  text_extra?: Array<{ hashtag_name?: string }>;
}

/** 在未知结构的 JSON 里找第一个长得像视频节点的对象。 */
function findVideoNode(input: unknown, depth = 0): VideoNode | null {
  if (!input || depth > 8) return null;
  if (Array.isArray(input)) {
    for (const item of input) {
      const found = findVideoNode(item, depth + 1);
      if (found) return found;
    }
    return null;
  }
  if (typeof input !== 'object') return null;
  const record = input as Record<string, unknown>;
  if (record.aweme_id && record.video) return record as VideoNode;
  if (record.awemeId && record.video) return record as VideoNode;
  for (const value of Object.values(record)) {
    const found = findVideoNode(value, depth + 1);
    if (found) return found;
  }
  return null;
}

function unwrapRouterData(html: string): unknown | null {
  const router = pick(html, /window\._ROUTER_DATA\s*=\s*(\{[\s\S]*?\});?\s*<\/script>/);
  if (router) {
    const parsed = safeJson(router);
    if (parsed) return parsed;
  }
  const render = pick(html, /<script id="RENDER_DATA" type="application\/json">([\s\S]*?)<\/script>/);
  if (render) {
    const parsed = safeJson(decodeHtmlEntities(decodeURIComponent(render)));
    if (parsed) return parsed;
  }
  return null;
}

function firstUrl(list?: string[] | null): string {
  if (!list || !list.length) return '';
  const https = list.filter((item) => typeof item === 'string' && item.startsWith('http'));
  return (https.find((item) => item.includes('play') && !item.includes('playwm')) || https[0] || '').replace(
    /^http:/,
    'https:'
  );
}

function toItem(node: VideoNode): FeedItem {
  const id = str(node.aweme_id);
  const video = node.video || {};
  const play = firstUrl(video.play_addr?.url_list);
  const cover = firstUrl(video.origin_cover?.url_list) || firstUrl(video.cover?.url_list);
  const width = num(video.width);
  const height = num(video.height);
  return {
    id,
    platform: 'douyin',
    oid: id,
    title: truncate(str(node.desc).trim() || '抖音视频', 120),
    desc: truncate(str(node.desc), 300),
    author: str(node.author?.nickname) || '抖音用户',
    authorId: str(node.author?.uid),
    avatar: firstUrl(node.author?.avatar_thumb?.url_list),
    cover,
    duration: Math.round(num(video.duration) / 1000),
    publishedAt: num(node.create_time) * 1000,
    stats: {
      view: num(node.statistics?.play_count),
      like: num(node.statistics?.digg_count),
      comment: num(node.statistics?.comment_count),
      share: num(node.statistics?.share_count)
    },
    tags: (node.text_extra || []).map((tag) => str(tag.hashtag_name)).filter(Boolean).slice(0, 4),
    pageUrl: `https://www.douyin.com/video/${id}`,
    shape: width && height ? (width / height < 0.8 ? 'portrait' : 'landscape') : 'portrait',
    channel: 'link',
    qualityHint: play ? undefined : '未解析到直链'
  };
}

/** 从任意文本里抓 aweme id。 */
export function extractId(text: string): string {
  const patterns = [/\/video\/(\d{6,})/, /modal_id=(\d{6,})/, /aweme_id=(\d{6,})/, /(\d{19})/];
  for (const pattern of patterns) {
    const match = pattern.exec(text);
    if (match?.[1]) return match[1];
  }
  return '';
}

export async function resolveLink(url: string, cookie: string): Promise<FeedItem> {
  const jumped = await follow(url, { platform: 'douyin', cookie });
  const finalUrl = jumped.url;
  const id = extractId(finalUrl) || extractId(url);
  if (!id) {
    throw new FlowError('DY_NO_ID', '没能从链接里识别出视频 ID', '请确认复制的是抖音 App 的「分享 → 复制链接」。');
  }
  const pageUrl = `${SHARE_HOST}/share/video/${id}/`;
  const page = await request(pageUrl, { platform: 'douyin', cookie, retry: 1 });
  if (page.status >= 400) {
    throw new FlowError('DY_SHARE', `分享页返回 HTTP ${page.status}`, '链接可能已失效，或该视频被设为私密。', page.status);
  }
  const data = unwrapRouterData(page.body);
  const node = findVideoNode(data);
  if (node) {
    const item = toItem(node);
    if (!item.cover) {
      item.cover = pick(page.body, /<meta property="og:image" content="([^"]+)"/);
    }
    return item;
  }

  // 兜底：直接正则抓播放地址与标题，页面结构大改时仍能播。
  const play = pick(page.body, /"play_addr"\s*:\s*\{[^}]*"url_list"\s*:\s*\["([^"]+)"/) ||
    pick(page.body, /<meta property="og:video" content="([^"]+)"/);
  if (!play) {
    throw new FlowError(
      'DY_PARSE',
      '抖音分享页结构变化，未能解析',
      '可以改用「粘贴分享文案」，或在浏览器里打开后用 AI 的 resolve_link 工具再试。'
    );
  }
  return {
    id,
    platform: 'douyin',
    oid: id,
    title: decodeHtmlEntities(pick(page.body, /<meta property="og:title" content="([^"]+)"/) || '抖音视频'),
    author: decodeHtmlEntities(pick(page.body, /"nickname"\s*:\s*"([^"]+)"/) || '抖音用户'),
    cover: pick(page.body, /<meta property="og:image" content="([^"]+)"/).replace(/^http:/, 'https:'),
    duration: 0,
    stats: { view: 0, like: 0, comment: 0, share: 0 },
    pageUrl: `https://www.douyin.com/video/${id}`,
    shape: 'portrait',
    channel: 'link'
  };
}

export async function listFeed(channel: string, cursor: string | null, cookie: string): Promise<FeedPage> {
  if (channel === 'link') {
    return {
      platform: 'douyin',
      channel,
      items: [],
      next: null,
      notes: ['抖音链接模式：在抖音里点「分享 → 复制链接」，回到流光粘贴即可播放。'],
      fetchedAt: Date.now()
    };
  }

  // 热榜：命中就返回一批可解析的作品，命中不了就给出可操作提示。
  if (channel === 'hot') {
    try {
      const { data } = await requestJson<{
        status_code?: number;
        aweme_list?: VideoNode[];
        data?: { aweme_list?: VideoNode[]; list?: VideoNode[] };
        word_list?: unknown;
      }>(`${SHARE_HOST}/web/api/v2/hotsearch/billboard/aweme/?aid=6383&count=20`, {
        platform: 'douyin',
        cookie
      });
      const list = data.aweme_list || data.data?.aweme_list || data.data?.list || [];
      if (list.length) {
        return {
          platform: 'douyin',
          channel,
          items: list.map(toItem).filter((item) => item.id),
          next: null,
          notes: ['热榜接口未签名，内容可能滞后；下拉可刷新。'],
          fetchedAt: Date.now()
        };
      }
    } catch {
      /* 落到下面的提示 */
    }
    throw new FlowError(
      'DY_SIGNED',
      '抖音热榜需要签名参数，插件无法直连',
      '改「链接」频道，或在抖音复制链接后粘贴进来；也可以扫码登录后重试（仍受签名限制）。'
    );
  }

  throw new FlowError('DY_CHANNEL', `未知频道 ${channel}`);
}

export async function play(item: FeedItem, cookie: string): Promise<PlayInfo> {
  if (!item.id) throw new FlowError('DY_NO_ID', '缺少视频 ID');
  const detail = await resolveLink(`https://www.douyin.com/video/${item.id}`, cookie);
  const page = await request(`${SHARE_HOST}/share/video/${item.id}/`, { platform: 'douyin', cookie });
  const data = unwrapRouterData(page.body);
  const node = findVideoNode(data);
  const url = firstUrl(node?.video?.play_addr?.url_list) ||
    pick(page.body, /"play_addr"\s*:\s*\{[^}]*"url_list"\s*:\s*\["([^"]+)"/);
  if (!url) {
    throw new FlowError('DY_NO_PLAY', '没有取到可播放地址', '可能是图文作品或需要登录。');
  }
  return {
    url,
    quality: 480,
    label: '抖音源',
    expiresAt: Date.now() + 20 * 60 * 1000,
    guest: !cookie,
    backups: (node?.video?.play_addr?.url_list || []).slice(1)
  };
}

export async function comments(item: FeedItem): Promise<CommentPage> {
  const note: CommentItem[] = [];
  return {
    items: note,
    next: null,
    total: 0,
    notes: ['抖音评论接口需要签名，当前仅支持在 App 内查看；B 站视频可在流光里直接看评论。']
  };
}

export function hotKeywords(): string[] {
  return ['#今日热点', '#生活记录', '#旅行', '#美食', '#宠物'];
}

export const clampCount = (value: number) => clamp(value, 0, Number.MAX_SAFE_INTEGER);
