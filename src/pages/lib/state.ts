/**
 * 页面 store（v3）：
 * - 底部导航 5 个 tab（home / hot / search / me / settings）
 * - 所有弹层改为全屏页面栈（ui.pages），逐层压栈、返回出栈
 * - 首页点卡片先进入视频详情页，详情页再进沉浸播放页
 */
import { computed, reactive, shallowRef } from 'vue';
import { DEFAULT_SETTINGS } from '../../lib/defaults';
import type {
  AuthStatus,
  CommentItem,
  FeedItem,
  HistoryEntry,
  NoteEntry,
  PersistedState,
  PlayInfo,
  Settings
} from '../../lib/types';
import { normalizeError, rpc } from './bridge';

export {
  fmtCount,
  fmtDateShort,
  fmtFullDate,
  fmtTime,
  normalizeError as normalize,
  platformAccent,
  platformName,
  rpc,
  timeAgo
} from './bridge';

export type TabName = 'home' | 'hot' | 'search' | 'me' | 'settings';
export type PageName = 'detail' | 'comments' | 'replies' | 'player' | 'login' | 'note' | 'diag' | 'more';
export type ViewName = TabName;

export interface PageRoute {
  key: string;
  name: PageName;
  item?: FeedItem;
  startAt?: number;
  reason?: string;
  rootId?: string;
  rootComment?: CommentItem;
  position?: number;
}

export const settings = reactive<Settings>({ ...DEFAULT_SETTINGS });

export const ui = reactive({
  view: 'home' as TabName,
  pages: [] as PageRoute[],
  loginReason: '',
  aiOpen: false,
  booting: true,
  bootError: ''
});

export const flow = reactive({
  channel: 'popular',
  guest: true,
  status: null as AuthStatus | null,
  overlayOpen: false,
  resume: null as { item: FeedItem; position: number; index: number; channel: string } | null,

  feed: {
    items: [] as FeedItem[],
    loading: false,
    loadingMore: false,
    error: '',
    notes: [] as string[],
    next: null as string | null,
    loaded: false
  },

  hot: {
    items: [] as FeedItem[],
    loading: false,
    error: '',
    loaded: false
  },

  search: {
    keyword: '',
    loading: false,
    results: [] as FeedItem[],
    error: '',
    next: null as string | null,
    history: [] as string[],
    hotWords: [] as string[],
    hotLoaded: false
  },

  stats: {
    watched: 0,
    seconds: 0,
    likes: 0,
    favs: 0,
    comments: 0,
    opened: 0
  } as Record<string, number>,
  historyList: [] as HistoryEntry[],
  notes: [] as NoteEntry[],

  player: {
    from: 'home' as TabName,
    items: [] as FeedItem[],
    index: 0,
    play: null as PlayInfo | null,
    playLoading: false,
    playError: '',
    liked: false,
    faved: false,
    coined: false,
    followed: false,
    playing: false,
    waiting: false,
    currentTime: 0,
    duration: 0,
    buffered: 0,
    muted: true,
    rate: 1,
    danmakuOn: false,
    danmaku: [] as Array<{ t: number; text: string; color: string; mode: number }>,
    danmakuNote: '',
    showChrome: true,
    expandedTitle: false,
    gestureFlash: '' as '' | 'play' | 'pause' | 'like' | 'speed' | 'seek-f' | 'seek-b'
  },

  diag: { entries: [] as Array<Record<string, unknown>> }
});

export const toasts = reactive<Array<{ id: number; text: string; kind: 'info' | 'error' | 'ok'; hint?: string }>>([]);
export const videoEl = shallowRef<HTMLVideoElement | null>(null);

let toastSeq = 0;
export function pushToast(text: string, kind: 'info' | 'error' | 'ok' = 'info', hint?: string): void {
  const id = ++toastSeq;
  toasts.push({ id, text, kind, hint });
  if (toasts.length > 3) toasts.shift();
  window.setTimeout(() => {
    const index = toasts.findIndex((item) => item.id === id);
    if (index >= 0) toasts.splice(index, 1);
  }, kind === 'error' ? 4200 : 2400);
}

