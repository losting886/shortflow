/**
 * 页面 store：整个插件页只有这一份状态。
 * 之所以不用 provide/inject：AI HUD、舞台、浮层按钮都要读同一份数据，
 * 单例 reactive 最省事，也不会因为组件层级调整而断链。
 */
import { computed, reactive, shallowRef } from 'vue';
import { DEFAULT_SETTINGS } from '../../lib/defaults';
import type {
  AuthStatus,
  CommentItem,
  FeedItem,
  PersistedState,
  Platform,
  PlayInfo,
  Settings
} from '../../lib/types';
import { normalizeError, rpc, toast } from './bridge';

export { fmtCount, fmtTime, normalizeError, platformAccent, platformName, rpc, timeAgo } from './bridge';

export interface ChannelDef {
  id: string;
  name: string;
  hint: string;
  mode: 'feed' | 'link' | 'mixed';
}

export interface DanmakuItem {
  t: number;
  text: string;
  color: string;
  mode: number;
}

export const settings = reactive<Settings>({ ...DEFAULT_SETTINGS });

export const flow = reactive({
  booted: true,
  booting: true,
  bootError: '',
  platform: 'bilibili' as Platform,
  channel: 'popular',
  channels: {
    bilibili: [],
    douyin: [],
    kuaishou: []
  } as Record<Platform, ChannelDef[]>,
  items: [] as FeedItem[],
  index: 0,
  next: null as string | null,
  loading: false,
  loadingMore: false,
  error: '',
  notes: [] as string[],
  guest: true,
  play: null as PlayInfo | null,
  playError: '',
  playLoading: false,
  liked: false,
  faved: false,
  coined: false,
  statuses: {} as Record<string, AuthStatus | null>,
  currentTime: 0,
  duration: 0,
  playing: false,
  waiting: false,
  buffered: 0,
  muted: true,
  rate: 1,
  danmaku: [] as DanmakuItem[],
  danmakuOn: false,
  danmakuNote: '',
  pendingSeek: 0,
  resumeHint: '',
  queueSyncedAt: 0,
  watchedSeconds: 0
});

export const ui = reactive({
  sheet: '' as
    | ''
    | 'comments'
    | 'settings'
    | 'login'
    | 'onboard'
    | 'diag'
    | 'search'
    | 'history'
    | 'note'
    | 'info'
    | 'quick',
  aiExpanded: false,
  aiFocus: '',
  aiUnread: 0,
  showChrome: true,
  immersive: false,
  busy: '' as '' | 'like' | 'fav' | 'coin' | 'comment' | 'login' | 'search',
  loginPlatform: 'bilibili' as Platform,
  loginReason: '',
  gestureFlash: '' as '' | 'play' | 'pause' | 'like' | 'speed' | 'seek-f' | 'seek-b'
});

export const toasts = reactive<Array<{ id: number; text: string; kind: 'info' | 'error' | 'ok'; hint?: string }>>([]);

export const commentsState = reactive({
  itemKey: '',
  loading: false,
  items: [] as CommentItem[],
  next: null as string | null,
  total: 0,
  notes: [] as string[],
  sort: 'hot' as 'hot' | 'new',
  draft: '',
  sending: false,
  error: ''
});

export const searchState = reactive({
  keyword: '',
  loading: false,
  items: [] as FeedItem[],
  error: '',
  next: null as string | null,
  history: [] as string[]
});

export const historyState = reactive({
  loading: false,
  items: [] as PersistedState['history'],
  stats: null as PersistedState['stats'] | null,
  notes: [] as PersistedState['notes']
});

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

export const currentItem = computed<FeedItem | null>(() => flow.items[flow.index] || null);
export const authed = computed(() => Boolean(flow.statuses[flow.platform]?.loggedIn));
export const progress = computed(() => {
  const total = flow.duration || currentItem.value?.duration || 0;
  return total > 0 ? Math.min(1, flow.currentTime / total) : 0;
});

/* ── 主题 ── */

export function applyTheme(hostTheme = 'dark'): void {
  const root = document.documentElement;
  const mode = settings.theme === 'auto' ? hostTheme : settings.theme;
  root.dataset.mode = mode === 'light' ? 'light' : 'dark';
  root.dataset.accent = settings.accent;
  root.dataset.motion = settings.reduceMotion ? 'off' : 'on';
  root.style.setProperty('--sf-rs', String(settings.radiusScale));
  root.style.setProperty('--sf-fs', String(settings.fontScale));
  root.style.setProperty('--sf-blur', settings.aiPanelBlur ? '22px' : '0px');
  document.body.style.background = mode === 'light' ? 'var(--sf-bg)' : '#05060a';
}

