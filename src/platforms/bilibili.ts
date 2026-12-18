/**
 * B 站适配器。
 *
 * 走的是网页端公开接口，不需要签名：
 * - 列表：/x/web-interface/popular、/x/web-interface/ranking/v2
 * - 播放：/x/player/playurl?platform=html5 —— 返回单文件 mp4，WebView 可直接播，不校验 Referer
 * - 评论：/x/v2/reply
 * 登录后才可用的：点赞、投币、收藏（需要 SESSDATA + bili_jct 里的 csrf）。
 */
import { createHash } from 'crypto';
import { hostCall } from '@jieapi/plugin-sdk';
import { getDeviceId } from '../lib/store';
import { FlowError, PROFILES, request, requestJson, setCookies } from '../lib/http';
import type {
  AuthStatus,
  CommentEmote,
  CommentItem,
  CommentPage,
  FeedItem,
  FeedPage,
  PlayInfo,
  SeasonEpisode,
  SeasonInfo,
  UpInfo,
  VideoDetail,
  VideoPagePart
} from '../lib/types';
import { cookieHeader, num, parseCookie, safeJson, str, truncate } from '../lib/util';

const API = 'https://api.bilibili.com';

/** 没有登录态时也必须带 buvid3，否则 view / search 会直接 412。 */
async function ensureBuvid(cookie: string): Promise<string> {
  if (/\bbuvid3=/.test(cookie)) return cookie;
  const buvid = await getDeviceId();
  return `${cookie ? `${cookie}; ` : ''}buvid3=${buvid}`;
}
const PASSPORT = 'https://passport.bilibili.com';

export const CHANNELS = [
  { id: 'popular', name: '热门', hint: '全站综合热度' },
  { id: 'ranking', name: '排行榜', hint: '每小时更新' },
  { id: 'weekly', name: '每周必看', hint: '编辑精选' }
];

interface BiliStat {
  view?: number;
  like?: number;
  reply?: number;
  share?: number;
  coin?: number;
  favorite?: number;
  danmaku?: number;
}

interface BiliVideo {
  aid?: number;
  bvid?: string;
  cid?: number;
  pic?: string;
  title?: string;
  desc?: string;
  duration?: number;
  pubdate?: number;
  tname?: string;
  videos?: number;
  owner?: { mid?: number; name?: string; face?: string };
  stat?: BiliStat;
  rights?: { pay?: number };
  dimension?: { width?: number; height?: number };
  argue_info?: { argue_msg?: string; argue_type?: number; argue_link?: string };
  pages?: Array<{ cid?: number; page?: number; part?: string; duration?: number }>;
  ugc_season?: UgcSeason | null;
}

interface UgcSeason {
  id?: number;
  title?: string;
  intro?: string;
  ep_count?: number;
  cover?: string;
  sections?: Array<{
    episodes?: Array<{
      id?: number;
      aid?: number;
      cid?: number;
      bvid?: string;
      title?: string;
      arc?: {
        aid?: number;
        cid?: number;
        title?: string;
        pic?: string;
        duration?: number;
        pubdate?: number;
        stat?: BiliStat;
        desc?: string;
        owner?: { mid?: number; name?: string; face?: string };
      };
    }>;
  }>;
}

function shapeOf(dimension?: { width?: number; height?: number }): FeedItem['shape'] {
  const w = num(dimension?.width);
  const h = num(dimension?.height);
  if (!w || !h) return 'landscape';
  const ratio = w / h;
  if (ratio < 0.8) return 'portrait';
  if (ratio < 1.2) return 'square';
  return 'landscape';
}

/** 付费 / 大会员专享的作品在 html5 取流接口上会直接 -404，先筛掉。 */
function playable(video: BiliVideo): boolean {
  return !video.rights?.pay;
}

function toItem(video: BiliVideo, channel: string): FeedItem {
  const bvid = str(video.bvid);
  const pic = str(video.pic).replace(/^http:/, 'https:');
  const stat = video.stat || {};
  return {
    id: bvid || String(video.aid || ''),
    platform: 'bilibili',
    cid: num(video.cid),
    oid: String(video.aid || ''),
    title: str(video.title) || '未命名视频',
    desc: truncate(str(video.desc), 220),
    author: str(video.owner?.name) || '未知 UP 主',
    authorId: String(video.owner?.mid || ''),
    avatar: str(video.owner?.face).replace(/^http:/, 'https:'),
    cover: pic,
    duration: num(video.duration),
    publishedAt: num(video.pubdate) * 1000,
    stats: {
      view: num(stat.view),
      like: num(stat.like),
      comment: num(stat.reply),
      share: num(stat.share),
      coin: num(stat.coin),
      fav: num(stat.favorite)
    },
    tags: [str(video.tname)].filter(Boolean),
    pageUrl: bvid ? `https://www.bilibili.com/video/${bvid}` : 'https://www.bilibili.com',
    shape: shapeOf(video.dimension),
    channel,
    tname: str(video.tname) || undefined,
    argue: str(video.argue_info?.argue_msg) || undefined,
    videos: num(video.videos) || undefined
  };
}