export function pushError(error: unknown, fallback = '操作失败'): void {
  const err = normalizeError(error);
  pushToast(err.message || fallback, 'error', err.hint);
}

export const currentItem = computed<FeedItem | null>(
  () => flow.player.items[flow.player.index] || null
);
export const authed = computed(() => Boolean(flow.status?.loggedIn));
export const progress = computed(() => {
  const total = flow.player.duration || currentItem.value?.duration || 0;
  return total > 0 ? Math.min(1, flow.player.currentTime / total) : 0;
});
export const currentRoute = computed<PageRoute | null>(() => ui.pages[ui.pages.length - 1] || null);

/* ── 主题 ── */

export function applyTheme(hostTheme?: string): void {
  const root = document.documentElement;
  const host = hostTheme || root.dataset.hostTheme || 'dark';
  if (hostTheme) root.dataset.hostTheme = hostTheme;
  const mode = settings.theme === 'auto' ? host : settings.theme;
  root.dataset.mode = mode === 'light' ? 'light' : 'dark';
  root.dataset.accent = settings.accent;
  root.dataset.motion = settings.reduceMotion ? 'off' : 'on';
  root.style.setProperty('--sf-rs', String(settings.radiusScale));
  root.style.setProperty('--sf-fs', String(settings.fontScale));
  root.style.setProperty('--sf-top-o', String(settings.topOpacity));
  root.style.setProperty('--sf-ai-o', String(settings.aiOpacity));
}

let saveTimer: number | null = null;
export function patchSettings(patch: Partial<Settings>, immediate = false): void {
  Object.assign(settings, patch);
  applyTheme();
  if (saveTimer) window.clearTimeout(saveTimer);
  const run = () => {
    saveTimer = null;
    void rpc('state.patch', { settings: { ...settings } }).catch(() => undefined);
  };
  if (immediate) run();
  else saveTimer = window.setTimeout(run, 420);
}

export function setView(next: TabName): void {
  ui.pages.splice(0, ui.pages.length);
  if (ui.view === next) return;
  ui.view = next;
  if (next === 'hot' && !flow.hot.loaded) void loadHot();
  if (next === 'me') void loadUserData();
  if (next === 'search' && !flow.search.hotLoaded) void loadHotWords();
}

/* ── 页面栈 ── */

let routeSeq = 0;

export function openPage(name: PageName, extra: Partial<PageRoute> = {}): void {
  const top = ui.pages[ui.pages.length - 1];
  if (top && top.name === name && (name === 'login' || name === 'diag' || name === 'more')) return;
  if (name === 'login') ui.loginReason = extra.reason || '';
  ui.pages.push({ key: `${name}-${++routeSeq}`, name, ...extra });
}

export function backPage(): boolean {
  if (!ui.pages.length) return false;
  const removed = ui.pages.pop();
  if (removed && removed.name === 'player') {
    const video = videoEl.value;
    if (video) video.pause();
    flow.player.playing = false;
    void flushProgress();
  }
  return true;
}

export function openDetail(item: FeedItem, startAt = 0): void {
  if (!item || !item.id) return;
  openPage('detail', { item, startAt });
}

export function requireLogin(reason: string): boolean {
  if (authed.value) return true;
  openPage('login', { reason });
  return false;
}

/* ── 首页 / 热门 / 搜索 ── */

export async function loadFeed(reset = false): Promise<void> {
  if (flow.feed.loading) return;
  flow.feed.loading = true;
  if (reset) {
    flow.feed.error = '';
    flow.feed.notes = [];
  }
  try {
    const page = await rpc<{ items: FeedItem[]; next: string | null; notes: string[]; guest: boolean }>('feed.list', {
      platform: 'bilibili',
      channel: flow.channel,
      cursor: reset ? null : flow.feed.next
    });
    flow.guest = Boolean(page.guest);
    flow.feed.notes = page.notes || [];
    if (reset) {
      flow.feed.items = page.items || [];
      flow.feed.next = page.next;
    } else {
      const known = new Set(flow.feed.items.map((item) => item.id));
      flow.feed.items = flow.feed.items.concat((page.items || []).filter((item) => !known.has(item.id)));
      flow.feed.next = page.next;
    }
    flow.feed.loaded = true;
  } catch (error) {
    const err = normalizeError(error);
    flow.feed.error = err.message;
    flow.feed.notes = err.hint ? [err.hint] : [];
  } finally {
    flow.feed.loading = false;
  }
}