let saveTimer: number | null = null;
export function patchSettings(patch: Partial<Settings>, immediate = false): void {
  Object.assign(settings, patch);
  applyTheme(document.documentElement.dataset.mode === 'light' ? 'light' : 'dark');
  if (saveTimer) window.clearTimeout(saveTimer);
  const run = () => {
    saveTimer = null;
    void rpc('state.patch', { settings: { ...settings } }).catch(() => undefined);
  };
  if (immediate) run();
  else saveTimer = window.setTimeout(run, 420);
}

let queueTimer: number | null = null;
export function syncQueue(delay = 600): void {
  if (queueTimer) window.clearTimeout(queueTimer);
  queueTimer = window.setTimeout(() => {
    queueTimer = null;
    void rpc('feed.queue.sync', {
      platform: flow.platform,
      channel: flow.channel,
      items: flow.items.slice(0, 40),
      index: flow.index
    }).catch(() => undefined);
  }, delay);
}

let progressTimer: number | null = null;
export function saveProgress(delay = 900): void {
  const item = currentItem.value;
  if (!item) return;
  if (progressTimer) window.clearTimeout(progressTimer);
  progressTimer = window.setTimeout(() => {
    progressTimer = null;
    void rpc('feed.progress', {
      item,
      index: flow.index,
      position: flow.currentTime,
      channel: flow.channel
    }).catch(() => undefined);
  }, delay);
}

export function switchPlatform(next: Platform): void {
  if (flow.platform === next) return;
  flow.platform = next;
  flow.channel = settings.channelByPlatform[next] || flow.channels[next][0]?.id || 'popular';
  flow.items = [];
  flow.index = 0;
  flow.play = null;
  flow.next = null;
  flow.danmaku = [];
  flow.danmakuOn = false;
  patchSettings({ lastPlatform: next, channelByPlatform: { ...settings.channelByPlatform, [next]: flow.channel } });
  void loadFeed(true);
}

export async function loadFeed(reset: boolean, channel?: string): Promise<void> {
  if (flow.loading) return;
  if (channel && channel !== flow.channel) {
    flow.channel = channel;
    reset = true;
  }
  flow.loading = true;
  if (reset) {
    flow.error = '';
    flow.notes = [];
  }
  try {
    const page = await rpc<{
      items: FeedItem[];
      next: string | null;
      notes: string[];
      guest: boolean;
    }>('feed.list', {
      platform: flow.platform,
      channel: flow.channel,
      cursor: reset ? null : flow.next
    });
    flow.guest = Boolean(page.guest);
    flow.notes = page.notes || [];
    if (reset) {
      flow.items = page.items;
      flow.index = 0;
      flow.next = page.next;
      await playCurrent(true);
    } else {
      const known = new Set(flow.items.map((item) => `${item.platform}:${item.id}`));
      flow.items = flow.items.concat(page.items.filter((item) => !known.has(`${item.platform}:${item.id}`)));
      flow.next = page.next;
    }
    syncQueue(200);
  } catch (error) {
    const err = normalizeError(error);
    flow.error = err.message;
    flow.notes = err.hint ? [err.hint] : [];
  } finally {
    flow.loading = false;
    patchSettings({ channelByPlatform: { ...settings.channelByPlatform, [flow.platform]: flow.channel } });
  }
}

export async function loadMore(): Promise<void> {
  if (!flow.next || flow.loadingMore) return;
  flow.loadingMore = true;
  try {
    const page = await rpc<{ items: FeedItem[]; next: string | null }>('feed.list', {
      platform: flow.platform,
      channel: flow.channel,
      cursor: flow.next
    });
    const known = new Set(flow.items.map((item) => `${item.platform}:${item.id}`));
    flow.items = flow.items.concat(page.items.filter((item) => !known.has(`${item.platform}:${item.id}`)));
    flow.next = page.next;
    syncQueue(300);
  } catch (error) {
    pushError(error);
  } finally {
    flow.loadingMore = false;
  }
}

/**
 * 预取缓存。
 *
 * 滑动卡顿的主要原因是每次切片都要现取直链（一次网络往返 300~800ms）。
 * 这里提前把下一个视频的直链解析好缓存起来，切过去时直接命中，滑动就是瞬时的。
 * 命中后立即删除，避免直链过期后被复用。
 */
const prefetchCache = new Map<string, PlayInfo>();
let prefetching: string | null = null;

function prefetchKey(item: { platform: string; id: string }): string {
  return `${item.platform}:${item.id}`;
}