export async function listFeed(
  channel: string,
  cursor: string | null,
  cookie: string
): Promise<FeedPage> {
  cookie = await ensureBuvid(cookie);
  const headers: Record<string, string> = {
    Accept: 'application/json',
    Referer: 'https://www.bilibili.com/v/popular/all'
  };

  if (channel === 'ranking') {
    const { data } = await requestJson<{ code: number; message: string; data?: { list?: BiliVideo[] } }>(
      `${API}/x/web-interface/ranking/v2?rid=0&type=all`,
      { platform: 'bilibili', cookie, headers }
    );
    if (data.code !== 0) throw new FlowError('BILI_API', data.message || '排行榜接口异常');
    const list = data.data?.list || [];
    return {
      platform: 'bilibili',
      channel,
      items: list.filter(playable).map((video) => toItem(video, channel)),
      next: null,
      notes: [],
      fetchedAt: Date.now()
    };
  }

  if (channel === 'weekly') {
    let list: BiliVideo[] = [];
    const numbers: number[] = [];
    try {
      const { data: listData } = await requestJson<{
        code: number;
        data?: { list?: Array<{ number?: number }> };
      }>(`${API}/x/web-interface/popular/series/list`, { platform: 'bilibili', cookie, headers });
      const latest = num(listData.data?.list?.[0]?.number);
      if (latest) numbers.push(latest);
    } catch {
      /* 取不到期号时直接试第 1 期 */
    }
    if (!numbers.includes(1)) numbers.push(1);
    for (const number of numbers) {
      try {
        const { data: weekData } = await requestJson<{ code: number; data?: { list?: BiliVideo[] } }>(
          `${API}/x/web-interface/popular/series/one?number=${number}`,
          { platform: 'bilibili', cookie, headers }
        );
        list = weekData.data?.list || [];
        if (list.length) break;
      } catch {
        /* 换一个期号 / 降级 */
      }
    }
    if (!list.length) {
      const { data: fallback } = await requestJson<{
        code: number;
        message: string;
        data?: { list?: BiliVideo[] };
      }>(`${API}/x/web-interface/popular?ps=20&pn=1`, { platform: 'bilibili', cookie, headers });
      if (fallback.code !== 0) throw new FlowError('BILI_API', fallback.message || '热门接口返回异常', '稍后重试，或切换频道。');
      return {
        platform: 'bilibili',
        channel,
        items: (fallback.data?.list || []).filter(playable).map((video) => toItem(video, channel)),
        next: null,
        notes: ['「每周必看」接口暂时受限（可能被风控），先为你展示热门内容。'],
        fetchedAt: Date.now()
      };
    }
    return {
      platform: 'bilibili',
      channel,
      items: list.filter(playable).map((video) => toItem(video, channel)),
      next: null,
      notes: [],
      fetchedAt: Date.now()
    };
  }

  const pn = cursor ? Math.max(1, parseInt(cursor, 10) || 1) : 1;
  const { data } = await requestJson<{
    code: number;
    message: string;
    data?: { list?: BiliVideo[]; no_more?: boolean };
  }>(`${API}/x/web-interface/popular?ps=20&pn=${pn}`, { platform: 'bilibili', cookie, headers });

  if (data.code !== 0) {
    throw new FlowError('BILI_API', data.message || '热门接口返回异常', '稍后重试，或切换频道。');
  }
  const list = data.data?.list || [];
  return {
    platform: 'bilibili',
    channel,
    items: list.filter(playable).map((video) => toItem(video, channel)),
    next: data.data?.no_more ? null : String(pn + 1),
    notes: [],
    fetchedAt: Date.now()
  };
}

export async function play(item: FeedItem, cookie: string, tier: string): Promise<PlayInfo> {
  cookie = await ensureBuvid(cookie);
  if (!item.id) throw new FlowError('BILI_NEED_DETAIL', '缺少视频号，无法取播放地址');
  if (!item.cid) {
    // 搜索结果只带 bvid，播放前补一次 cid。
    const detailed = await detailByBvid(item.id, cookie);
    item.cid = detailed.cid;
    item.oid = item.oid || detailed.oid;
    item.duration = item.duration || detailed.duration;
  }
  const guest = !cookie;
  const qn = guest ? 32 : tier === 'low' ? 16 : tier === 'high' ? 64 : 64;

  const { data } = await requestJson<{
    code: number;
    message: string;
    data?: {
      quality: number;
      format: string;
      durl?: Array<{ url: string; length: number; order: number }>;
      accept_quality?: number[];
      accept_description?: string[];
    };
  }>(
    `${API}/x/player/playurl?bvid=${encodeURIComponent(item.id)}&cid=${item.cid}&qn=${qn}&fnval=0&platform=html5&high_quality=1`,
    {
      platform: 'bilibili',
      cookie,
      headers: { Referer: item.pageUrl, Accept: 'application/json' }
    }
  );

  if (data.code !== 0) {
    throw new FlowError(
      'BILI_PLAY',
      data.message || '取播放地址失败',
      '可能是视频需要大会员或已下架；试试下一个视频。'
    );
  }
  const durl = data.data?.durl || [];
  if (!durl.length) {
    throw new FlowError('BILI_PLAY_EMPTY', '该视频没有可直链播放的分片', '这类视频通常需要 DASH，WebView 无法播放。');
  }

  const quality = num(data.data?.quality);
  const label = quality >= 64 ? '高清 720P' : quality >= 32 ? '清晰 480P' : '流畅 360P';
  const urls = durl.slice().sort((a, b) => a.order - b.order).map((part) => part.url);
  return {
    url: urls[0],
    backups: urls.slice(1),
    quality,
    label,
    expiresAt: Date.now() + 25 * 60 * 1000,
    guest
  };
}

/* ── 评论（WBI 签名 + 旧接口回退） ── */

const MIXIN_TAB = [
  46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39,
  12, 38, 41, 13, 37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63,
  57, 62, 11, 36, 20, 34, 44, 52
];

let wbiKeysCache: { at: number; img: string; sub: string } | null = null;

function keyFromUrl(value: unknown): string {
  const file = str(value).split('/').pop() || '';
  return file.split('.')[0] || '';
}

