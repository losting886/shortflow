/**
 * 快手适配器。
 *
 * 快手 Web 接口需要 Cookie + __NS_sig3 签名，插件侧只做两件可靠的事：
 * 1) 分享链接 → 逐跳重定向 → 作品页 → 解析 mp4 直链
 * 2) 未登录时自动生成 `did`（web_ 前缀随机串），这是公开分享页的最低要求
 */
import { FlowError, follow, request } from '../lib/http';
import type { CommentPage, FeedItem, FeedPage, PlayInfo } from '../lib/types';
import { decodeHtmlEntities, num, pick, safeJson, str, truncate } from '../lib/util';

function randomDid(): string {
  let out = 'web_';
  for (let index = 0; index < 32; index += 1) {
    out += '0123456789abcdef'[Math.floor(Math.random() * 16)];
  }
  return out;
}

function withDid(cookie: string): string {
  if (/\bdid=/.test(cookie)) return cookie;
  return `${cookie ? `${cookie}; ` : ''}did=${randomDid()}`;
}

export function extractId(text: string): string {
  const patterns = [/\/photo\/([A-Za-z0-9_-]{6,})/, /photoId=([A-Za-z0-9_-]{6,})/, /\/short-video\/([A-Za-z0-9_-]{6,})/];
  for (const pattern of patterns) {
    const match = pattern.exec(text);
    if (match?.[1]) return match[1];
  }
  return '';
}

interface ApolloPhoto {
  photoId?: string;
  caption?: string;
  photoUrl?: string;
  poster?: string;
  duration?: number;
  userName?: string;
  userId?: string;
  headUrl?: string;
  likeCount?: number;
  viewCount?: number;
  commentCount?: number;
  timestamp?: number;
}

function findPhoto(input: unknown, depth = 0): ApolloPhoto | null {
  if (!input || depth > 9) return null;
  if (Array.isArray(input)) {
    for (const item of input) {
      const found = findPhoto(item, depth + 1);
      if (found) return found;
    }
    return null;
  }
  if (typeof input !== 'object') return null;
  const record = input as Record<string, unknown>;
  if ((record.photoUrl || record.manifest) && (record.photoId || record.caption)) {
    return record as ApolloPhoto;
  }
  for (const value of Object.values(record)) {
    const found = findPhoto(value, depth + 1);
    if (found) return found;
  }
  return null;
}

function parsePage(html: string, id: string): ApolloPhoto | null {
  const apollo = pick(html, /window\.__APOLLO_STATE__\s*=\s*(\{[\s\S]*?\});?\s*<\/script>/);
  if (apollo) {
    const node = findPhoto(safeJson(apollo));
    if (node) return node;
  }
  const initial = pick(html, /window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*?\});?\s*<\/script>/);
  if (initial) {
    const node = findPhoto(safeJson(initial));
    if (node) return node;
  }
  const photoUrl = pick(html, /"photoUrl"\s*:\s*"(https:[^"]+)"/) || pick(html, /<meta property="og:video" content="([^"]+)"/);
  if (!photoUrl) return null;
  return {
    photoId: id,
    caption: decodeHtmlEntities(pick(html, /"caption"\s*:\s*"([^"]*)"/) || pick(html, /<meta property="og:title" content="([^"]*)"/)),
    photoUrl: photoUrl.replace(/\\u002F/g, '/'),
    poster: pick(html, /"poster"\s*:\s*"(https:[^"]+)"/) || pick(html, /<meta property="og:image" content="([^"]+)"/),
    userName: decodeHtmlEntities(pick(html, /"userName"\s*:\s*"([^"]*)"/)),
    likeCount: num(pick(html, /"likeCount"\s*:\s*(\d+)/))
  };
}

function toItem(photo: ApolloPhoto, id: string): FeedItem {
  const url = str(photo.photoUrl).replace(/\\u002F/g, '/').replace(/^http:/, 'https:');
  return {
    id: str(photo.photoId) || id,
    platform: 'kuaishou',
    oid: id,
    title: truncate(decodeHtmlEntities(str(photo.caption)) || '快手作品', 120),
    desc: truncate(decodeHtmlEntities(str(photo.caption)), 300),
    author: str(photo.userName) || '快手用户',
    authorId: str(photo.userId),
    avatar: str(photo.headUrl).replace(/^http:/, 'https:'),
    cover: str(photo.poster).replace(/^http:/, 'https:'),
    duration: Math.round(num(photo.duration) / 1000),
    publishedAt: num(photo.timestamp),
    stats: {
      view: num(photo.viewCount),
      like: num(photo.likeCount),
      comment: num(photo.commentCount),
      share: 0
    },
    pageUrl: url || `https://www.kuaishou.com/short-video/${id}`,
    shape: 'portrait',
    channel: 'link',
    qualityHint: url ? undefined : '未解析到直链'
  };
}

export async function resolveLink(url: string, cookie: string): Promise<FeedItem> {
  const jumped = await follow(url, { platform: 'kuaishou', cookie: withDid(cookie) });
  const id = extractId(jumped.url) || extractId(url);
  if (!id) {
    throw new FlowError('KS_NO_ID', '没能从链接里识别出作品 ID', '请复制快手 App 的「分享 → 复制链接」。');
  }
  const pageUrl = `https://v.m.chenzhongtech.com/fw/photo/${id}`;
  const page = await request(pageUrl, { platform: 'kuaishou', cookie: withDid(cookie) });
  const photo = parsePage(page.body, id);
  if (!photo) {
    throw new FlowError(
      'KS_PARSE',
      '快手作品页结构变化，未能解析',
      '可以在浏览器打开后重试；快手接口对未登录访问限制较多。'
    );
  }
  return toItem(photo, id);
}

export async function listFeed(channel: string): Promise<FeedPage> {
  if (channel === 'link') {
    return {
      platform: 'kuaishou',
      channel,
      items: [],
      next: null,
      notes: ['快手链接模式：复制作品链接后粘贴到流光即可播放。'],
      fetchedAt: Date.now()
    };
  }
  throw new FlowError(
    'KS_SIGNED',
    '快手信息流需要 __NS_sig3 签名，插件无法直连',
    '切到「链接」频道粘贴作品链接；或扫码登录后仍走链接解析（更稳定）。'
  );
}

export async function play(item: FeedItem, cookie: string): Promise<PlayInfo> {
  const id = item.oid || item.id;
  const pageUrl = `https://v.m.chenzhongtech.com/fw/photo/${id}`;
  const page = await request(pageUrl, { platform: 'kuaishou', cookie: withDid(cookie) });
  const photo = parsePage(page.body, id);
  const url = str(photo?.photoUrl).replace(/\\u002F/g, '/');
  if (!url) throw new FlowError('KS_NO_PLAY', '没有取到可播放地址', '该作品可能需要登录或已删除。');
  return {
    url,
    quality: 540,
    label: '快手源',
    expiresAt: Date.now() + 20 * 60 * 1000,
    guest: !cookie
  };
}

export async function comments(): Promise<CommentPage> {
  return {
    items: [],
    next: null,
    total: 0,
    notes: ['快手评论接口需要签名，暂不支持在插件内读取。']
  };
}