export function prefetchNext(): void {
  if (!settings.preloadNext || settings.dataSaver) return;
  const next = flow.items[flow.index + 1];
  if (!next) return;
  const key = prefetchKey(next);
  if (prefetchCache.has(key) || prefetching === key) return;
  prefetching = key;
  void rpc<{ play: PlayInfo }>('feed.play', { item: next, quality: settings.quality })
    .then((result) => {
      if (result?.play?.url) {
        prefetchCache.set(key, result.play);
        // 只保留最近 2 个，避免内存与直链堆积。
        if (prefetchCache.size > 2) {
          const first = prefetchCache.keys().next().value;
          if (first) prefetchCache.delete(first);
        }
      }
    })
    .catch(() => undefined)
    .finally(() => {
      if (prefetching === key) prefetching = null;
    });
}

export async function playCurrent(resetPosition = false): Promise<void> {
  const item = currentItem.value;
  if (!item) return;
  flow.playLoading = true;
  flow.playError = '';
  flow.liked = false;
  flow.faved = false;
  flow.coined = false;
  flow.danmaku = [];
  flow.danmakuNote = '';
  if (resetPosition) flow.currentTime = 0;
  try {
    // 命中预取就直接用，省掉一次网络往返。
    const key = prefetchKey(item);
    const cached = prefetchCache.get(key);
    if (cached) {
      prefetchCache.delete(key);
      flow.play = cached;
      flow.guest = false;
      flow.duration = item.duration;
      if (flow.danmakuOn) void loadDanmaku();
      // 播放后立刻预取下下个，保持滑动连续。
      window.setTimeout(prefetchNext, 600);
      return;
    }
    const result = await rpc<{ play: PlayInfo; guest: boolean }>('feed.play', {
      item,
      quality: settings.quality
    });
    flow.play = result.play;
    flow.guest = result.guest;
    flow.duration = item.duration;
    if (flow.danmakuOn) void loadDanmaku();
    // 取到当前直链后，趁用户还在看，提前解析下一个。
    window.setTimeout(prefetchNext, 600);
  } catch (error) {
    const err = normalizeError(error);
    flow.playError = err.message;
    flow.play = null;
    if (err.hint) pushToast(err.hint, 'error');
  } finally {
    flow.playLoading = false;
  }
}

export async function selectIndex(target: number, options: { keepPosition?: number } = {}): Promise<void> {
  if (target < 0 || target >= flow.items.length) return;
  await flushProgress();
  flow.index = target;
  flow.pendingSeek = options.keepPosition || 0;
  await playCurrent(true);
  if (flow.pendingSeek > 0 && videoEl.value) {
    try {
      videoEl.value.currentTime = flow.pendingSeek;
    } catch {
      /* 元数据未就绪，等 loadedmetadata */
    }
  }
  syncQueue(300);
}

export function nextVideo(): void {
  if (flow.index + 1 >= flow.items.length) {
    if (flow.next) {
      void loadMore().then(() => {
        if (flow.index + 1 < flow.items.length) void selectIndex(flow.index + 1);
      });
    } else if (flow.items.length) {
      pushToast('已经是最后一个了', 'info');
    }
    return;
  }
  void selectIndex(flow.index + 1);
}

export function prevVideo(): void {
  if (flow.index <= 0) {
    pushToast('已经是第一个了', 'info');
    return;
  }
  void selectIndex(flow.index - 1);
}

export async function flushProgress(): Promise<void> {
  const item = currentItem.value;
  if (!item) return;
  if (progressTimer) {
    window.clearTimeout(progressTimer);
    progressTimer = null;
  }
  await rpc('feed.progress', {
    item,
    index: flow.index,
    position: flow.currentTime,
    channel: flow.channel
  }).catch(() => undefined);
}

export async function loadDanmaku(): Promise<void> {
  const item = currentItem.value;
  if (!item) return;
  try {
    const result = await rpc<{ items: DanmakuItem[]; note?: string }>('feed.danmaku', { item });
    flow.danmaku = result.items || [];
    flow.danmakuNote = result.note || '';
  } catch (error) {
    flow.danmakuNote = normalizeError(error).message;
  }
}

export function toggleDanmaku(): void {
  flow.danmakuOn = !flow.danmakuOn;
  if (flow.danmakuOn) {
    if (!flow.danmaku.length) void loadDanmaku();
    else toast('弹幕已开');
  } else {
    toast('弹幕已关');
  }
}

export async function togglePlay(): Promise<void> {
  const video = videoEl.value;
  if (!video) return;
  if (video.paused) {
    await video.play().catch(() => undefined);
  } else {
    video.pause();
  }
}