async function getWbiKeys(cookie: string): Promise<{ img: string; sub: string }> {
  if (wbiKeysCache && Date.now() - wbiKeysCache.at < 4 * 60 * 60 * 1000) return wbiKeysCache;
  try {
    const { data } = await requestJson<{
      code: number;
      data?: { wbi_img?: { img_url?: string; sub_url?: string } };
    }>(`${API}/x/web-interface/nav`, { platform: 'bilibili', cookie });
    const img = keyFromUrl(data.data?.wbi_img?.img_url);
    const sub = keyFromUrl(data.data?.wbi_img?.sub_url);
    if (img && sub) {
      wbiKeysCache = { at: Date.now(), img, sub };
      return wbiKeysCache;
    }
  } catch {
    /* 取不到签名密钥时回退旧接口 */
  }
  return { img: '', sub: '' };
}

function signWbi(params: Record<string, string | number>, img: string, sub: string): string {
  const raw = img + sub;
  const mixin = MIXIN_TAB.map((index) => raw[index] || '').join('').slice(0, 32);
  const withTs: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) withTs[key] = String(value);
  withTs.wts = String(Math.floor(Date.now() / 1000));
  const query = Object.keys(withTs)
    .sort()
    .map((key) => {
      const cleaned = withTs[key].replace(/[!'()*]/g, '');
      return `${encodeURIComponent(key)}=${encodeURIComponent(cleaned)}`;
    })
    .join('&');
  const rid = createHash('md5')
    .update(query + mixin)
    .digest('hex');
  return `${query}&w_rid=${rid}`;
}

function loggedCookie(cookie: string): boolean {
  return /(?:^|;\s*)SESSDATA=/.test(cookie);
}

function httpsUrl(value: unknown): string {
  const text = str(value);
  if (!text) return '';
  if (text.startsWith('//')) return `https:${text}`;
  return text.replace(/^http:/, 'https:');
}

interface RawReply {
  rpid?: number;
  mid?: number;
  like?: number;
  rcount?: number;
  ctime?: number;
  member?: {
    uname?: string;
    avatar?: string;
    level_info?: { current_level?: number };
    vip?: { vipStatus?: number; vipType?: number };
  };
  content?: {
    message?: string;
    jump_url?: Record<string, string>;
    emote?: Record<string, { url?: string; text?: string }>;
    pictures?: Array<{ img_src?: string }>;
  };
  reply_control?: { location?: string; time_desc?: string; is_top?: boolean };
  up_action?: { like?: boolean };
  replies?: RawReply[];
}

interface RawReplyData {
  replies?: RawReply[] | null;
  top_replies?: RawReply[] | null;
  upper?: { top?: RawReply | null } | null;
  top?: RawReply | null;
  page?: { count?: number; acount?: number; num?: number; size?: number } | null;
  cursor?: {
    is_end?: boolean;
    next?: number;
    all_count?: number;
    pagination_reply?: { next_offset?: string } | null;
  } | null;
}

function parseReply(raw: RawReply, ownerMid?: string, rootId?: string): CommentItem {
  const member = raw.member || {};
  const content = raw.content || {};
  const control = raw.reply_control || {};
  const jump: Record<string, string> = {};
  for (const [key, value] of Object.entries(content.jump_url || {})) {
    if (key && value) jump[key] = httpsUrl(value);
  }
  const emotes: Record<string, CommentEmote> = {};
  for (const [key, value] of Object.entries(content.emote || {})) {
    const url = httpsUrl(value?.url);
    if (key && url) emotes[key] = { text: str(value?.text) || key, url };
  }
  const pictures = (content.pictures || [])
    .map((pic) => httpsUrl(pic?.img_src))
    .filter(Boolean)
    .slice(0, 4);
  const location = str(control.location).replace(/^IP属地[:：]\s*/, '');
  const preview = (raw.replies || []).slice(0, 3).map((row) => parseReply(row, ownerMid, String(raw.rpid || '')));
  const level = num(member.level_info?.current_level);
  const vip = num(member.vip?.vipStatus) === 1 || num(member.vip?.vipType) > 0;
  const item: CommentItem = {
    id: String(raw.rpid || ''),
    user: str(member.uname) || '匿名用户',
    avatar: httpsUrl(member.avatar),
    content: str(content.message),
    likes: num(raw.like),
    replies: num(raw.rcount),
    time: num(raw.ctime) * 1000,
    location,
    isUp: Boolean(raw.up_action?.like),
    isOwner: Boolean(ownerMid && String(raw.mid || '') === String(ownerMid)),
    level: level || undefined,
    vip,
    timeDesc: str(control.time_desc),
    pinned: Boolean(control.is_top),
    jumpUrl: Object.keys(jump).length ? jump : undefined,
    emotes: Object.keys(emotes).length ? emotes : undefined,
    pictures: pictures.length ? pictures : undefined,
    replyPreview: preview.length ? preview : undefined,
    rootId
  };
  return item;
}

async function ensureOid(item: FeedItem, cookie: string): Promise<string> {
  if (item.oid) return item.oid;
  if (!/^BV/i.test(item.id)) return item.oid || '';
  const detailed = await fetchView(`bvid=${encodeURIComponent(item.id)}`, cookie);
  item.oid = detailed.oid || item.oid;
  item.cid = item.cid || detailed.cid;
  item.authorId = item.authorId || detailed.authorId;
  return item.oid || '';
}

function collectReplies(data: RawReplyData, ownerMid: string | undefined, pageSize: number): { items: CommentItem[]; total: number; next: string | null } {
  const seen = new Map<string, CommentItem>();
  const add = (raw: RawReply, pinned = false) => {
    const parsed = parseReply(raw, ownerMid);
    if (!parsed.id) return;
    const exists = seen.get(parsed.id);
    if (exists) {
      if (pinned) exists.pinned = true;
      return;
    }
    parsed.pinned = pinned || parsed.pinned;
    seen.set(parsed.id, parsed);
  };
  for (const row of data.top_replies || []) add(row, true);
  if (data.upper?.top) add(data.upper.top, true);
  if (data.top) add(data.top, true);
  for (const row of data.replies || []) add(row, false);
  const items = Array.from(seen.values());
  const cursor = data.cursor;
  const total = num(cursor?.all_count) || num(data.page?.count) || num(data.page?.acount) || items.length;
  let next: string | null = null;
  if (cursor) {
    if (!cursor.is_end) {
      next = str(cursor.pagination_reply?.next_offset) || (cursor.next ? String(cursor.next) : '') || null;
    }
  } else if (data.page) {
    const numPage = num(data.page.num) || 1;
    next = items.length >= pageSize ? String(numPage + 1) : null;
  }
  return { items, total, next };
}

export async function comments(
  item: FeedItem,
  cursor: string | null,
  sort: 'hot' | 'new',
  pageSize: number,
  cookie: string
): Promise<CommentPage> {
  cookie = await ensureBuvid(cookie);
  const oid = await ensureOid(item, cookie);
  if (!oid) throw new FlowError('BILI_NO_OID', '缺少评论区 ID');
  const offset = cursor || '';
  const keys = await getWbiKeys(cookie);
  let raw: RawReplyData | null = null;
  let errorMessage = '';

  if (keys.img && keys.sub) {
    try {
      const query = signWbi(
        {
          oid,
          type: 1,
          mode: sort === 'new' ? 2 : 3,
          pagination_str: JSON.stringify({ offset }),
          plat: 1,
          seek_rpid: '',
          web_location: 1315875
        },
        keys.img,
        keys.sub
      );
      const { data } = await requestJson<{ code: number; message: string; data?: RawReplyData }>(
        `${API}/x/v2/reply/wbi/main?${query}`,
        { platform: 'bilibili', cookie, headers: { Referer: item.pageUrl } }
      );
      if (data.code === 0 && data.data) raw = data.data;
      else errorMessage = data.message || '';
    } catch {
      /* 回退旧接口 */
    }
  }

  if (!raw) {
    const pn = Math.max(1, parseInt(cursor || '1', 10) || 1);
    const { data } = await requestJson<{ code: number; message: string; data?: RawReplyData }>(
      `${API}/x/v2/reply?type=1&oid=${oid}&sort=${sort === 'hot' ? 2 : 0}&ps=${pageSize}&pn=${pn}&nohot=0`,
      { platform: 'bilibili', cookie, headers: { Referer: item.pageUrl } }
    );
    if (data.code === -404) return { items: [], next: null, total: 0, notes: ['这个视频还没有评论'] };
    if (data.code !== 0 || !data.data) {
      throw new FlowError('BILI_COMMENT', data.message || errorMessage || '评论接口异常', '可能被风控，稍后再试。');
    }
    raw = data.data;
  }

  const collected = collectReplies(raw, item.authorId, pageSize);
  const notes: string[] = [];
  if (!loggedCookie(cookie) && collected.total > collected.items.length) {
    notes.push('未登录时 B 站只返回部分精选评论，登录后可加载全部评论。');
  }
  return { items: collected.items, next: collected.next, total: collected.total, notes };
}

export async function replies(
  item: FeedItem,
  rootId: string,
  cursor: string | null,
  cookie: string
): Promise<CommentPage> {
  cookie = await ensureBuvid(cookie);
  const oid = await ensureOid(item, cookie);
  if (!oid) throw new FlowError('BILI_NO_OID', '缺少评论区 ID');
  const pn = Math.max(1, parseInt(cursor || '1', 10) || 1);
  const { data } = await requestJson<{ code: number; message: string; data?: RawReplyData }>(
    `${API}/x/v2/reply/reply?type=1&oid=${oid}&root=${encodeURIComponent(rootId)}&ps=20&pn=${pn}&nohot=0`,
    { platform: 'bilibili', cookie, headers: { Referer: item.pageUrl } }
  );
  if (data.code === -404) return { items: [], next: null, total: 0, notes: [] };
  if (data.code !== 0 || !data.data) {
    throw new FlowError('BILI_REPLY', data.message || '回复接口异常', '可能被风控，稍后再试。');
  }
  const rows = data.data.replies || [];
  const items = rows.map((row) => parseReply(row, item.authorId, rootId));
  const total = num(data.data.page?.count) || items.length;
  const next = rows.length >= 20 ? String(pn + 1) : null;
  const notes: string[] = [];
  if (!loggedCookie(cookie) && total > items.length) {
    notes.push('未登录时只能加载部分回复，登录后可查看全部。');
  }
  return { items, next, total, notes };
}

interface ViewData extends BiliVideo {
  pages?: Array<{ cid?: number; page?: number; part?: string; duration?: number }>;
}

async function fetchView(query: string, cookie: string): Promise<FeedItem> {
  cookie = await ensureBuvid(cookie);
  const { data } = await requestJson<{ code: number; message: string; data?: ViewData }>(
    `${API}/x/web-interface/view?${query}`,
    { platform: 'bilibili', cookie }
  );
  if (data.code !== 0 || !data.data) {
    throw new FlowError('BILI_VIEW', data.message || '取视频信息失败', '视频可能已删除或需要登录。');
  }
  const view = data.data;
  const cid = num(view.cid) || num(view.pages?.[0]?.cid);
  return toItem({ ...view, cid }, 'link');
}

export async function detailByBvid(bvid: string, cookie: string): Promise<FeedItem> {
  return fetchView(`bvid=${encodeURIComponent(bvid)}`, cookie);
}

export async function detailByAid(aid: string, cookie: string): Promise<FeedItem> {
  return fetchView(`aid=${encodeURIComponent(aid)}`, cookie);
}

interface DetailCard {
  card?: {
    mid?: number | string;
    name?: string;
    face?: string;
    sign?: string;
    fans?: number;
    level_info?: { current_level?: number };
  };
  follower?: number;
  archive_count?: number;
  like_num?: number;
  following?: boolean;
}

interface DetailPayload {
  View?: ViewData & {
    argue_info?: { argue_msg?: string; argue_type?: number; argue_link?: string };
    ugc_season?: UgcSeason | null;
    videos?: number;
    tname?: string;
    desc?: string;
    stat?: BiliStat;
    owner?: { mid?: number; name?: string; face?: string };
    dimension?: { width?: number; height?: number };
    pages?: Array<{ cid?: number; page?: number; part?: string; duration?: number }>;
  };
  Card?: DetailCard;
  Tags?: Array<{ tag_name?: string }>;
  Related?: BiliVideo[];
}

const detailCache = new Map<string, { at: number; value: VideoDetail }>();

/** 视频详情页聚合接口：基础信息 + UP 主卡片 + 标签 + 相关推荐。 */
export async function detail(item: FeedItem, cookie: string, force = false): Promise<VideoDetail> {
  const cacheKey = item.id;
  const hit = detailCache.get(cacheKey);
  if (!force && hit && Date.now() - hit.at < 3 * 60 * 1000) return JSON.parse(JSON.stringify(hit.value)) as VideoDetail;

  cookie = await ensureBuvid(cookie);
  const query = /^BV/i.test(item.id)
    ? `bvid=${encodeURIComponent(item.id)}`
    : `aid=${encodeURIComponent(item.oid || item.id)}`;
  const { data } = await requestJson<{ code: number; message: string; data?: DetailPayload }>(
    `${API}/x/web-interface/view/detail?${query}`,
    { platform: 'bilibili', cookie, headers: { Referer: 'https://www.bilibili.com/' } }
  );
  let payload: DetailPayload | null = data.data || null;
  if (data.code !== 0 || !payload || !payload.View) {
    const viewRes = await requestJson<{ code: number; message: string; data?: DetailPayload['View'] }>(
      `${API}/x/web-interface/view?${query}`,
      { platform: 'bilibili', cookie }
    );
    if (viewRes.data.code !== 0 || !viewRes.data.data) {
      throw new FlowError(
        'BILI_DETAIL',
        viewRes.data.message || data.message || '取视频详情失败',
        '视频可能已删除或网络异常，稍后再试。'
      );
    }
    payload = { View: viewRes.data.data };
  }

  const view = payload.View as NonNullable<DetailPayload['View']>;
  const cid = num(view.cid) || num(view.pages?.[0]?.cid) || item.cid || 0;
  const enriched: FeedItem = {
    ...toItem({ ...view, cid, argue_info: view.argue_info }, 'detail'),
    desc: str(view.desc),
    cover: httpsUrl(view.pic) || item.cover,
    oid: String(view.aid || item.oid || ''),
    cid,
    authorId: String(view.owner?.mid || item.authorId || ''),
    avatar: httpsUrl(view.owner?.face) || item.avatar,
    tags: [str(view.tname)].filter(Boolean),
    tname: str(view.tname) || item.tname,
    argue: str(view.argue_info?.argue_msg) || undefined,
    videos: num(view.videos) || 1
  };

  const rawCard = payload.Card || {};
  const cardInfo = rawCard.card || {};
  const upName = str(cardInfo.name) || str(view.owner?.name) || item.author || '';
  const up: UpInfo | null = upName
    ? {
        mid: String(cardInfo.mid || view.owner?.mid || item.authorId || ''),
        name: upName,
        avatar: httpsUrl(cardInfo.face) || httpsUrl(view.owner?.face) || item.avatar,
        sign: str(cardInfo.sign),
        fans: num(rawCard.follower ?? cardInfo.fans),
        archives: num(rawCard.archive_count),
        likes: num(rawCard.like_num),
        level: num(cardInfo.level_info?.current_level) || undefined,
        following: Boolean(rawCard.following)
      }
    : null;

  const tagList: string[] = [];
  for (const row of payload.Tags || []) {
    const name = str(row.tag_name);
    if (name && !tagList.includes(name)) tagList.push(name);
  }

  const related: FeedItem[] = (payload.Related || [])
    .filter((row) => playable(row) && str(row.bvid) && str(row.bvid) !== enriched.id)
    .map((row) => toItem(row, 'related'))
    .slice(0, 24);

  let season: SeasonInfo | null = null;
  const ugc = view.ugc_season;
  if (ugc && Array.isArray(ugc.sections)) {
    const episodes: SeasonEpisode[] = [];
    for (const section of ugc.sections) {
      for (const ep of section.episodes || []) {
        const arc = ep.arc || {};
        const bvid = str(ep.bvid);
        if (!bvid) continue;
        episodes.push({
          id: bvid,
          aid: String(ep.aid || arc.aid || ''),
          cid: num(ep.cid) || num(arc.cid),
          title: str(ep.title) || str(arc.title) || '未命名',
          cover: httpsUrl(arc.pic),
          duration: num(arc.duration),
          view: num(arc.stat?.view),
          publishedAt: num(arc.pubdate) * 1000
        });
      }
    }
    if (episodes.length) {
      const currentIndex = episodes.findIndex((row) => row.id === enriched.id);
      season = {
        id: String(ugc.id || ''),
        title: str(ugc.title) || '合集',
        intro: str(ugc.intro),
        epCount: num(ugc.ep_count) || episodes.length,
        episodes,
        currentIndex
      };
    }
  }

  const pages: VideoPagePart[] = (view.pages || []).map((part, index) => ({
    cid: num(part.cid),
    page: num(part.page) || index + 1,
    part: str(part.part) || `P${index + 1}`,
    duration: num(part.duration)
  }));

  const value: VideoDetail = {
    item: enriched,
    up,
    tags: tagList.length ? tagList : [str(view.tname)].filter(Boolean),
    related,
    season,
    pages,
    argue: str(view.argue_info?.argue_msg),
    guest: !loggedCookie(cookie)
  };
  detailCache.set(cacheKey, { at: Date.now(), value });
  return value;
}

export async function nav(cookie: string): Promise<AuthStatus> {  if (!cookie) {
    return { platform: 'bilibili', loggedIn: false, cookieKeys: 0 };
  }
  const keys = Object.keys(parseCookie(cookie)).length;
  try {
    const { data } = await requestJson<{
      code: number;
      data?: {
        isLogin?: boolean;
        uname?: string;
        face?: string;
        mid?: number;
        money?: number;
        level_info?: { current_level?: number };
      };
    }>(`${API}/x/web-interface/nav`, { platform: 'bilibili', cookie });
    const info = data.data;
    return {
      platform: 'bilibili',
      loggedIn: Boolean(info?.isLogin),
      name: str(info?.uname) || undefined,
      avatar: str(info?.face).replace(/^http:/, 'https:') || undefined,
      mid: info?.mid ? String(info.mid) : undefined,
      cookieKeys: keys
    };
  } catch {
    return { platform: 'bilibili', loggedIn: false, cookieKeys: keys, expiresHint: 'Cookie 可能已失效' };
  }
}

/* ── 互动 ── */

function csrfOf(cookie: string): string {
  const token = parseCookie(cookie).bili_jct;
  if (!token) {
    throw new FlowError('BILI_NO_CSRF', 'Cookie 里缺少 bili_jct，无法执行写操作', '重新扫码登录一次即可补齐。');
  }
  return token;
}

async function postAction(path: string, body: Record<string, string | number>, cookie: string, item: FeedItem) {
  const payload = new URLSearchParams();
  for (const [key, value] of Object.entries(body)) payload.set(key, String(value));
  const result = await request(`${API}${path}`, {
    platform: 'bilibili',
    method: 'POST',
    body: payload.toString(),
    cookie,
    headers: { Referer: item.pageUrl, 'Content-Type': 'application/x-www-form-urlencoded' }
  });
  const data = safeJson<{ code: number; message: string; data?: unknown }>(result.body);
  if (!data) throw new FlowError('BILI_BAD_JSON', '接口返回异常');
  if (data.code !== 0) {
    throw new FlowError('BILI_ACTION', data.message || `操作失败（${data.code}）`);
  }
  return data;
}

export async function like(item: FeedItem, value: boolean, cookie: string): Promise<void> {
  await postAction('/x/web-interface/archive/like', { aid: item.oid || '', like: value ? 1 : 0, csrf: csrfOf(cookie) }, cookie, item);
}

export async function coin(item: FeedItem, cookie: string): Promise<void> {
  await postAction(
    '/x/web-interface/coin/add',
    { aid: item.oid || '', multiply: 1, select_like: 1, csrf: csrfOf(cookie) },
    cookie,
    item
  );
}

export async function fav(item: FeedItem, cookie: string): Promise<void> {
  const status = await nav(cookie);
  if (!status.mid) throw new FlowError('BILI_NO_MID', 'Cookie 里缺少 DedeUserID');
  const folders = await requestJson<{
    code: number;
    data?: { list?: Array<{ id: number; title: string; media_count: number }> };
  }>(`${API}/x/v3/fav/folder/created/list-all?up_mid=${status.mid}`, { platform: 'bilibili', cookie });
  const folder = folders.data.data?.list?.[0];
  if (!folder) throw new FlowError('BILI_NO_FOLDER', '没有找到默认收藏夹', '请先在 B 站里创建一个收藏夹。');
  await postAction(
    '/x/v3/fav/resource/deal',
    {
      rid: item.oid || '',
      type: 2,
      add_media_ids: folder.id,
      del_media_ids: '',
      csrf: csrfOf(cookie)
    },
    cookie,
    item
  );
}

export async function sendComment(
  item: FeedItem,
  text: string,
  cookie: string,
  root = '',
  parent = ''
): Promise<void> {
  const body: Record<string, string | number> = {
    oid: item.oid || '',
    type: 1,
    message: text,
    plat: 1,
    csrf: csrfOf(cookie)
  };
  if (root) {
    body.root = root;
    body.parent = parent || root;
  }
  await postAction('/x/v2/reply/add', body, cookie, item);
}

/** 给评论点赞 / 取消点赞（需要登录）。 */
export async function likeComment(item: FeedItem, rpid: string, value: boolean, cookie: string): Promise<void> {
  await postAction(
    '/x/v2/reply/action',
    { oid: item.oid || '', rpid, action: value ? 1 : 0, csrf: csrfOf(cookie) },
    cookie,
    item
  );
}

/* ── 热搜词 ── */

export async function hotwords(cookie: string): Promise<string[]> {
  try {
    const { data } = await requestJson<{
      code: number;
      data?: { trending?: { list?: Array<{ keyword?: string; show_name?: string }> } };
    }>(`${API}/x/web-interface/search/square?limit=12`, { platform: 'bilibili', cookie: await ensureBuvid(cookie) });
    const list = data.data?.trending?.list || [];
    return list
      .map((row) => str(row.show_name) || str(row.keyword))
      .filter(Boolean)
      .slice(0, 12);
  } catch {
    return [];
  }
}

/* ── 扫码登录 ── */

export async function qrStart(): Promise<{ key: string; url: string }> {
  const { data } = await requestJson<{
    code: number;
    message: string;
    data?: { url?: string; qrcode_key?: string };
  }>(`${PASSPORT}/x/passport-login/web/qrcode/generate`, {
    platform: 'bilibili',
    headers: { Referer: 'https://passport.bilibili.com/login' }
  });
  if (data.code !== 0 || !data.data?.qrcode_key) {
    throw new FlowError('BILI_QR', data.message || '二维码生成失败');
  }
  return { key: data.data.qrcode_key, url: str(data.data.url) };
}

export async function qrPoll(key: string): Promise<{
  state: 'waiting' | 'scanned' | 'confirmed' | 'expired';
  message: string;
  cookie?: string;
}> {
  const result = await request(
    `${PASSPORT}/x/passport-login/web/qrcode/poll?qrcode_key=${encodeURIComponent(key)}&source=main-fe-header`,
    { platform: 'bilibili', headers: { Referer: 'https://passport.bilibili.com/login' } }
  );
  const data = safeJson<{
    code: number;
    message: string;
    data?: { code?: number; message?: string; url?: string; refresh_token?: string };
  }>(result.body);
  if (!data) throw new FlowError('BILI_QR_POLL', '轮询返回异常');

  const inner = data.data?.code ?? data.code;
  if (inner === 86101) return { state: 'waiting', message: '等待扫码' };
  if (inner === 86090) return { state: 'scanned', message: '已扫码，请在手机上确认' };
  if (inner === 86038) return { state: 'expired', message: '二维码已过期' };
  if (inner !== 0) return { state: 'waiting', message: data.data?.message || data.message || '等待中' };

  // 成功：Cookie 优先从 set-cookie 取，取不到再从回调 url 的查询参数取。
  const jar: Record<string, string> = {};
  for (const line of setCookies(result.headers)) {
    const [pair] = line.split(';');
    const index = pair.indexOf('=');
    if (index > 0) jar[pair.slice(0, index).trim()] = pair.slice(index + 1).trim();
  }
  const callback = str(data.data?.url);
  if (callback) {
    const query = callback.split('?')[1] || '';
    for (const pair of query.split('&')) {
      const index = pair.indexOf('=');
      if (index > 0) {
        const key2 = pair.slice(0, index);
        const value = decodeURIComponent(pair.slice(index + 1));
        if (!jar[key2]) jar[key2] = value;
      }
    }
  }
  const cookie = Object.entries(jar)
    .filter(([name]) => ['SESSDATA', 'bili_jct', 'DedeUserID', 'DedeUserID__ckMd5', 'sid', 'buvid3'].includes(name))
    .map(([name, value]) => `${name}=${value}`)
    .join('; ');
  if (!cookie) {
    return { state: 'expired', message: '登录成功但没拿到 Cookie，请改用粘贴方式' };
  }
  return { state: 'confirmed', message: '登录成功', cookie };
}

export async function probe(cookie: string): Promise<{ ok: boolean; message: string }> {
  const status = await nav(cookie);
  if (status.loggedIn) return { ok: true, message: `已登录：${status.name || 'B 站用户'}` };
  return { ok: false, message: cookie ? 'Cookie 已失效' : '未登录' };
}

export const PROFILE = PROFILES.bilibili;
export const cookieOf = cookieHeader;

/* ── 弹幕 ── */

export interface DanmakuItem {
  /** 相对视频开头的秒数 */
  t: number;
  text: string;
  color: string;
  mode: number;
}

const danmakuCache = new Map<string, { at: number; items: DanmakuItem[]; note?: string }>();

function parseDanmakuXml(xml: string): DanmakuItem[] {
  const items: DanmakuItem[] = [];
  const pattern = /<d p="([^"]*)"[^>]*>([\s\S]*?)<\/d>/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(xml))) {
    const attrs = match[1].split(',');
    const text = match[2].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!text) continue;
    const t = Number(attrs[0]);
    const mode = Number(attrs[1]) || 1;
    const colorValue = Number(attrs[3]) || 16777215;
    if (!Number.isFinite(t)) continue;
    items.push({
      t,
      text,
      mode,
      color: `#${colorValue.toString(16).padStart(6, '0')}`
    });
    if (items.length >= 500) break;
  }
  return items;
}