export async function loadMoreFeed(): Promise<void> {
  if (!flow.feed.next || flow.feed.loadingMore || flow.feed.loading) return;
  flow.feed.loadingMore = true;
  try {
    await loadFeed(false);
  } finally {
    flow.feed.loadingMore = false;
  }
}

export async function switchChannel(channel: string): Promise<void> {
  if (flow.channel === channel) return;
  flow.channel = channel;
  flow.feed.items = [];
  flow.feed.next = null;
  flow.feed.loaded = false;
  await loadFeed(true);
  patchSettings({ lastChannel: channel });
}

export async function loadHot(): Promise<void> {
  if (flow.hot.loading) return;
  flow.hot.loading = true;
  flow.hot.error = '';
  try {
    const page = await rpc<{ items: FeedItem[]; notes: string[] }>('feed.list', {
      platform: 'bilibili',
      channel: 'ranking',
      cursor: null
    });
    flow.hot.items = page.items || [];
    flow.hot.loaded = true;
  } catch (error) {
    flow.hot.error = normalizeError(error).message;
  } finally {
    flow.hot.loading = false;
  }
}

export async function loadHotWords(): Promise<void> {
  try {
    const result = await rpc<{ words: string[] }>('feed.hotwords');
    flow.search.hotWords = result.words || [];
  } catch {
    flow.search.hotWords = [];
  } finally {
    flow.search.hotLoaded = true;
  }
}

export async function doSearch(keyword?: string): Promise<void> {
  const text = (keyword ?? flow.search.keyword).trim();
  if (!text) return;
  flow.search.keyword = text;
  flow.search.loading = true;
  flow.search.error = '';
  try {
    const page = await rpc<{ items: FeedItem[]; next: string | null }>('feed.search', { keyword: text, page: 1 });
    flow.search.results = page.items || [];
    flow.search.next = page.next;
    if (!flow.search.history.includes(text)) {
      flow.search.history = [text, ...flow.search.history].slice(0, 10);
    }
  } catch (error) {
    flow.search.error = normalizeError(error).message;
    flow.search.results = [];
  } finally {
    flow.search.loading = false;
  }
}

/* ── 沉浸播放页（PlayerView） ── */

export function openPlayer(items: FeedItem[], index: number, from: TabName = 'home', startAt = 0): void {
  if (!items.length) return;
  flow.player.from = from;
  flow.player.items = items.slice();
  flow.player.index = Math.max(0, Math.min(index, items.length - 1));
  flow.player.expandedTitle = false;
  flow.player.showChrome = true;
  openPage('player');
  void startCurrent(startAt);
}

export async function closePlayer(): Promise<void> {
  const video = videoEl.value;
  if (video) video.pause();
  await flushProgress();
  flow.player.playing = false;
  if (ui.pages.length && ui.pages[ui.pages.length - 1].name === 'player') ui.pages.pop();
}

export async function startCurrent(seekTo = 0): Promise<void> {
  const item = currentItem.value;
  if (!item) return;
  const p = flow.player;
  p.playLoading = true;
  p.playError = '';
  p.liked = false;
  p.faved = false;
  p.coined = false;
  p.followed = false;
  p.danmakuOn = false;
  p.danmaku = [];
  p.danmakuNote = '';
  p.currentTime = seekTo;
  p.duration = item.duration || 0;
  p.buffered = 0;
  try {
    const result = await rpc<{ play: PlayInfo; guest: boolean }>('feed.play', {
      item,
      quality: settings.quality
    });
    p.play = result.play;
    flow.guest = result.guest;
    void syncOverlayQueue(flow.player.items, flow.player.index);
  } catch (error) {
    const err = normalizeError(error);
    p.play = null;
    p.playError = err.message;
  } finally {
    p.playLoading = false;
  }
}

