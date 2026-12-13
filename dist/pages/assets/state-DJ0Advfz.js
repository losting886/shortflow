var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
import { r as reactive, E as shallowRef, m as computed } from "./_aicode-vue-global-CU8ROXQu.js";
import { D as DEFAULT_SETTINGS } from "./defaults-CZ_1IBGt.js";
const bridge = window.aicode;
function normalizeError(error) {
  if (error instanceof Error) return error;
  if (error && typeof error === "object") {
    const record = error;
    const wrapped = new Error(record.message || "操作失败");
    wrapped.code = record.code;
    wrapped.hint = record.hint;
    return wrapped;
  }
  return new Error(String(error));
}
async function rpc(handler, args = {}) {
  try {
    return await bridge.invoke(handler, args);
  } catch (error) {
    throw normalizeError(error);
  }
}
function toast(text) {
  void bridge.toast(text).catch(() => void 0);
}
function fmtCount(value) {
  if (!value || value < 0) return "0";
  if (value >= 1e8) return "".concat((value / 1e8).toFixed(1).replace(/\.0$/, ""), "亿");
  if (value >= 1e4) return "".concat((value / 1e4).toFixed(1).replace(/\.0$/, ""), "万");
  return String(value);
}
function fmtTime(seconds) {
  const total = Math.max(0, Math.round(seconds || 0));
  const h = Math.floor(total / 3600);
  const m = Math.floor(total % 3600 / 60);
  const s = total % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? "".concat(h, ":").concat(pad(m), ":").concat(pad(s)) : "".concat(m, ":").concat(pad(s));
}
function timeAgo(ts) {
  if (!ts) return "";
  const diff = Date.now() - ts;
  if (diff < 6e4) return "刚刚";
  if (diff < 36e5) return "".concat(Math.floor(diff / 6e4), " 分钟前");
  if (diff < 864e5) return "".concat(Math.floor(diff / 36e5), " 小时前");
  if (diff < 2592e6) return "".concat(Math.floor(diff / 864e5), " 天前");
  const date = new Date(ts);
  return "".concat(date.getMonth() + 1, "-").concat(String(date.getDate()).padStart(2, "0"));
}
function platformName(platform) {
  return platform === "bilibili" ? "B 站" : platform === "douyin" ? "抖音" : "快手";
}
function platformAccent(platform) {
  return platform === "bilibili" ? "#FB7299" : platform === "douyin" ? "#25F4EE" : "#FF6A2B";
}
const settings = reactive(__spreadValues({}, DEFAULT_SETTINGS));
const flow = reactive({
  booted: true,
  booting: true,
  bootError: "",
  platform: "bilibili",
  channel: "popular",
  channels: {
    bilibili: [],
    douyin: [],
    kuaishou: []
  },
  items: [],
  index: 0,
  next: null,
  loading: false,
  loadingMore: false,
  error: "",
  notes: [],
  guest: true,
  play: null,
  playError: "",
  playLoading: false,
  liked: false,
  faved: false,
  coined: false,
  statuses: {},
  currentTime: 0,
  duration: 0,
  playing: false,
  waiting: false,
  buffered: 0,
  muted: true,
  rate: 1,
  danmaku: [],
  danmakuOn: false,
  danmakuNote: "",
  pendingSeek: 0,
  resumeHint: "",
  queueSyncedAt: 0,
  watchedSeconds: 0
});
const ui = reactive({
  sheet: "",
  aiExpanded: false,
  aiFocus: "",
  aiUnread: 0,
  showChrome: true,
  immersive: false,
  busy: "",
  loginPlatform: "bilibili",
  loginReason: "",
  gestureFlash: ""
});
const toasts = reactive([]);
const commentsState = reactive({
  itemKey: "",
  loading: false,
  items: [],
  next: null,
  total: 0,
  notes: [],
  sort: "hot",
  draft: "",
  sending: false,
  error: ""
});
const searchState = reactive({
  keyword: "",
  loading: false,
  items: [],
  error: "",
  next: null,
  history: []
});
const historyState = reactive({
  loading: false,
  items: [],
  stats: null,
  notes: []
});
const videoEl = shallowRef(null);
let toastSeq = 0;
function pushToast(text, kind = "info", hint) {
  const id = ++toastSeq;
  toasts.push({ id, text, kind, hint });
  if (toasts.length > 3) toasts.shift();
  window.setTimeout(() => {
    const index = toasts.findIndex((item) => item.id === id);
    if (index >= 0) toasts.splice(index, 1);
  }, kind === "error" ? 4200 : 2400);
}
function pushError(error, fallback = "操作失败") {
  const err = normalizeError(error);
  pushToast(err.message || fallback, "error", err.hint);
}
const currentItem = computed(() => flow.items[flow.index] || null);
const authed = computed(() => {
  var _a;
  return Boolean((_a = flow.statuses[flow.platform]) == null ? void 0 : _a.loggedIn);
});
const progress = computed(() => {
  var _a;
  const total = flow.duration || ((_a = currentItem.value) == null ? void 0 : _a.duration) || 0;
  return total > 0 ? Math.min(1, flow.currentTime / total) : 0;
});
function applyTheme(hostTheme = "dark") {
  const root = document.documentElement;
  const mode = settings.theme === "auto" ? hostTheme : settings.theme;
  root.dataset.mode = mode === "light" ? "light" : "dark";
  root.dataset.accent = settings.accent;
  root.dataset.motion = settings.reduceMotion ? "off" : "on";
  root.style.setProperty("--sf-rs", String(settings.radiusScale));
  root.style.setProperty("--sf-fs", String(settings.fontScale));
  root.style.setProperty("--sf-blur", settings.aiPanelBlur ? "22px" : "0px");
  document.body.style.background = mode === "light" ? "var(--sf-bg)" : "#05060a";
}
let saveTimer = null;
function patchSettings(patch, immediate = false) {
  Object.assign(settings, patch);
  applyTheme(document.documentElement.dataset.mode === "light" ? "light" : "dark");
  if (saveTimer) window.clearTimeout(saveTimer);
  const run = () => {
    saveTimer = null;
    void rpc("state.patch", { settings: __spreadValues({}, settings) }).catch(() => void 0);
  };
  if (immediate) run();
  else saveTimer = window.setTimeout(run, 420);
}
let queueTimer = null;
function syncQueue(delay = 600) {
  if (queueTimer) window.clearTimeout(queueTimer);
  queueTimer = window.setTimeout(() => {
    queueTimer = null;
    void rpc("feed.queue.sync", {
      platform: flow.platform,
      channel: flow.channel,
      items: flow.items.slice(0, 40),
      index: flow.index
    }).catch(() => void 0);
  }, delay);
}
let progressTimer = null;
function saveProgress(delay = 900) {
  const item = currentItem.value;
  if (!item) return;
  if (progressTimer) window.clearTimeout(progressTimer);
  progressTimer = window.setTimeout(() => {
    progressTimer = null;
    void rpc("feed.progress", {
      item,
      index: flow.index,
      position: flow.currentTime,
      channel: flow.channel
    }).catch(() => void 0);
  }, delay);
}
function switchPlatform(next) {
  var _a;
  if (flow.platform === next) return;
  flow.platform = next;
  flow.channel = settings.channelByPlatform[next] || ((_a = flow.channels[next][0]) == null ? void 0 : _a.id) || "popular";
  flow.items = [];
  flow.index = 0;
  flow.play = null;
  flow.next = null;
  flow.danmaku = [];
  flow.danmakuOn = false;
  patchSettings({ lastPlatform: next, channelByPlatform: __spreadProps(__spreadValues({}, settings.channelByPlatform), { [next]: flow.channel }) });
  void loadFeed(true);
}
async function loadFeed(reset, channel) {
  if (flow.loading) return;
  if (channel && channel !== flow.channel) {
    flow.channel = channel;
    reset = true;
  }
  flow.loading = true;
  if (reset) {
    flow.error = "";
    flow.notes = [];
  }
  try {
    const page = await rpc("feed.list", {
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
      const known = new Set(flow.items.map((item) => "".concat(item.platform, ":").concat(item.id)));
      flow.items = flow.items.concat(page.items.filter((item) => !known.has("".concat(item.platform, ":").concat(item.id))));
      flow.next = page.next;
    }
    syncQueue(200);
  } catch (error) {
    const err = normalizeError(error);
    flow.error = err.message;
    flow.notes = err.hint ? [err.hint] : [];
  } finally {
    flow.loading = false;
    patchSettings({ channelByPlatform: __spreadProps(__spreadValues({}, settings.channelByPlatform), { [flow.platform]: flow.channel }) });
  }
}
async function loadMore() {
  if (!flow.next || flow.loadingMore) return;
  flow.loadingMore = true;
  try {
    const page = await rpc("feed.list", {
      platform: flow.platform,
      channel: flow.channel,
      cursor: flow.next
    });
    const known = new Set(flow.items.map((item) => "".concat(item.platform, ":").concat(item.id)));
    flow.items = flow.items.concat(page.items.filter((item) => !known.has("".concat(item.platform, ":").concat(item.id))));
    flow.next = page.next;
    syncQueue(300);
  } catch (error) {
    pushError(error);
  } finally {
    flow.loadingMore = false;
  }
}
const prefetchCache = /* @__PURE__ */ new Map();
let prefetching = null;
function prefetchKey(item) {
  return "".concat(item.platform, ":").concat(item.id);
}
function prefetchNext() {
  if (!settings.preloadNext || settings.dataSaver) return;
  const next = flow.items[flow.index + 1];
  if (!next) return;
  const key = prefetchKey(next);
  if (prefetchCache.has(key) || prefetching === key) return;
  prefetching = key;
  void rpc("feed.play", { item: next, quality: settings.quality }).then((result) => {
    var _a;
    if ((_a = result == null ? void 0 : result.play) == null ? void 0 : _a.url) {
      prefetchCache.set(key, result.play);
      if (prefetchCache.size > 2) {
        const first = prefetchCache.keys().next().value;
        if (first) prefetchCache.delete(first);
      }
    }
  }).catch(() => void 0).finally(() => {
    if (prefetching === key) prefetching = null;
  });
}
async function playCurrent(resetPosition = false) {
  const item = currentItem.value;
  if (!item) return;
  flow.playLoading = true;
  flow.playError = "";
  flow.liked = false;
  flow.faved = false;
  flow.coined = false;
  flow.danmaku = [];
  flow.danmakuNote = "";
  if (resetPosition) flow.currentTime = 0;
  try {
    const key = prefetchKey(item);
    const cached = prefetchCache.get(key);
    if (cached) {
      prefetchCache.delete(key);
      flow.play = cached;
      flow.guest = false;
      flow.duration = item.duration;
      if (flow.danmakuOn) void loadDanmaku();
      window.setTimeout(prefetchNext, 600);
      return;
    }
    const result = await rpc("feed.play", {
      item,
      quality: settings.quality
    });
    flow.play = result.play;
    flow.guest = result.guest;
    flow.duration = item.duration;
    if (flow.danmakuOn) void loadDanmaku();
    window.setTimeout(prefetchNext, 600);
  } catch (error) {
    const err = normalizeError(error);
    flow.playError = err.message;
    flow.play = null;
    if (err.hint) pushToast(err.hint, "error");
  } finally {
    flow.playLoading = false;
  }
}
async function selectIndex(target, options = {}) {
  if (target < 0 || target >= flow.items.length) return;
  await flushProgress();
  flow.index = target;
  flow.pendingSeek = options.keepPosition || 0;
  await playCurrent(true);
  if (flow.pendingSeek > 0 && videoEl.value) {
    try {
      videoEl.value.currentTime = flow.pendingSeek;
    } catch (e) {
    }
  }
  syncQueue(300);
}
function nextVideo() {
  if (flow.index + 1 >= flow.items.length) {
    if (flow.next) {
      void loadMore().then(() => {
        if (flow.index + 1 < flow.items.length) void selectIndex(flow.index + 1);
      });
    } else if (flow.items.length) {
      pushToast("已经是最后一个了", "info");
    }
    return;
  }
  void selectIndex(flow.index + 1);
}
function prevVideo() {
  if (flow.index <= 0) {
    pushToast("已经是第一个了", "info");
    return;
  }
  void selectIndex(flow.index - 1);
}
async function flushProgress() {
  const item = currentItem.value;
  if (!item) return;
  if (progressTimer) {
    window.clearTimeout(progressTimer);
    progressTimer = null;
  }
  await rpc("feed.progress", {
    item,
    index: flow.index,
    position: flow.currentTime,
    channel: flow.channel
  }).catch(() => void 0);
}
async function loadDanmaku() {
  const item = currentItem.value;
  if (!item) return;
  try {
    const result = await rpc("feed.danmaku", { item });
    flow.danmaku = result.items || [];
    flow.danmakuNote = result.note || "";
  } catch (error) {
    flow.danmakuNote = normalizeError(error).message;
  }
}
function toggleDanmaku() {
  flow.danmakuOn = !flow.danmakuOn;
  if (flow.danmakuOn) {
    if (!flow.danmaku.length) void loadDanmaku();
    else toast("弹幕已开");
  } else {
    toast("弹幕已关");
  }
}
async function togglePlay() {
  const video = videoEl.value;
  if (!video) return;
  if (video.paused) {
    await video.play().catch(() => void 0);
  } else {
    video.pause();
  }
}
async function seekTo(seconds) {
  const video = videoEl.value;
  if (!video) return;
  const total = flow.duration || video.duration || 0;
  video.currentTime = Math.max(0, Math.min(total || seconds, seconds));
  flow.currentTime = video.currentTime;
}
function seekBy(delta) {
  const video = videoEl.value;
  if (!video) return;
  void seekTo((video.currentTime || 0) + delta);
  ui.gestureFlash = delta > 0 ? "seek-f" : "seek-b";
  window.setTimeout(() => ui.gestureFlash = "", 460);
}
function flash(kind) {
  ui.gestureFlash = kind;
  window.setTimeout(() => {
    if (ui.gestureFlash === kind) ui.gestureFlash = "";
  }, 520);
}
async function ensureLogin(reason) {
  if (authed.value) return true;
  ui.loginPlatform = flow.platform;
  ui.loginReason = reason;
  ui.sheet = "login";
  return false;
}
async function toggleLike() {
  if (!await ensureLogin("点赞")) return;
  if (ui.busy) return;
  const item = currentItem.value;
  if (!item) return;
  ui.busy = "like";
  const nextValue = !flow.liked;
  flow.liked = nextValue;
  flash("like");
  try {
    const result = await rpc("feed.action", { item, action: "like", value: nextValue });
    pushToast(result.message, "ok");
    if (nextValue) item.stats.like += 1;
    else item.stats.like = Math.max(0, item.stats.like - 1);
  } catch (error) {
    flow.liked = !nextValue;
    pushError(error);
  } finally {
    ui.busy = "";
  }
}
async function toggleFav() {
  if (!await ensureLogin("收藏")) return;
  if (ui.busy) return;
  const item = currentItem.value;
  if (!item) return;
  if (flow.faved) {
    pushToast("已收藏过啦", "info");
    return;
  }
  ui.busy = "fav";
  try {
    const result = await rpc("feed.action", { item, action: "fav" });
    flow.faved = true;
    item.stats.fav = (item.stats.fav || 0) + 1;
    pushToast(result.message, "ok");
  } catch (error) {
    pushError(error);
  } finally {
    ui.busy = "";
  }
}
async function giveCoin() {
  if (!await ensureLogin("投币")) return;
  if (ui.busy) return;
  const item = currentItem.value;
  if (!item) return;
  ui.busy = "coin";
  try {
    const result = await rpc("feed.action", { item, action: "coin" });
    flow.coined = true;
    pushToast(result.message, "ok");
  } catch (error) {
    pushError(error);
  } finally {
    ui.busy = "";
  }
}
async function shareCurrent() {
  const item = currentItem.value;
  if (!item) return;
  try {
    await rpc("feed.share", { item });
    pushToast("链接已复制", "ok");
  } catch (error) {
    pushError(error);
  }
}
async function loadComments(reset = true) {
  const item = currentItem.value;
  if (!item) return;
  const key = "".concat(item.platform, ":").concat(item.id);
  if (reset && commentsState.itemKey === key && commentsState.items.length) return;
  commentsState.loading = true;
  commentsState.error = "";
  if (reset) {
    commentsState.itemKey = key;
    commentsState.items = [];
    commentsState.next = null;
    commentsState.notes = [];
  }
  try {
    const page = await rpc("feed.comments", {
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
async function sendComment() {
  var _a, _b;
  const item = currentItem.value;
  const text = commentsState.draft.trim();
  if (!item || !text) return;
  commentsState.sending = true;
  try {
    const result = await rpc("feed.comment.add", { item, text });
    pushToast(result.message, "ok");
    commentsState.draft = "";
    commentsState.items.unshift({
      id: "local-".concat(Date.now()),
      user: ((_a = flow.statuses.bilibili) == null ? void 0 : _a.name) || "我",
      avatar: (_b = flow.statuses.bilibili) == null ? void 0 : _b.avatar,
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
async function runSearch(keyword) {
  const text = keyword.trim();
  if (!text) return;
  searchState.keyword = text;
  searchState.loading = true;
  searchState.error = "";
  try {
    const page = await rpc("feed.search", {
      keyword: text,
      page: 1
    });
    searchState.items = page.items;
    searchState.next = page.next;
    if (!searchState.history.includes(text)) {
      searchState.history = [text, ...searchState.history].slice(0, 6);
    }
    ui.sheet = "search";
  } catch (error) {
    searchState.error = normalizeError(error).message;
    ui.sheet = "search";
  } finally {
    searchState.loading = false;
  }
}
function playSearchItem(item) {
  ui.sheet = "";
  const exists = flow.items.findIndex((row) => row.platform === item.platform && row.id === item.id);
  if (exists >= 0) {
    void selectIndex(exists);
    return;
  }
  flow.items.splice(flow.index + 1, 0, item);
  void selectIndex(flow.index + 1);
}
async function resolveAndPlay(url) {
  ui.busy = "search";
  try {
    const result = await rpc("feed.resolve", { url });
    playSearchItem(result.item);
    pushToast("已解析：".concat(result.item.title.slice(0, 18)), "ok");
  } catch (error) {
    pushError(error);
  } finally {
    ui.busy = "";
  }
}
async function openOverlay() {
  try {
    await rpc("overlay.open", { width: 216, height: 168 });
    pushToast("悬浮窗已打开，可拖到任意位置", "ok");
  } catch (error) {
    const err = normalizeError(error);
    pushToast(err.message, "error", err.hint);
    ui.sheet = "info";
  }
}
async function loadHistory() {
  historyState.loading = true;
  try {
    const data = await rpc("state.load");
    historyState.items = data.state.history || [];
    historyState.stats = data.state.stats;
    historyState.notes = data.state.notes || [];
  } catch (error) {
    pushError(error);
  } finally {
    historyState.loading = false;
  }
}
async function clearHistory() {
  try {
    await rpc("state.history.clear");
    historyState.items = [];
    pushToast("观看记录已清空", "ok");
  } catch (error) {
    pushError(error);
  }
}
function setQuality(quality) {
  patchSettings({ quality }, true);
  void playCurrent(false);
}
async function refreshAuth(platform, force = true) {
  var _a;
  try {
    const result = await rpc("auth.status", platform ? { platform, force } : { force });
    if (result.statuses) Object.assign(flow.statuses, result.statuses);
    if (result.status) flow.statuses[result.status.platform] = result.status;
    flow.guest = !((_a = flow.statuses[flow.platform]) == null ? void 0 : _a.loggedIn);
  } catch (e) {
  }
}
async function submitCookie(platform, cookie) {
  try {
    const result = await rpc("auth.cookie.set", { platform, cookie });
    flow.statuses[platform] = result.status;
    pushToast(result.message, "ok");
    return { ok: true, message: result.message };
  } catch (error) {
    pushError(error);
    return { ok: false, message: normalizeError(error).message };
  }
}
async function readCookieFromClipboard(platform) {
  try {
    const result = await rpc("auth.cookie.clipboard", { platform });
    flow.statuses[platform] = result.status;
    pushToast(result.message, "ok");
    return { ok: true, message: result.message };
  } catch (error) {
    pushError(error);
    return { ok: false, message: normalizeError(error).message };
  }
}
async function logout(platform) {
  await rpc("auth.logout", { platform }).catch(() => void 0);
  await refreshAuth(platform);
  pushToast("已退出登录", "ok");
}
export {
  platformName as A,
  toggleDanmaku as B,
  openOverlay as C,
  patchSettings as D,
  seekTo as E,
  authed as F,
  sendComment as G,
  rpc as H,
  pushToast as I,
  pushError as J,
  refreshAuth as K,
  normalizeError as L,
  submitCookie as M,
  readCookieFromClipboard as N,
  logout as O,
  searchState as P,
  resolveAndPlay as Q,
  runSearch as R,
  playSearchItem as S,
  setQuality as T,
  loadHistory as U,
  historyState as V,
  clearHistory as W,
  toasts as X,
  flushProgress as Y,
  selectIndex as Z,
  applyTheme as _,
  saveProgress as a,
  playCurrent as b,
  currentItem as c,
  prevVideo as d,
  flash as e,
  flow as f,
  seekBy as g,
  toggleLike as h,
  switchPlatform as i,
  fmtCount as j,
  toggleFav as k,
  loadFeed as l,
  giveCoin as m,
  nextVideo as n,
  shareCurrent as o,
  prefetchNext as p,
  commentsState as q,
  loadComments as r,
  settings as s,
  togglePlay as t,
  ui as u,
  videoEl as v,
  progress as w,
  fmtTime as x,
  timeAgo as y,
  platformAccent as z
};