/**
 * 弹幕走 `comment.bilibili.com/{cid}.xml`。
 * 该接口无论 Accept-Encoding 怎么设都返回 raw deflate，而宿主 http.request 只做 UTF-8 解码，
 * 所以这里绕开它：在容器里用 curl --compressed 解压，读文本回来。
 */
export async function danmaku(item: FeedItem): Promise<{ items: DanmakuItem[]; note?: string }> {
  if (!item.cid) return { items: [], note: '这个视频没有 cid，取不到弹幕' };
  const key = String(item.cid);
  const hit = danmakuCache.get(key);
  if (hit && Date.now() - hit.at < 5 * 60 * 1000) return { items: hit.items, note: hit.note };

  const url = `https://comment.bilibili.com/${item.cid}.xml`;
  const command =
    `command -v curl >/dev/null 2>&1 || exit 9; ` +
    `curl -s --compressed --max-time 18 -o /tmp/sf_dm_${item.cid}.xml "${url}"; ` +
    `head -c 500000 /tmp/sf_dm_${item.cid}.xml 2>/dev/null`;

  try {
    const result = (await hostCall('host.bash', { command, timeout: 30 })) as {
      output: string;
      exitCode: number | null;
    };
    if (result.exitCode === 9) {
      const note = '设备上找不到 curl，弹幕暂不可用；可在终端执行「环境安装」后重试。';
      return { items: [], note };
    }
    const items = parseDanmakuXml(result.output || '');
    if (!items.length) {
      return { items: [], note: '这个视频还没有弹幕' };
    }
    danmakuCache.set(key, { at: Date.now(), items });
    return { items };
  } catch {
    return { items: [], note: '弹幕拉取失败，可能是网络或容器环境问题' };
  }
}