export async function selectPlayerIndex(target: number, seekTo = 0): Promise<void> {
  if (target < 0 || target >= flow.player.items.length) return;
  await flushProgress();
  flow.player.index = target;
  flow.player.expandedTitle = false;
  await startCurrent(seekTo);
}

export function nextVideo(): void {
  const p = flow.player;
  if (p.index + 1 < p.items.length) {
    void selectPlayerIndex(p.index + 1);
    return;
  }
  const extra = flow.feed.items.filter((item) => !p.items.some((row) => row.id === item.id));
  if (extra.length) {
    p.items = p.items.concat(extra);
    void selectPlayerIndex(p.index + 1);
  } else {
    pushToast('已经是最后一个了', 'info');
  }
}

export function prevVideo(): void {
  if (flow.player.index <= 0) {
    pushToast('已经是第一个了', 'info');
    return;
  }
  void selectPlayerIndex(flow.player.index - 1);
}

let progressTimer: number | null = null;
export async function flushProgress(): Promise<void> {
  const item = currentItem.value;
  if (!item) return;
  if (progressTimer) {
    window.clearTimeout(progressTimer);
    progressTimer = null;
  }
  await rpc('feed.progress', {
    item,
    index: flow.player.index,
    position: flow.player.currentTime,
    channel: flow.channel
  }).catch(() => undefined);
  if (flow.player.currentTime > 3) {
    flow.resume = { item, position: flow.player.currentTime, index: flow.player.index, channel: flow.channel };
  }
}

export function saveProgress(delay = 900): void {
  if (!currentItem.value) return;
  if (progressTimer) window.clearTimeout(progressTimer);
  progressTimer = window.setTimeout(() => {
    progressTimer = null;
    void flushProgress();
  }, delay);
}

export async function saveItemProgress(item: FeedItem, position: number, index = 0): Promise<void> {
  await rpc('feed.progress', { item, index, position, channel: flow.channel }).catch(() => undefined);
  if (position > 3) {
    flow.resume = { item, position, index, channel: flow.channel };
  }
}

export async function togglePlay(): Promise<void> {
  const video = videoEl.value;
  if (!video) return;
  if (video.paused) await video.play().catch(() => undefined);
  else video.pause();
}

export async function seekTo(seconds: number): Promise<void> {
  const video = videoEl.value;
  if (!video) return;
  const total = flow.player.duration || video.duration || 0;
  const value = Math.max(0, Math.min(total || seconds, seconds));
  try {
    video.currentTime = value;
  } catch {
    /* 元数据未就绪 */
  }
  flow.player.currentTime = value;
}

export function seekBy(delta: number): void {
  const video = videoEl.value;
  if (!video) return;
  void seekTo((video.currentTime || 0) + delta);
  flash(delta > 0 ? 'seek-f' : 'seek-b');
}

export function flash(kind: typeof flow.player.gestureFlash): void {
  flow.player.gestureFlash = kind;
  window.setTimeout(() => {
    if (flow.player.gestureFlash === kind) flow.player.gestureFlash = '';
  }, 520);
}

/* ── 登录 ── */

export async function refreshAuth(force = true): Promise<void> {
  try {
    const result = await rpc<{ status: AuthStatus }>('auth.status', { platform: 'bilibili', force });
    if (result.status) flow.status = result.status;
    flow.guest = !result.status?.loggedIn;
  } catch {
    /* 状态探测失败不影响播放 */
  }
}

export async function refreshAccount(): Promise<void> {
  await refreshAuth(true);
  await loadUserData();
}

export async function loadUserData(): Promise<void> {
  try {
    const data = await rpc<{ state: PersistedState }>('state.load');
    const stats = data.state.stats?.bilibili || ({} as Record<string, number>);
    flow.stats = { ...stats };
    flow.historyList = data.state.history || [];
    flow.notes = data.state.notes || [];
    flow.resume = data.state.resume
      ? {
          item: data.state.resume.item,
          position: data.state.resume.position,
          index: data.state.resume.index,
          channel: data.state.resume.channel
        }
      : null;
  } catch {
    /* ignore */
  }
}