export async function seekTo(seconds: number): Promise<void> {
  const video = videoEl.value;
  if (!video) return;
  const total = flow.duration || video.duration || 0;
  video.currentTime = Math.max(0, Math.min(total || seconds, seconds));
  flow.currentTime = video.currentTime;
}

export function seekBy(delta: number): void {
  const video = videoEl.value;
  if (!video) return;
  void seekTo((video.currentTime || 0) + delta);
  ui.gestureFlash = delta > 0 ? 'seek-f' : 'seek-b';
  window.setTimeout(() => (ui.gestureFlash = ''), 460);
}

export function flash(kind: typeof ui.gestureFlash): void {
  ui.gestureFlash = kind;
  window.setTimeout(() => {
    if (ui.gestureFlash === kind) ui.gestureFlash = '';
  }, 520);
}

export async function ensureLogin(reason: string): Promise<boolean> {
  if (authed.value) return true;
  ui.loginPlatform = flow.platform;
  ui.loginReason = reason;
  ui.sheet = 'login';
  return false;
}

export async function toggleLike(): Promise<void> {
  if (!(await ensureLogin('点赞'))) return;
  if (ui.busy) return;
  const item = currentItem.value;
  if (!item) return;
  ui.busy = 'like';
  const nextValue = !flow.liked;
  flow.liked = nextValue;
  flash('like');
  try {
    const result = await rpc<{ message: string }>('feed.action', { item, action: 'like', value: nextValue });
    pushToast(result.message, 'ok');
    if (nextValue) item.stats.like += 1;
    else item.stats.like = Math.max(0, item.stats.like - 1);
  } catch (error) {
    flow.liked = !nextValue;
    pushError(error);
  } finally {
    ui.busy = '';
  }
}

export async function toggleFav(): Promise<void> {
  if (!(await ensureLogin('收藏'))) return;
  if (ui.busy) return;
  const item = currentItem.value;
  if (!item) return;
  if (flow.faved) {
    pushToast('已收藏过啦', 'info');
    return;
  }
  ui.busy = 'fav';
  try {
    const result = await rpc<{ message: string }>('feed.action', { item, action: 'fav' });
    flow.faved = true;
    item.stats.fav = (item.stats.fav || 0) + 1;
    pushToast(result.message, 'ok');
  } catch (error) {
    pushError(error);
  } finally {
    ui.busy = '';
  }
}

export async function giveCoin(): Promise<void> {
  if (!(await ensureLogin('投币'))) return;
  if (ui.busy) return;
  const item = currentItem.value;
  if (!item) return;
  ui.busy = 'coin';
  try {
    const result = await rpc<{ message: string }>('feed.action', { item, action: 'coin' });
    flow.coined = true;
    pushToast(result.message, 'ok');
  } catch (error) {
    pushError(error);
  } finally {
    ui.busy = '';
  }
}

export async function shareCurrent(): Promise<void> {
  const item = currentItem.value;
  if (!item) return;
  try {
    await rpc('feed.share', { item });
    pushToast('链接已复制', 'ok');
  } catch (error) {
    pushError(error);
  }
}

export async function loadComments(reset = true): Promise<void> {
  const item = currentItem.value;
  if (!item) return;
  const key = `${item.platform}:${item.id}`;
  if (reset && commentsState.itemKey === key && commentsState.items.length) return;
  commentsState.loading = true;
  commentsState.error = '';
  if (reset) {
    commentsState.itemKey = key;
    commentsState.items = [];
    commentsState.next = null;
    commentsState.notes = [];
  }
  try {
    const page = await rpc<{
      items: CommentItem[];
      next: string | null;
      total: number;
      notes: string[];
    }>('feed.comments', {
      item,
      cursor: reset ? null : commentsState.next,
      sort: commentsState.sort,
      pageSize: settings.commentPageSize
    });
    commentsState.items = reset ? page.items : commentsState.items.concat(page.items);
    commentsState.next = page.next;
    commentsState.total = page.total || page.items.length;
    commentsState.notes = page.notes || [];
  } catch (error) {
    commentsState.error = normalizeError(error).message;
  } finally {
    commentsState.loading = false;
  }
}