/* ── 搜索 ── */

interface SearchVideo {
  bvid?: string;
  aid?: number;
  title?: string;
  pic?: string;
  author?: string;
  mid?: number;
  duration?: string;
  play?: number;
  danmaku?: number;
  favorites?: number;
  like?: number;
  review?: number;
  video_review?: number;
  description?: string;
  pubdate?: number;
  tag?: string;
  typename?: string;
}

export async function search(keyword: string, page: number, cookie: string): Promise<FeedPage> {
  cookie = await ensureBuvid(cookie);
  const { data } = await requestJson<{
    code: number;
    message: string;
    data?: { result?: SearchVideo[]; numResults?: number; pagesize?: number };
  }>(
    `${API}/x/web-interface/search/type?search_type=video&keyword=${encodeURIComponent(
      keyword
    )}&page=${page}&page_size=20&order=totalrank`,
    { platform: 'bilibili', cookie, headers: { Referer: 'https://search.bilibili.com/' } }
  );
  if (data.code !== 0) {
    throw new FlowError('BILI_SEARCH', data.message || '搜索失败', '搜索接口偶尔需要登录，稍后再试。');
  }
  const list = data.data?.result || [];
  const items: FeedItem[] = list.map((row): FeedItem => {
    const durationText = str(row.duration);
    const parts = durationText.split(':').map((piece) => Number(piece) || 0);
    const seconds = parts.length === 2 ? parts[0] * 60 + parts[1] : parts.length === 3 ? parts[0] * 3600 + parts[1] * 60 + parts[2] : 0;
    const cover = str(row.pic).replace(/^\/\//, 'https://').replace(/^http:/, 'https:');
    return {
      id: str(row.bvid),
      platform: 'bilibili' as const,
      oid: String(row.aid || ''),
      title: str(row.title).replace(/<[^>]+>/g, ''),
      desc: str(row.description),
      author: str(row.author),
      authorId: String(row.mid || ''),
      cover,
      duration: seconds,
      publishedAt: num(row.pubdate) * 1000,
      stats: {
        view: num(row.play),
        like: num(row.like),
        comment: num(row.review ?? row.video_review ?? row.danmaku),
        share: 0,
        fav: num(row.favorites)
      },
      tags: str(row.tag)
        ? str(row.tag)
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean)
            .slice(0, 5)
        : [],
      pageUrl: row.bvid ? `https://www.bilibili.com/video/${row.bvid}` : 'https://www.bilibili.com',
      shape: 'landscape' as const,
      channel: 'search',
      tname: str(row.typename) || undefined
    };
  }).filter((item) => item.id);

  // 搜索结果没有 cid，取播放地址前用 view 接口补齐。
  return {
    platform: 'bilibili',
    channel: 'search',
    items,
    next: items.length >= 20 ? String(page + 1) : null,
    notes: [],
    fetchedAt: Date.now()
  };
}