export async function logout(): Promise<void> {
  await rpc('auth.logout', { platform: 'bilibili' }).catch(() => undefined);
  await refreshAuth(true);
  pushToast('已退出登录', 'ok');
}

/* ── 通用互动（详情页 / 播放页共用） ── */

export async function actLike(item: FeedItem, value: boolean): Promise<string> {
  const result = await rpc<{ message: string }>('feed.action', { item, action: 'like', value });
  item.stats.like = Math.max(0, (item.stats.like || 0) + (value ? 1 : -1));
  flow.stats.likes = Math.max(0, (flow.stats.likes || 0) + (value ? 1 : -1));
  return result.message || (value ? '已点赞' : '已取消点赞');
}

export async function actFav(item: FeedItem): Promise<string> {
  const result = await rpc<{ message: string }>('feed.action', { item, action: 'fav' });
  item.stats.fav = (item.stats.fav || 0) + 1;
  flow.stats.favs = (flow.stats.favs || 0) + 1;
  return result.message || '已收藏';
}

export async function actCoin(item: FeedItem): Promise<string> {
  const result = await rpc<{ message: string }>('feed.action', { item, action: 'coin' });
  item.stats.coin = (item.stats.coin || 0) + 1;
  return result.message || '投币成功';
}

export async function actFollow(item: FeedItem, value: boolean): Promise<string> {
  const result = await rpc<{ message: string }>('feed.action', { item, action: 'follow', value });
  return result.message || (value ? '已关注' : '已取消关注');
}

export async function actShare(item: FeedItem): Promise<string> {
  await rpc('feed.share', { item });
  return '链接已复制';
}

export async function actCommentAdd(
  item: FeedItem,
  text: string,
  root = '',
  parent = ''
): Promise<string> {
  const result = await rpc<{ message: string }>('feed.comment.add', { item, text, root, parent });
  flow.stats.comments = (flow.stats.comments || 0) + 1;
  return result.message || '评论已发送';
}

/* 播放页包装：状态挂在 flow.player 上 */

export async function toggleLike(): Promise<void> {
  if (!requireLogin('点赞')) return;
  const item = currentItem.value;
  if (!item) return;
  const next = !flow.player.liked;
  flow.player.liked = next;
  flash('like');
  try {
    const message = await actLike(item, next);
    pushToast(message, 'ok');
  } catch (error) {
    flow.player.liked = !next;
    pushError(error);
  }
}

export async function toggleFav(): Promise<void> {
  if (!requireLogin('收藏')) return;
  const item = currentItem.value;
  if (!item) return;
  if (flow.player.faved) {
    pushToast('已经收藏过了', 'info');
    return;
  }
  try {
    const message = await actFav(item);
    flow.player.faved = true;
    pushToast(message, 'ok');
  } catch (error) {
    pushError(error);
  }
}

export async function giveCoin(): Promise<void> {
  if (!requireLogin('投币')) return;
  const item = currentItem.value;
  if (!item) return;
  if (flow.player.coined) {
    pushToast('已经投过币了', 'info');
    return;
  }
  try {
    const message = await actCoin(item);
    flow.player.coined = true;
    pushToast(message, 'ok');
  } catch (error) {
    pushError(error);
  }
}

export async function toggleFollow(): Promise<void> {
  if (!requireLogin('关注')) return;
  const item = currentItem.value;
  if (!item || !item.authorId) return;
  const next = !flow.player.followed;
  try {
    const message = await actFollow(item, next);
    flow.player.followed = next;
    pushToast(message, 'ok');
  } catch (error) {
    pushError(error);
  }
}

export async function shareCurrent(): Promise<void> {
  const item = currentItem.value;
  if (!item) return;
  try {
    await actShare(item);
    pushToast('链接已复制', 'ok');
  } catch (error) {
    pushError(error);
  }
}

/* ── 弹幕 ── */

