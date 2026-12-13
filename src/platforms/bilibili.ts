/**
 * B 站适配器。
 *
 * 走的是网页端公开接口，不需要签名：
 * - 列表：/x/web-interface/popular、/x/web-interface/ranking/v2
 * - 播放：/x/player/playurl?platform=html5 —— 返回单文件 mp4，WebView 可直接播，不校验 Referer
 * - 评论：/x/v2/reply
 * 登录后才可用的：点赞、投币、收藏（需要 SESSDATA + bili_jct 里的 csrf）。
 */
import { hostCall } from '@jieapi/plugin-sdk';
import { getDeviceId } from '../lib/store';
import { FlowError, PROFILES, request, requestJson, setCookies } from '../lib/http';
import type { AuthStatus, CommentItem, CommentPage, FeedItem, FeedPage, PlayInfo } from '../lib/types';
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
  owner?: { mid?: number; name?: string; face?: string };
  stat?: BiliStat;
  rights?: { pay?: number };
  dimension?: { width?: number; height?: number };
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
    channel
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
    try {
      const { data } = await requestJson<{ code: number; data?: { list?: BiliVideo[] } }>(
        `${API}/x/web-interface/popular/series/one?number=1`,
        { platform: 'bilibili', cookie, headers }
      );
      list = data.data?.list || [];
    } catch {
      list = [];
    }
    if (!list.length) {
      throw new FlowError('BILI_WEEKLY', '「每周必看」需要登录后才能取到', '换「热门」或「排行榜」即可，或先扫码登录。');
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
  const ordered = durl.slice().sort((a, b) => a.order - b.order).map((part) => part.url);

  // B 站返回的 CDN 主机经常对非浏览器请求直接 403（实测 cn-*.bilivideo.com 全部 403），
  // 而 upos-*.bilivideo.com 同一路径能 200。所以每个分片都生成主机替换的备选地址，
  // 播放失败时由页面依次重试，避免「明明能播却报加载失败」。
  const urls: string[] = [];
  for (const raw of ordered) {
    urls.push(raw);
    for (const host of FALLBACK_HOSTS) {
      const alt = swapHost(raw, host);
      if (alt && !urls.includes(alt)) urls.push(alt);
    }
  }

  return {
    url: urls[0],
    backups: urls.slice(1),
    quality,
    label,
    expiresAt: Date.now() + 25 * 60 * 1000,
    guest
  };
}

/** 已知可用的 CDN 主机，按实测可用性排序。 */
const FALLBACK_HOSTS = [
  'upos-sz-estgoss.bilivideo.com',
  'upos-sz-mirrorcos.bilivideo.com',
  'upos-sz-mirrorali.bilivideo.com'
];

/** 把 URL 的 host 换成指定 CDN；路径与查询串保持不变（签名只覆盖路径）。 */
function swapHost(url: string, host: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === host) return '';
    parsed.hostname = host;
    return parsed.toString();
  } catch {
    return '';
  }
}

export async function comments(
  item: FeedItem,
  cursor: string | null,
  sort: 'hot' | 'new',
  pageSize: number,
  cookie: string
): Promise<CommentPage> {
  cookie = await ensureBuvid(cookie);
  const oid = item.oid || '';
  if (!oid) throw new FlowError('BILI_NO_OID', '缺少评论区 ID');
  const pn = cursor ? Math.max(1, parseInt(cursor, 10) || 1) : 1;
  const { data } = await requestJson<{
    code: number;
    message: string;
    data?: {
      replies?: Array<{
        rpid: number;
        like: number;
        rcount: number;
        ctime: number;
        member?: { uname?: string; avatar?: string };
        content?: { message?: string; jump_url?: string };
        reply_control?: { location?: string };
        up_action?: { like?: boolean };
      }>;
      page?: { count?: number; acount?: number };
      upper?: { top?: unknown };
    };
  }>(
    `${API}/x/v2/reply?type=1&oid=${oid}&sort=${sort === 'hot' ? 2 : 0}&ps=${pageSize}&pn=${pn}&nohot=0`,
    { platform: 'bilibili', cookie, headers: { Referer: item.pageUrl } }
  );

  if (data.code !== 0) {
    if (data.code === -404) {
      return { items: [], next: null, total: 0, notes: ['这个视频还没有评论'] };
    }
    throw new FlowError('BILI_COMMENT', data.message || '评论接口异常', '可能被风控，稍后再试。');
  }

  const replies = data.data?.replies || [];
  const items: CommentItem[] = replies.map((reply) => ({
    id: String(reply.rpid),
    user: str(reply.member?.uname) || '匿名用户',
    avatar: str(reply.member?.avatar).replace(/^http:/, 'https:'),
    content: str(reply.content?.message),
    likes: num(reply.like),
    replies: num(reply.rcount),
    time: num(reply.ctime) * 1000,
    location: str(reply.reply_control?.location),
    isUp: Boolean(reply.up_action?.like)
  }));

  const total = num(data.data?.page?.count) || num(data.data?.page?.acount);
  return {
    items,
    next: items.length >= pageSize ? String(pn + 1) : null,
    total,
    notes: []
  };
}

interface ViewData extends BiliVideo {
  pages?: Array<{ cid?: number; page?: number; part?: string }>;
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

export async function sendComment(item: FeedItem, text: string, cookie: string): Promise<void> {
  await postAction(
    '/x/v2/reply/add',
    { oid: item.oid || '', type: 1, message: text, plat: 1, csrf: csrfOf(cookie) },
    cookie,
    item
  );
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
  duration?: string;
  play?: number;
  danmaku?: number;
  favorites?: number;
  description?: string;
  pubdate?: number;
  tag?: string;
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
      cover,
      duration: seconds,
      publishedAt: num(row.pubdate) * 1000,
      stats: {
        view: num(row.play),
        like: 0,
        comment: num(row.danmaku),
        share: 0,
        fav: num(row.favorites)
      },
      tags: str(row.tag) ? str(row.tag).split(',').slice(0, 3) : [],
      pageUrl: row.bvid ? `https://www.bilibili.com/video/${row.bvid}` : 'https://www.bilibili.com',
      shape: 'landscape' as const,
      channel: 'search'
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