export async function sendComment(): Promise<void> {
  const item = currentItem.value;
  const text = commentsState.draft.trim();
  if (!item || !text) return;
  commentsState.sending = true;
  try {
    const result = await rpc<{ message: string }>('feed.comment.add', { item, text });
    pushToast(result.message, 'ok');
    commentsState.draft = '';
    commentsState.items.unshift({
      id: `local-${Date.now()}`,
      user: flow.statuses.bilibili?.name || '我',
      avatar: flow.statuses.bilibili?.avatar,
      content: text,
      likes: 0,
      replies: 0,
      time: Date.now()
    });
  } catch (error) {
    pushError(error);
  } finally {
    commentsState.sending = false;
  }
}

export async function runSearch(keyword: string): Promise<void> {
  const text = keyword.trim();
  if (!text) return;
  searchState.keyword = text;
  searchState.loading = true;
  searchState.error = '';
  try {
    const page = await rpc<{ items: FeedItem[]; next: string | null }>('feed.search', {
      keyword: text,
      page: 1
    });
    searchState.items = page.items;
    searchState.next = page.next;
    if (!searchState.history.includes(text)) {
      searchState.history = [text, ...searchState.history].slice(0, 6);
    }
    ui.sheet = 'search';
  } catch (error) {
    searchState.error = normalizeError(error).message;
    ui.sheet = 'search';
  } finally {
    searchState.loading = false;
  }
}

export function playSearchItem(item: FeedItem): void {
  ui.sheet = '';
  const exists = flow.items.findIndex((row) => row.platform === item.platform && row.id === item.id);
  if (exists >= 0) {
    void selectIndex(exists);
    return;
  }
  flow.items.splice(flow.index + 1, 0, item);
  void selectIndex(flow.index + 1);
}

export async function resolveAndPlay(url: string): Promise<void> {
  ui.busy = 'search';
  try {
    const result = await rpc<{ item: FeedItem }>('feed.resolve', { url });
    playSearchItem(result.item);
    pushToast(`已解析：${result.item.title.slice(0, 18)}`, 'ok');
  } catch (error) {
    pushError(error);
  } finally {
    ui.busy = '';
  }
}

export async function openOverlay(): Promise<void> {
  try {
    await rpc('overlay.open', { width: 216, height: 168 });
    pushToast('悬浮窗已打开，可拖到任意位置', 'ok');
  } catch (error) {
    const err = normalizeError(error);
    pushToast(err.message, 'error', err.hint);
    ui.sheet = 'info';
  }
}

export async function loadHistory(): Promise<void> {
  historyState.loading = true;
  try {
    const data = await rpc<{ state: PersistedState }>('state.load');
    historyState.items = data.state.history || [];
    historyState.stats = data.state.stats;
    historyState.notes = data.state.notes || [];
  } catch (error) {
    pushError(error);
  } finally {
    historyState.loading = false;
  }
}

export async function clearHistory(): Promise<void> {
  try {
    await rpc('state.history.clear');
    historyState.items = [];
    pushToast('观看记录已清空', 'ok');
  } catch (error) {
    pushError(error);
  }
}

export function setQuality(quality: Settings['quality']): void {
  patchSettings({ quality }, true);
  void playCurrent(false);
}

export async function refreshAuth(platform?: Platform, force = true): Promise<void> {
  try {
    const result = await rpc<{
      statuses?: Record<string, AuthStatus | null>;
      status?: AuthStatus;
    }>('auth.status', platform ? { platform, force } : { force });
    if (result.statuses) Object.assign(flow.statuses, result.statuses);
    if (result.status) flow.statuses[result.status.platform] = result.status;
    flow.guest = !flow.statuses[flow.platform]?.loggedIn;
  } catch {
    /* 状态探测失败不影响播放 */
  }
}

export async function submitCookie(platform: Platform, cookie: string): Promise<{ ok: boolean; message: string }> {
  try {
    const result = await rpc<{ status: AuthStatus; message: string }>('auth.cookie.set', { platform, cookie });
    flow.statuses[platform] = result.status;
    pushToast(result.message, 'ok');
    return { ok: true, message: result.message };
  } catch (error) {
    pushError(error);
    return { ok: false, message: normalizeError(error).message };
  }
}

export async function readCookieFromClipboard(platform: Platform): Promise<{ ok: boolean; message: string }> {
  try {
    const result = await rpc<{ status: AuthStatus; message: string }>('auth.cookie.clipboard', { platform });
    flow.statuses[platform] = result.status;
    pushToast(result.message, 'ok');
    return { ok: true, message: result.message };
  } catch (error) {
    pushError(error);
    return { ok: false, message: normalizeError(error).message };
  }
}

export async function logout(platform: Platform): Promise<void> {
  await rpc('auth.logout', { platform }).catch(() => undefined);
  await refreshAuth(platform);
  pushToast('已退出登录', 'ok');
}