export async function loadDanmakuFor(item: FeedItem): Promise<{ items: Array<{ t: number; text: string; color: string; mode: number }>; note?: string }> {
  const result = await rpc<{ items: Array<{ t: number; text: string; color: string; mode: number }>; note?: string }>(
    'feed.danmaku',
    { item }
  );
  return { items: result.items || [], note: result.note || '' };
}

export async function loadDanmaku(): Promise<void> {
  const item = currentItem.value;
  if (!item) return;
  try {
    const result = await loadDanmakuFor(item);
    flow.player.danmaku = result.items;
    flow.player.danmakuNote = result.note || '';
  } catch (error) {
    flow.player.danmakuNote = normalizeError(error).message;
  }
}

export function toggleDanmaku(): void {
  flow.player.danmakuOn = !flow.player.danmakuOn;
  if (flow.player.danmakuOn) {
    if (!flow.player.danmaku.length) void loadDanmaku();
    pushToast('弹幕已开启', 'ok');
  } else {
    pushToast('弹幕已关闭', 'info');
  }
}

/* ── 悬浮窗（主页面侧开关与状态） ── */

export async function syncOverlayQueue(items?: FeedItem[], index?: number): Promise<void> {
  const list = items || flow.player.items;
  const at = index == null ? flow.player.index : index;
  if (!list.length) return;
  await rpc('feed.queue.sync', {
    items: list.slice(0, 40),
    index: at,
    platform: 'bilibili',
    channel: flow.channel
  }).catch(() => undefined);
}

export async function refreshOverlayStatus(): Promise<void> {
  try {
    const result = await rpc<{ open: boolean }>('overlay.status');
    flow.overlayOpen = Boolean(result.open);
  } catch {
    /* ignore */
  }
}

export async function openOverlay(): Promise<void> {
  try {
    await rpc('overlay.open', { width: 216, height: 168 });
    flow.overlayOpen = true;
    pushToast('悬浮窗已打开，可拖动顶部横条移动', 'ok');
  } catch (error) {
    const err = normalizeError(error);
    pushToast(err.message, 'error', err.hint);
  }
}

export async function closeOverlay(): Promise<void> {
  try {
    await rpc('overlay.close', {});
    flow.overlayOpen = false;
    pushToast('悬浮窗已关闭', 'ok');
  } catch (error) {
    pushError(error, '关闭悬浮窗失败');
  }
}

export async function toggleOverlay(): Promise<void> {
  if (flow.overlayOpen) await closeOverlay();
  else await openOverlay();
}

/* ── 工具 / 诊断 / 笔记 / 记录 ── */

export async function saveCurrentVideo(item?: FeedItem | null): Promise<void> {
  const target = item || currentItem.value;
  if (!target) return;
  pushToast('开始下载，完成后会提示', 'info');
  try {
    const result = await rpc<{ path: string }>('tools.saveVideo', { platform: 'bilibili', id: target.id });
    pushToast(`已保存到 ${result.path}`, 'ok');
  } catch (error) {
    pushError(error);
  }
}

export async function loadDiag(): Promise<void> {
  try {
    const result = await rpc<{ entries: Array<Record<string, unknown>> }>('diag.list');
    flow.diag.entries = result.entries || [];
  } catch {
    flow.diag.entries = [];
  }
}

export async function clearHistory(): Promise<void> {
  await rpc('state.history.clear').catch(() => undefined);
  flow.historyList = [];
  flow.resume = null;
  pushToast('观看记录已清空', 'ok');
}

export async function submitNote(text: string, item?: FeedItem | null, position?: number): Promise<boolean> {
  try {
    const args: Record<string, unknown> = { text };
    if (item) args.item = item;
    if (position != null) args.position = position;
    await rpc('feed.note.add', args);
    pushToast('笔记已保存', 'ok');
    await loadUserData();
    return true;
  } catch (error) {
    pushError(error);
    return false;
  }
}

export function setQuality(quality: Settings['quality']): void {
  patchSettings({ quality }, true);
  void startCurrent(flow.player.currentTime);
}