/* ── 发送弹幕（需要登录） ── */
export async function sendDanmaku(item: FeedItem, text: string, cookie: string, atMs = 0): Promise<void> {
  if (!item.cid) throw new FlowError('BILI_NO_CID', '缺少视频分片 ID，无法发送弹幕');
  const payload = new URLSearchParams();
  payload.set('type', '1');
  payload.set('oid', String(item.cid));
  payload.set('msg', text);
  payload.set('bvid', item.id);
  payload.set('progress', String(Math.max(0, Math.round(atMs))));
  payload.set('mode', '1');
  payload.set('fontsize', '25');
  payload.set('color', '16777215');
  payload.set('csrf', csrfOf(cookie));
  const result = await request(`${API}/x/v2/dm/post`, {
    platform: 'bilibili',
    method: 'POST',
    body: payload.toString(),
    cookie,
    headers: { Referer: item.pageUrl, 'Content-Type': 'application/x-www-form-urlencoded' }
  });
  const data = safeJson<{ code: number; message: string }>(result.body);
  if (!data) throw new FlowError('BILI_BAD_JSON', '弹幕接口返回异常');
  if (data.code !== 0) throw new FlowError('BILI_DM', data.message || `发送失败（${data.code}）`);
}


/* ── 关注 UP 主（需要登录） ── */
export async function follow(item: FeedItem, value: boolean, cookie: string): Promise<void> {
  if (!item.authorId) throw new FlowError('BILI_NO_MID', '缺少 UP 主 ID');
  await postAction(
    '/x/relation/modify',
    { fid: item.authorId, act: value ? 1 : 2, re_src: 11, csrf: csrfOf(cookie) },
    cookie,
    item
  );
}
