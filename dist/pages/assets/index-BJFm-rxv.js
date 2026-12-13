const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./AiHud-fNTUfZaB.js","./_aicode-vue-global-qgpVyiNr.js","./defaults-Cu2a5dxx.js","./defaults-DFQPOfay.css","./AiHud-DIFFg0_u.css"])))=>i.map(i=>d[i]);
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
import { r as reactive, s as shallowRef, l as computed, d as defineComponent, a as ref, o as onMounted, m as onBeforeUnmount, b as openBlock, c as createElementBlock, F as Fragment, i as renderList, n as normalizeStyle, u as unref, t as toDisplayString, w as watch, p as withModifiers, q as createCommentVNode, e as createElementVNode, h as createVNode, T as Transition, v as withCtx, j as normalizeClass, x as createBlock, f as createStaticVNode, g as createTextVNode, y as Teleport, z as renderSlot, A as withDirectives, B as withKeys, C as vModelText, D as TransitionGroup, E as defineAsyncComponent, k as createApp } from "./_aicode-vue-global-qgpVyiNr.js";
import { D as DEFAULT_SETTINGS, _ as _export_sfc, I as Icon } from "./defaults-Cu2a5dxx.js";
const scriptRel = "modulepreload";
const assetsURL = function(dep, importerUrl) {
  return new URL(dep, importerUrl).href;
};
const seen = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    const links = document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = (cspNonceMeta == null ? void 0 : cspNonceMeta.nonce) || (cspNonceMeta == null ? void 0 : cspNonceMeta.getAttribute("nonce"));
    promise = Promise.allSettled(
      deps.map((dep) => {
        dep = assetsURL(dep, importerUrl);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        const isBaseRelative = !!importerUrl;
        if (isBaseRelative) {
          for (let i = links.length - 1; i >= 0; i--) {
            const link2 = links[i];
            if (link2.href === dep && (!isCss || link2.rel === "stylesheet")) {
              return;
            }
          }
        } else if (document.querySelector('link[href="'.concat(dep, '"]').concat(cssSelector))) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error("Unable to preload CSS for ".concat(dep)))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e = new Event("vite:preloadError", {
      cancelable: true
    });
    e.payload = err;
    window.dispatchEvent(e);
    if (!e.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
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
const MAX_ROWS = 22;
const LANES = 5;
const _sfc_main$g = /* @__PURE__ */ defineComponent({
  __name: "DanmakuLayer",
  setup(__props) {
    const layerRef = ref(null);
    const rows = ref([]);
    let cursor = 0;
    let raf = 0;
    let lastTime = -1;
    let lastFrame = 0;
    let laneCursor = 0;
    function bindEl(row, el) {
      row.el = el || null;
      if (row.el) {
        row.width = row.el.offsetWidth || 120;
        row.el.style.transform = "translate3d(".concat(Math.round(row.x), "px, 0, 0)");
      }
    }
    function spawn(text, color, index) {
      var _a;
      const lane = laneCursor++ % LANES;
      const width = Math.max(60, Math.min(360, text.length * (settings.captionSize * 0.62) + 24));
      return {
        key: "".concat(index, "-").concat(Math.random().toString(36).slice(2, 6)),
        text,
        color: color || "#fff",
        lane,
        top: 7 + lane * 9.6,
        born: performance.now(),
        duration: 7600 + Math.random() * 2800,
        width,
        el: null,
        x: (((_a = layerRef.value) == null ? void 0 : _a.clientWidth) || 360) + 20
      };
    }
    function tick() {
      const video = document.querySelector("video");
      const layer = layerRef.value;
      const now = performance.now();
      const delta = lastFrame ? Math.min(64, now - lastFrame) : 16;
      lastFrame = now;
      if (video && layer) {
        const time = video.currentTime;
        if (time < lastTime - 1.2) {
          cursor = 0;
          while (cursor < flow.danmaku.length && flow.danmaku[cursor].t < time) cursor += 1;
          rows.value = [];
        }
        lastTime = time;
        if (!video.paused) {
          let guard = 0;
          while (cursor < flow.danmaku.length && flow.danmaku[cursor].t <= time + 0.4 && guard < 5) {
            const item = flow.danmaku[cursor];
            if (item.text && !/^[0-9\s]+$/.test(item.text)) {
              rows.value.push(spawn(item.text, item.color, cursor));
            }
            cursor += 1;
            guard += 1;
          }
          if (rows.value.length > MAX_ROWS) rows.value.splice(0, rows.value.length - MAX_ROWS);
          const width = layer.clientWidth;
          for (const row of rows.value) {
            const progress2 = (now - row.born) / row.duration;
            row.x = width - (width + row.width) * progress2;
            if (row.el) row.el.style.transform = "translate3d(".concat(Math.round(row.x), "px, 0, 0)");
          }
          rows.value = rows.value.filter((row) => row.x > -row.width - 40);
        } else {
          for (const row of rows.value) row.born += delta;
        }
      }
      raf = window.requestAnimationFrame(tick);
    }
    onMounted(() => {
      raf = window.requestAnimationFrame(tick);
    });
    onBeforeUnmount(() => window.cancelAnimationFrame(raf));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "div",
        {
          ref_key: "layerRef",
          ref: layerRef,
          class: "danmaku",
          "aria-hidden": "true"
        },
        [
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(rows.value, (row) => {
              return openBlock(), createElementBlock(
                "div",
                {
                  key: row.key,
                  class: "dm",
                  style: normalizeStyle({ top: "".concat(row.top, "%"), color: row.color, fontSize: "".concat(unref(settings).captionSize, "px") }),
                  ref_for: true,
                  ref: (el) => bindEl(row, el)
                },
                toDisplayString(row.text),
                5
                /* TEXT, STYLE */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ],
        512
        /* NEED_PATCH */
      );
    };
  }
});
const DanmakuLayer = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["__scopeId", "data-v-2b6f54dc"]]);
const _hoisted_1$f = ["src"];
const _hoisted_2$f = {
  key: 1,
  class: "poster-veil"
};
const _hoisted_3$f = ["poster", "muted", "loop", "src"];
const _hoisted_4$e = {
  key: 2,
  class: "poster-hint"
};
const _hoisted_5$d = { class: "poster-hint__play" };
const _hoisted_6$d = { class: "poster-hint__text" };
const _hoisted_7$d = { class: "flash__disc" };
const _hoisted_8$c = {
  key: 0,
  class: "flash__text"
};
const _hoisted_9$b = {
  key: 1,
  class: "flash__text"
};
const _hoisted_10$a = {
  key: 2,
  class: "center-state"
};
const _hoisted_11$a = { class: "center-state__sub" };
const _hoisted_12$9 = {
  key: 3,
  class: "center-state center-state--card"
};
const _hoisted_13$9 = { class: "err-badge" };
const _hoisted_14$9 = { class: "center-state__text" };
const _hoisted_15$9 = {
  key: 4,
  class: "center-state center-state--card"
};
const _hoisted_16$9 = { class: "err-badge" };
const _hoisted_17$9 = { class: "center-state__text" };
const _hoisted_18$8 = { class: "center-state__actions" };
const _hoisted_19$8 = {
  key: 0,
  class: "resume-pill glass"
};
const _sfc_main$f = /* @__PURE__ */ defineComponent({
  __name: "StageView",
  emits: ["paste"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const emit = __emit;
    const item = currentItem;
    const dragY = ref(0);
    const dragging = ref(false);
    const ready = ref(false);
    const posterFailed = ref(false);
    const frameClass = computed(() => {
      var _a, _b;
      return {
        "frame--portrait": ((_a = item.value) == null ? void 0 : _a.shape) === "portrait",
        "frame--square": ((_b = item.value) == null ? void 0 : _b.shape) === "square",
        "frame--wide": !item.value || item.value.shape === "landscape"
      };
    });
    const flashIcon = computed(() => {
      if (ui.gestureFlash === "play") return "play";
      if (ui.gestureFlash === "pause") return "pause";
      if (ui.gestureFlash === "like") return "heartFill";
      if (ui.gestureFlash === "speed") return "bolt";
      return ui.gestureFlash === "seek-f" ? "chevronRight" : "chevronLeft";
    });
    function setVideo(el) {
      videoEl.value = el || null;
    }
    function onMeta() {
      var _a;
      const video = videoEl.value;
      if (!video) return;
      flow.duration = video.duration || ((_a = item.value) == null ? void 0 : _a.duration) || 0;
      if (flow.pendingSeek > 0) {
        try {
          video.currentTime = Math.min(flow.pendingSeek, Math.max(0, video.duration - 0.4));
        } catch (e) {
        }
        flow.pendingSeek = 0;
      }
      if (settings.autoplay) void video.play().catch(() => void 0);
    }
    function onTime() {
      const video = videoEl.value;
      if (!video) return;
      flow.currentTime = video.currentTime;
      if (video.duration && Number.isFinite(video.duration)) flow.duration = video.duration;
      flow.watchedSeconds += 0.25;
      if (Math.floor(video.currentTime) % 5 === 0) saveProgress(400);
    }
    function onProgress() {
      const video = videoEl.value;
      if (!video || !video.buffered.length || !video.duration) return;
      flow.buffered = video.buffered.end(video.buffered.length - 1) / video.duration;
    }
    function onPlay() {
      flow.playing = true;
      flow.waiting = false;
    }
    function onPause() {
      flow.playing = false;
      saveProgress(200);
    }
    function onPlaying() {
      flow.waiting = false;
      flow.playing = true;
      ready.value = true;
    }
    function onEnded() {
      if (settings.loop) {
        const video = videoEl.value;
        if (video) {
          video.currentTime = 0;
          void video.play().catch(() => void 0);
        }
        return;
      }
      if (settings.autoNext) nextVideo();
    }
    let autoSkips = 0;
    const srcIndex = ref(0);
    const currentSrc = computed(() => {
      const play = flow.play;
      if (!play) return "";
      const list = [play.url, ...play.backups || []].filter(Boolean);
      return list[Math.min(srcIndex.value, list.length - 1)] || "";
    });
    function tryNextSource() {
      var _a;
      const play = flow.play;
      if (!play) return false;
      const total = 1 + (((_a = play.backups) == null ? void 0 : _a.length) || 0);
      if (srcIndex.value + 1 >= total) return false;
      srcIndex.value += 1;
      ready.value = false;
      return true;
    }
    function onError() {
      if (!flow.play) return;
      const video = videoEl.value;
      if (video && (video.currentTime > 0 || video.readyState >= 3)) return;
      if (tryNextSource()) return;
      flow.playError = "视频源加载失败，可能是直链过期或被限制。";
      maybeAutoSkip();
    }
    function maybeAutoSkip() {
      if (!settings.autoNext || autoSkips >= 2) return;
      autoSkips += 1;
      window.setTimeout(() => {
        if (flow.playError) {
          flow.playError = "";
          nextVideo();
        }
      }, 900);
    }
    function retry() {
      flow.playError = "";
      void playCurrent(true);
    }
    function skip() {
      flow.playError = "";
      nextVideo();
    }
    let startX = 0;
    let startY = 0;
    let startAt = 0;
    let moved = false;
    let swiped = false;
    let longActive = false;
    let longTimer = null;
    let tapCount = 0;
    let tapTimer = null;
    let lastRate = 1;
    function begin(x, y) {
      startX = x;
      startY = y;
      startAt = Date.now();
      moved = false;
      swiped = false;
      longActive = false;
      dragging.value = true;
      if (longTimer) window.clearTimeout(longTimer);
      if (settings.gestureLongPressSpeed) {
        longTimer = window.setTimeout(() => {
          if (moved || swiped) return;
          const video = videoEl.value;
          if (!video || video.paused) return;
          longActive = true;
          lastRate = video.playbackRate;
          video.playbackRate = 2;
          flash("speed");
        }, 380);
      }
    }
    function move(x, y) {
      const dx = x - startX;
      const dy = y - startY;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
      if (longActive) return;
      if (!settings.gestureSwipe) return;
      if (!swiped && Math.abs(dy) > Math.max(46, settings.swipeThreshold)) {
        swiped = true;
        dragY.value = dy > 0 ? Math.min(120, dy * 0.4) : Math.max(-120, dy * 0.4);
      } else if (Math.abs(dy) > 6) {
        dragY.value = Math.max(-120, Math.min(120, dy * 0.28));
      }
    }
    function end(x, y) {
      dragging.value = false;
      if (longTimer) window.clearTimeout(longTimer);
      const dy = y - startY;
      const dx = x - startX;
      const dt = Date.now() - startAt;
      if (longActive) {
        longActive = false;
        const video = videoEl.value;
        if (video) video.playbackRate = lastRate;
        dragY.value = 0;
        return;
      }
      if (swiped) {
        dragY.value = 0;
        if (dy < 0) nextVideo();
        else prevVideo();
        return;
      }
      dragY.value = 0;
      if (moved || dt > 320) return;
      const width = window.innerWidth;
      const ratio = x / width;
      if (ratio < 0.26) {
        if (settings.gestureSideSeek) seekBy(-settings.seekStep);
        return;
      }
      if (ratio > 0.74) {
        if (settings.gestureSideSeek) seekBy(settings.seekStep);
        return;
      }
      tapCount += 1;
      if (tapTimer) window.clearTimeout(tapTimer);
      tapTimer = window.setTimeout(() => {
        if (tapCount === 1) {
          void togglePlay();
          flash(flow.playing ? "pause" : "play");
        } else if (tapCount >= 2 && settings.gestureDoubleTapLike) {
          void toggleLike();
        }
        tapCount = 0;
      }, 240);
      if (tapCount === 1 && dx === 0) flash(flow.playing ? "pause" : "play");
    }
    function onDown(event) {
      const touch = event.touches[0];
      if (!touch) return;
      begin(touch.clientX, touch.clientY);
    }
    function onDownMouse(event) {
      begin(event.clientX, event.clientY);
      const up = (e) => {
        end(e.clientX, e.clientY);
        window.removeEventListener("mouseup", up);
      };
      window.addEventListener("mouseup", up);
    }
    function onMove(event) {
      const touch = event.touches[0];
      if (!touch) return;
      move(touch.clientX, touch.clientY);
    }
    function onUp(event) {
      const touch = event.changedTouches[0];
      if (!touch) return;
      end(touch.clientX, touch.clientY);
    }
    let wheelAt = 0;
    function onWheel(event) {
      const now = Date.now();
      if (now - wheelAt < 720) return;
      if (Math.abs(event.deltaY) < 12) return;
      wheelAt = now;
      if (event.deltaY > 0) nextVideo();
      else prevVideo();
    }
    watch(
      () => settings.muted,
      (value) => {
        if (videoEl.value) videoEl.value.muted = value;
      }
    );
    watch(
      () => settings.playbackRate,
      (value) => {
        if (videoEl.value) videoEl.value.playbackRate = value;
        flow.rate = value;
      }
    );
    watch(
      () => flow.playError,
      (value) => {
        if (!value) {
          autoSkips = 0;
          return;
        }
        if (/取不到|播不了|BILI_PLAY|没有可直链|源加载失败/.test(value)) maybeAutoSkip();
      }
    );
    watch(
      () => {
        var _a;
        return (_a = flow.play) == null ? void 0 : _a.url;
      },
      async (url) => {
        srcIndex.value = 0;
        ready.value = false;
        posterFailed.value = false;
        if (!url) return;
        const video = videoEl.value;
        if (!video) return;
        video.muted = flow.muted;
        video.playbackRate = settings.playbackRate;
        if (settings.autoplay) {
          await new Promise((resolve) => window.setTimeout(resolve, 60));
          void video.play().catch(() => {
          });
        }
      }
    );
    onBeforeUnmount(() => {
      if (longTimer) window.clearTimeout(longTimer);
      if (tapTimer) window.clearTimeout(tapTimer);
    });
    __expose({ retry, skip });
    return (_ctx, _cache) => {
      var _a, _b;
      return openBlock(), createElementBlock(
        "div",
        {
          class: "stage",
          onWheel: withModifiers(onWheel, ["prevent"])
        },
        [
          unref(settings).ambientGlow && ((_a = unref(item)) == null ? void 0 : _a.cover) ? (openBlock(), createElementBlock(
            "div",
            {
              key: 0,
              class: "ambient",
              style: normalizeStyle({ backgroundImage: "url('".concat(unref(item).cover, "')") })
            },
            null,
            4
            /* STYLE */
          )) : createCommentVNode("v-if", true),
          _cache[8] || (_cache[8] = createElementVNode(
            "div",
            { class: "veil" },
            null,
            -1
            /* CACHED */
          )),
          createVNode(Transition, { name: "swap" }, {
            default: withCtx(() => {
              var _a2, _b2, _c;
              return [
                (openBlock(), createElementBlock(
                  "div",
                  {
                    key: unref(item) ? "".concat(unref(item).platform, ":").concat(unref(item).id) : "empty",
                    class: normalizeClass(["frame", [frameClass.value, { "is-dragging": dragging.value }]]),
                    style: normalizeStyle({ transform: dragY.value ? "translate3d(0, ".concat(dragY.value, "px, 0)") : void 0 })
                  },
                  [
                    ((_a2 = unref(item)) == null ? void 0 : _a2.cover) ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      class: "poster",
                      src: unref(item).cover,
                      alt: "",
                      onError: _cache[0] || (_cache[0] = ($event) => posterFailed.value = true)
                    }, null, 40, _hoisted_1$f)) : createCommentVNode("v-if", true),
                    ((_b2 = unref(item)) == null ? void 0 : _b2.cover) ? (openBlock(), createElementBlock("div", _hoisted_2$f)) : createCommentVNode("v-if", true),
                    createElementVNode("video", {
                      ref: setVideo,
                      class: normalizeClass(["video", { "is-ready": ready.value }]),
                      poster: ((_c = unref(item)) == null ? void 0 : _c.cover) || void 0,
                      playsinline: "",
                      "webkit-playsinline": "",
                      preload: "auto",
                      muted: unref(flow).muted,
                      loop: unref(settings).loop,
                      src: currentSrc.value || void 0,
                      onLoadedmetadata: onMeta,
                      onTimeupdate: onTime,
                      onProgress,
                      onPlay,
                      onPause,
                      onWaiting: _cache[1] || (_cache[1] = ($event) => unref(flow).waiting = true),
                      onPlaying,
                      onEnded,
                      onError
                    }, null, 42, _hoisted_3$f),
                    !unref(flow).playing && !unref(flow).playLoading && !unref(flow).playError ? (openBlock(), createElementBlock("div", _hoisted_4$e, [
                      createElementVNode("span", _hoisted_5$d, [
                        createVNode(Icon, {
                          name: "play",
                          size: 26
                        })
                      ]),
                      createElementVNode(
                        "span",
                        _hoisted_6$d,
                        toDisplayString(unref(flow).play ? "点击播放" : unref(settings).autoplay ? "正在取流…" : "点击播放"),
                        1
                        /* TEXT */
                      )
                    ])) : createCommentVNode("v-if", true)
                  ],
                  6
                  /* CLASS, STYLE */
                ))
              ];
            }),
            _: 1
            /* STABLE */
          }),
          unref(flow).danmakuOn && unref(flow).danmaku.length ? (openBlock(), createBlock(DanmakuLayer, { key: 1 })) : createCommentVNode("v-if", true),
          createElementVNode(
            "div",
            {
              class: "hit",
              onTouchstartPassive: onDown,
              onTouchmove: withModifiers(onMove, ["prevent"]),
              onTouchend: onUp,
              onTouchcancel: onUp,
              onMousedown: onDownMouse
            },
            [..._cache[3] || (_cache[3] = [
              createElementVNode(
                "div",
                { class: "zone zone--l" },
                null,
                -1
                /* CACHED */
              ),
              createElementVNode(
                "div",
                { class: "zone zone--c" },
                null,
                -1
                /* CACHED */
              ),
              createElementVNode(
                "div",
                { class: "zone zone--r" },
                null,
                -1
                /* CACHED */
              )
            ])],
            32
            /* NEED_HYDRATION */
          ),
          createVNode(Transition, { name: "flash" }, {
            default: withCtx(() => [
              unref(ui).gestureFlash ? (openBlock(), createElementBlock(
                "div",
                {
                  key: 0,
                  class: normalizeClass(["flash", "flash--".concat(unref(ui).gestureFlash)])
                },
                [
                  createElementVNode("div", _hoisted_7$d, [
                    createVNode(Icon, {
                      name: flashIcon.value,
                      size: 34
                    }, null, 8, ["name"]),
                    unref(ui).gestureFlash === "speed" ? (openBlock(), createElementBlock("span", _hoisted_8$c, "2× 快进中")) : unref(ui).gestureFlash === "like" ? (openBlock(), createElementBlock("span", _hoisted_9$b, "已点赞")) : createCommentVNode("v-if", true)
                  ])
                ],
                2
                /* CLASS */
              )) : createCommentVNode("v-if", true)
            ]),
            _: 1
            /* STABLE */
          }),
          unref(flow).playLoading ? (openBlock(), createElementBlock("div", _hoisted_10$a, [
            _cache[4] || (_cache[4] = createElementVNode(
              "div",
              { class: "loader" },
              [
                createElementVNode("span", { class: "loader__ring" }),
                createElementVNode("span", { class: "loader__ring loader__ring--b" })
              ],
              -1
              /* CACHED */
            )),
            _cache[5] || (_cache[5] = createElementVNode(
              "p",
              { class: "center-state__text" },
              "正在取流…",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "p",
              _hoisted_11$a,
              toDisplayString((_b = unref(item)) == null ? void 0 : _b.title),
              1
              /* TEXT */
            )
          ])) : unref(flow).playError ? (openBlock(), createElementBlock("div", _hoisted_12$9, [
            createElementVNode("div", _hoisted_13$9, [
              createVNode(Icon, {
                name: "alert",
                size: 18
              })
            ]),
            _cache[6] || (_cache[6] = createElementVNode(
              "p",
              { class: "center-state__title" },
              "这个视频播不了",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "p",
              _hoisted_14$9,
              toDisplayString(unref(flow).playError),
              1
              /* TEXT */
            ),
            createElementVNode("div", { class: "center-state__actions" }, [
              createElementVNode("button", {
                class: "btn-ghost",
                onClick: retry
              }, "重试"),
              createElementVNode("button", {
                class: "btn-primary",
                onClick: skip
              }, "换一个")
            ])
          ])) : !unref(flow).items.length && !unref(flow).loading ? (openBlock(), createElementBlock("div", _hoisted_15$9, [
            createElementVNode("div", _hoisted_16$9, [
              createVNode(Icon, {
                name: "film",
                size: 18
              })
            ]),
            _cache[7] || (_cache[7] = createElementVNode(
              "p",
              { class: "center-state__title" },
              "这个频道还没内容",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "p",
              _hoisted_17$9,
              toDisplayString(unref(flow).notes[0] || unref(flow).error || "换一个频道，或粘贴一个视频链接。"),
              1
              /* TEXT */
            ),
            createElementVNode("div", _hoisted_18$8, [
              createElementVNode("button", {
                class: "btn-ghost",
                onClick: _cache[2] || (_cache[2] = ($event) => emit("paste"))
              }, "粘贴链接"),
              createElementVNode("button", {
                class: "btn-primary",
                onClick: retry
              }, "重新加载")
            ])
          ])) : createCommentVNode("v-if", true),
          createVNode(Transition, { name: "fade" }, {
            default: withCtx(() => [
              unref(flow).resumeHint ? (openBlock(), createElementBlock("div", _hoisted_19$8, [
                createVNode(Icon, {
                  name: "replay",
                  size: 14
                }),
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(unref(flow).resumeHint),
                  1
                  /* TEXT */
                )
              ])) : createCommentVNode("v-if", true)
            ]),
            _: 1
            /* STABLE */
          })
        ],
        32
        /* NEED_HYDRATION */
      );
    };
  }
});
const StageView = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["__scopeId", "data-v-11919788"]]);
const _hoisted_1$e = { class: "top__left glass" };
const _hoisted_2$e = { class: "source__plat" };
const _hoisted_3$e = { class: "source__channel" };
const _hoisted_4$d = { class: "top__right glass" };
const _hoisted_5$c = ["src"];
const _hoisted_6$c = { key: 1 };
const _hoisted_7$c = {
  key: 2,
  class: "avatar__badge"
};
const _hoisted_8$b = {
  key: 0,
  class: "menu"
};
const _hoisted_9$a = { class: "menu__panel glass" };
const _hoisted_10$9 = { class: "menu__segment" };
const _hoisted_11$9 = ["onClick"];
const _hoisted_12$8 = { class: "menu__title" };
const _hoisted_13$8 = ["onClick"];
const _hoisted_14$8 = { class: "menu__row-main" };
const _hoisted_15$8 = { class: "menu__row-name" };
const _hoisted_16$8 = { class: "menu__row-hint" };
const _hoisted_17$8 = { class: "menu__foot" };
const _sfc_main$e = /* @__PURE__ */ defineComponent({
  __name: "TopBar",
  emits: ["settings", "login", "search"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const platforms = [
      { id: "bilibili", short: "B 站", dot: "#FB7299" },
      { id: "douyin", short: "抖音", dot: "#25F4EE" },
      { id: "kuaishou", short: "快手", dot: "#FF6A2B" }
    ];
    const menu = ref(false);
    const channels = computed(() => flow.channels[flow.platform] || []);
    const currentChannel = computed(() => channels.value.find((item) => item.id === flow.channel) || channels.value[0]);
    const platformShort = computed(() => {
      var _a;
      return ((_a = platforms.find((item) => item.id === flow.platform)) == null ? void 0 : _a.short) || "";
    });
    const platformLabel = computed(() => {
      var _a;
      return ((_a = platforms.find((item) => item.id === flow.platform)) == null ? void 0 : _a.short) || "";
    });
    const platformColor = computed(() => {
      var _a;
      return ((_a = platforms.find((item) => item.id === flow.platform)) == null ? void 0 : _a.dot) || "#fff";
    });
    const avatarText = computed(() => {
      var _a;
      const name = (_a = flow.statuses[flow.platform]) == null ? void 0 : _a.name;
      if (!name) return "游";
      return name.slice(0, 1).toUpperCase();
    });
    function modeLabel(mode) {
      return mode === "feed" ? "直连" : mode === "link" ? "链接" : "混合";
    }
    function pickPlatform(platform) {
      menu.value = false;
      if (platform === flow.platform) return;
      switchPlatform(platform);
    }
    function pickChannel(id) {
      menu.value = false;
      if (id === flow.channel) return;
      void loadFeed(true, id);
      flow.danmakuOn = false;
    }
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e;
      return openBlock(), createElementBlock(
        "header",
        {
          class: normalizeClass(["top", { "top--hidden": !unref(ui).showChrome && !unref(ui).aiExpanded }])
        },
        [
          createElementVNode("div", _hoisted_1$e, [
            _cache[6] || (_cache[6] = createStaticVNode('<div class="brand" data-v-23d90627><svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true" data-v-23d90627><defs data-v-23d90627><linearGradient id="sfLogo" x1="0" y1="0" x2="1" y2="1" data-v-23d90627><stop offset="0%" stop-color="var(--sf-flow-1)" data-v-23d90627></stop><stop offset="100%" stop-color="var(--sf-flow-2)" data-v-23d90627></stop></linearGradient></defs><rect x="1" y="1" width="30" height="30" rx="10" fill="url(#sfLogo)" opacity="0.18" data-v-23d90627></rect><rect x="1.6" y="1.6" width="28.8" height="28.8" rx="9.4" fill="none" stroke="url(#sfLogo)" stroke-width="1.2" data-v-23d90627></rect><path d="M13 10.6v10.8L23 16z" fill="url(#sfLogo)" data-v-23d90627></path><circle cx="23.4" cy="8.8" r="1.6" fill="var(--sf-flow-3)" data-v-23d90627></circle></svg><div class="brand__text" data-v-23d90627><strong data-v-23d90627>流光</strong><span data-v-23d90627>SHORTFLOW</span></div></div>', 1)),
            createElementVNode("button", {
              class: "source",
              onClick: _cache[0] || (_cache[0] = ($event) => menu.value = !menu.value)
            }, [
              createElementVNode(
                "span",
                {
                  class: "source__dot",
                  style: normalizeStyle({ background: platformColor.value })
                },
                null,
                4
                /* STYLE */
              ),
              createElementVNode(
                "span",
                _hoisted_2$e,
                toDisplayString(platformShort.value),
                1
                /* TEXT */
              ),
              _cache[5] || (_cache[5] = createElementVNode(
                "span",
                { class: "source__sep" },
                "·",
                -1
                /* CACHED */
              )),
              createElementVNode(
                "span",
                _hoisted_3$e,
                toDisplayString(((_a = currentChannel.value) == null ? void 0 : _a.name) || "频道"),
                1
                /* TEXT */
              ),
              createVNode(Icon, {
                name: "chevronDown",
                size: 12,
                class: "source__chev"
              })
            ])
          ]),
          createElementVNode("div", _hoisted_4$d, [
            createElementVNode("button", {
              class: "icon-btn",
              title: "搜索",
              onClick: _cache[1] || (_cache[1] = ($event) => emit("search"))
            }, [
              createVNode(Icon, {
                name: "search",
                size: 19
              })
            ]),
            createElementVNode("button", {
              class: "icon-btn",
              title: "设置",
              onClick: _cache[2] || (_cache[2] = ($event) => emit("settings"))
            }, [
              createVNode(Icon, {
                name: "settings",
                size: 19
              })
            ]),
            createElementVNode(
              "button",
              {
                class: normalizeClass(["avatar", { "avatar--on": Boolean((_b = unref(flow).statuses[unref(flow).platform]) == null ? void 0 : _b.loggedIn) }]),
                title: "账号",
                onClick: _cache[3] || (_cache[3] = ($event) => emit("login"))
              },
              [
                ((_c = unref(flow).statuses[unref(flow).platform]) == null ? void 0 : _c.avatar) ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: (_d = unref(flow).statuses[unref(flow).platform]) == null ? void 0 : _d.avatar,
                  alt: ""
                }, null, 8, _hoisted_5$c)) : (openBlock(), createElementBlock(
                  "span",
                  _hoisted_6$c,
                  toDisplayString(avatarText.value),
                  1
                  /* TEXT */
                )),
                ((_e = unref(flow).statuses[unref(flow).platform]) == null ? void 0 : _e.loggedIn) ? (openBlock(), createElementBlock("i", _hoisted_7$c)) : createCommentVNode("v-if", true)
              ],
              2
              /* CLASS */
            )
          ]),
          createVNode(Transition, { name: "drop" }, {
            default: withCtx(() => [
              menu.value ? (openBlock(), createElementBlock("div", _hoisted_8$b, [
                createElementVNode("button", {
                  class: "menu__backdrop",
                  "aria-label": "关闭",
                  onClick: _cache[4] || (_cache[4] = ($event) => menu.value = false)
                }),
                createElementVNode("div", _hoisted_9$a, [
                  createElementVNode("div", _hoisted_10$9, [
                    (openBlock(), createElementBlock(
                      Fragment,
                      null,
                      renderList(platforms, (platform) => {
                        return createElementVNode("button", {
                          key: platform.id,
                          class: normalizeClass(["menu__plat", { "is-on": unref(flow).platform === platform.id }]),
                          onClick: ($event) => pickPlatform(platform.id)
                        }, [
                          createElementVNode(
                            "i",
                            {
                              style: normalizeStyle({ background: platform.dot })
                            },
                            null,
                            4
                            /* STYLE */
                          ),
                          createTextVNode(
                            " " + toDisplayString(platform.short),
                            1
                            /* TEXT */
                          )
                        ], 10, _hoisted_11$9);
                      }),
                      64
                      /* STABLE_FRAGMENT */
                    ))
                  ]),
                  createElementVNode(
                    "p",
                    _hoisted_12$8,
                    toDisplayString(platformLabel.value) + " · 频道",
                    1
                    /* TEXT */
                  ),
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(channels.value, (channel) => {
                      return openBlock(), createElementBlock("button", {
                        key: channel.id,
                        class: normalizeClass(["menu__row", { "is-on": unref(flow).channel === channel.id }]),
                        onClick: ($event) => pickChannel(channel.id)
                      }, [
                        createElementVNode("span", _hoisted_14$8, [
                          createElementVNode(
                            "span",
                            _hoisted_15$8,
                            toDisplayString(channel.name),
                            1
                            /* TEXT */
                          ),
                          createElementVNode(
                            "span",
                            _hoisted_16$8,
                            toDisplayString(channel.hint),
                            1
                            /* TEXT */
                          )
                        ]),
                        createElementVNode(
                          "span",
                          {
                            class: normalizeClass(["tag", "tag--".concat(channel.mode)])
                          },
                          toDisplayString(modeLabel(channel.mode)),
                          3
                          /* TEXT, CLASS */
                        ),
                        unref(flow).channel === channel.id ? (openBlock(), createBlock(Icon, {
                          key: 0,
                          name: "check",
                          size: 15
                        })) : createCommentVNode("v-if", true)
                      ], 10, _hoisted_13$8);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  )),
                  createElementVNode("div", _hoisted_17$8, [
                    createVNode(Icon, {
                      name: unref(flow).guest ? "eyeOff" : "check",
                      size: 12
                    }, null, 8, ["name"]),
                    createElementVNode(
                      "span",
                      null,
                      toDisplayString(unref(flow).guest ? "游客模式：低画质 + 随机顺序" : "已登录：高清与互动可用"),
                      1
                      /* TEXT */
                    )
                  ])
                ])
              ])) : createCommentVNode("v-if", true)
            ]),
            _: 1
            /* STABLE */
          })
        ],
        2
        /* CLASS */
      );
    };
  }
});
const TopBar = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["__scopeId", "data-v-23d90627"]]);
const _hoisted_1$d = { class: "rail__count num" };
const _hoisted_2$d = { class: "rail__count num" };
const _hoisted_3$d = { class: "rail__disc" };
const _hoisted_4$c = { class: "rail__count num" };
const _hoisted_5$b = { class: "rail__disc" };
const _hoisted_6$b = { class: "rail__count num" };
const _hoisted_7$b = { class: "rail__disc" };
const _hoisted_8$a = { class: "rail__disc" };
const _sfc_main$d = /* @__PURE__ */ defineComponent({
  __name: "SideRail",
  emits: ["more"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const item = currentItem;
    const bump = ref("");
    watch(
      () => flow.liked,
      (value) => {
        if (!value) return;
        bump.value = "like";
        window.setTimeout(() => bump.value = "", 420);
      }
    );
    watch(
      () => flow.faved,
      (value) => {
        if (!value) return;
        bump.value = "fav";
        window.setTimeout(() => bump.value = "", 420);
      }
    );
    function openComments() {
      var _a;
      ui.sheet = "comments";
      if (commentsState.itemKey !== "".concat(flow.platform, ":").concat((_a = flow.items[flow.index]) == null ? void 0 : _a.id)) {
        void loadComments(true);
      }
    }
    return (_ctx, _cache) => {
      var _a, _b, _c, _d;
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["rail", { "rail--ghost": unref(settings).railStyle === "ghost", "rail--tuck": unref(ui).aiExpanded }])
        },
        [
          createElementVNode(
            "button",
            {
              class: normalizeClass(["rail__btn", { "is-liked": unref(flow).liked }]),
              onClick: _cache[0] || (_cache[0] = //@ts-ignore
              (...args) => unref(toggleLike) && unref(toggleLike)(...args))
            },
            [
              createElementVNode(
                "span",
                {
                  class: normalizeClass(["rail__disc", { "is-bump": bump.value === "like" }])
                },
                [
                  createVNode(Icon, {
                    name: unref(flow).liked ? "heartFill" : "heart",
                    size: 22
                  }, null, 8, ["name"])
                ],
                2
                /* CLASS */
              ),
              createElementVNode(
                "span",
                _hoisted_1$d,
                toDisplayString(unref(fmtCount)(((_a = unref(item)) == null ? void 0 : _a.stats.like) || 0)),
                1
                /* TEXT */
              )
            ],
            2
            /* CLASS */
          ),
          createElementVNode(
            "button",
            {
              class: normalizeClass(["rail__btn", { "is-faved": unref(flow).faved }]),
              onClick: _cache[1] || (_cache[1] = //@ts-ignore
              (...args) => unref(toggleFav) && unref(toggleFav)(...args))
            },
            [
              createElementVNode(
                "span",
                {
                  class: normalizeClass(["rail__disc", { "is-bump": bump.value === "fav" }])
                },
                [
                  createVNode(Icon, {
                    name: unref(flow).faved ? "starFill" : "star",
                    size: 21
                  }, null, 8, ["name"])
                ],
                2
                /* CLASS */
              ),
              createElementVNode(
                "span",
                _hoisted_2$d,
                toDisplayString(unref(fmtCount)(((_b = unref(item)) == null ? void 0 : _b.stats.fav) || 0)),
                1
                /* TEXT */
              )
            ],
            2
            /* CLASS */
          ),
          createElementVNode(
            "button",
            {
              class: normalizeClass(["rail__btn", { "is-coined": unref(flow).coined }]),
              onClick: _cache[2] || (_cache[2] = //@ts-ignore
              (...args) => unref(giveCoin) && unref(giveCoin)(...args))
            },
            [
              createElementVNode("span", _hoisted_3$d, [
                createVNode(Icon, {
                  name: "coin",
                  size: 21
                })
              ]),
              createElementVNode(
                "span",
                _hoisted_4$c,
                toDisplayString(unref(fmtCount)(((_c = unref(item)) == null ? void 0 : _c.stats.coin) || 0)),
                1
                /* TEXT */
              )
            ],
            2
            /* CLASS */
          ),
          createElementVNode("button", {
            class: "rail__btn",
            onClick: openComments
          }, [
            createElementVNode("span", _hoisted_5$b, [
              createVNode(Icon, {
                name: "comment",
                size: 21
              })
            ]),
            createElementVNode(
              "span",
              _hoisted_6$b,
              toDisplayString(unref(fmtCount)(((_d = unref(item)) == null ? void 0 : _d.stats.comment) || 0)),
              1
              /* TEXT */
            )
          ]),
          createElementVNode("button", {
            class: "rail__btn",
            onClick: _cache[3] || (_cache[3] = //@ts-ignore
            (...args) => unref(shareCurrent) && unref(shareCurrent)(...args))
          }, [
            createElementVNode("span", _hoisted_7$b, [
              createVNode(Icon, {
                name: "share",
                size: 20
              })
            ]),
            _cache[5] || (_cache[5] = createElementVNode(
              "span",
              { class: "rail__count" },
              "分享",
              -1
              /* CACHED */
            ))
          ]),
          createElementVNode("button", {
            class: "rail__btn",
            onClick: _cache[4] || (_cache[4] = ($event) => emit("more"))
          }, [
            createElementVNode("span", _hoisted_8$a, [
              createVNode(Icon, {
                name: "more",
                size: 20
              })
            ]),
            _cache[6] || (_cache[6] = createElementVNode(
              "span",
              { class: "rail__count" },
              "更多",
              -1
              /* CACHED */
            ))
          ])
        ],
        2
        /* CLASS */
      );
    };
  }
});
const SideRail = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["__scopeId", "data-v-a607ae83"]]);
const _hoisted_1$c = { class: "scrub__track" };
const _hoisted_2$c = { class: "scrub__time" };
const _hoisted_3$c = { class: "num" };
const _hoisted_4$b = { class: "num dim" };
const _hoisted_5$a = { class: "author" };
const _hoisted_6$a = { class: "author__avatar" };
const _hoisted_7$a = ["src"];
const _hoisted_8$9 = { key: 1 };
const _hoisted_9$9 = { class: "author__meta" };
const _hoisted_10$8 = { class: "author__name" };
const _hoisted_11$8 = {
  key: 0,
  class: "author__badge"
};
const _hoisted_12$7 = { class: "author__sub" };
const _hoisted_13$7 = {
  key: 0,
  class: "dot-sep"
};
const _hoisted_14$7 = {
  key: 1,
  class: "num"
};
const _hoisted_15$7 = { class: "author__tools" };
const _hoisted_16$7 = { class: "num" };
const _hoisted_17$7 = {
  key: 0,
  class: "title__more"
};
const _hoisted_18$7 = {
  key: 1,
  class: "desc"
};
const _hoisted_19$7 = { class: "tags" };
const _hoisted_20$6 = {
  key: 1,
  class: "tag tag--soft"
};
const _hoisted_21$6 = {
  key: 2,
  class: "tag tag--index num"
};
const _hoisted_22$5 = { class: "actions" };
const _hoisted_23$5 = {
  key: 2,
  class: "notes"
};
const _hoisted_24$5 = { class: "ellipsis" };
const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "BottomInfo",
  emits: ["more", "quality", "note", "save"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const item = currentItem;
    const expanded = ref(false);
    const qualityLabel = computed(() => {
      if (flow.playLoading) return "取流中";
      if (!flow.play) return "画质";
      return flow.play.label.replace("高清 ", "").replace("清晰 ", "").replace("流畅 ", "");
    });
    const channelName = computed(() => {
      var _a, _b;
      const list = flow.channels[flow.platform] || [];
      return ((_a = list.find((row) => {
        var _a2;
        return row.id === ((_a2 = item.value) == null ? void 0 : _a2.channel);
      })) == null ? void 0 : _a.name) || ((_b = item.value) == null ? void 0 : _b.channel) || "";
    });
    function hideAvatar(event) {
      event.target.style.display = "none";
    }
    function toggleMute() {
      patchSettings({ muted: !flow.muted }, true);
      flow.muted = !flow.muted;
      if (flow.muted) {
        const video = document.querySelector("video");
        if (video) video.volume = 1;
      }
    }
    function cycleRate() {
      const list = [1, 1.25, 1.5, 2, 0.75];
      const index = list.indexOf(flow.rate);
      const next = list[(index + 1) % list.length];
      flow.rate = next;
      patchSettings({ playbackRate: next });
    }
    let scrubbing = false;
    let rectLeft = 0;
    let rectWidth = 1;
    function scrubStart(event) {
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      rectLeft = rect.left;
      rectWidth = rect.width;
      scrubbing = true;
      applyScrub(event.clientX);
      const move = (e) => {
        if (scrubbing) applyScrub(e.clientX);
      };
      const up = () => {
        scrubbing = false;
        saveProgress(120);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    }
    function applyScrub(clientX) {
      var _a;
      const ratio = Math.max(0, Math.min(1, (clientX - rectLeft) / rectWidth));
      const total = flow.duration || ((_a = item.value) == null ? void 0 : _a.duration) || 0;
      void seekTo(ratio * total);
    }
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["bottom", { "bottom--hidden": !unref(ui).showChrome }]),
          onPointerdown: _cache[7] || (_cache[7] = withModifiers(() => {
          }, ["stop"]))
        },
        [
          createCommentVNode(" 进度条 "),
          unref(settings).showProgress ? (openBlock(), createElementBlock(
            "div",
            {
              key: 0,
              class: "scrub",
              onPointerdown: withModifiers(scrubStart, ["prevent"])
            },
            [
              createElementVNode("div", _hoisted_1$c, [
                createElementVNode(
                  "div",
                  {
                    class: "scrub__buffer",
                    style: normalizeStyle({ width: "".concat(unref(flow).buffered * 100, "%") })
                  },
                  null,
                  4
                  /* STYLE */
                ),
                createElementVNode(
                  "div",
                  {
                    class: "scrub__fill",
                    style: normalizeStyle({ width: "".concat(unref(progress) * 100, "%") })
                  },
                  [..._cache[8] || (_cache[8] = [
                    createElementVNode(
                      "i",
                      { class: "scrub__head" },
                      null,
                      -1
                      /* CACHED */
                    )
                  ])],
                  4
                  /* STYLE */
                )
              ]),
              createElementVNode("div", _hoisted_2$c, [
                createElementVNode(
                  "span",
                  _hoisted_3$c,
                  toDisplayString(unref(fmtTime)(unref(flow).currentTime)),
                  1
                  /* TEXT */
                ),
                createElementVNode(
                  "span",
                  _hoisted_4$b,
                  toDisplayString(unref(fmtTime)(unref(flow).duration || ((_a = unref(item)) == null ? void 0 : _a.duration) || 0)),
                  1
                  /* TEXT */
                )
              ])
            ],
            32
            /* NEED_HYDRATION */
          )) : createCommentVNode("v-if", true),
          createCommentVNode(" 作者行 "),
          createElementVNode("div", _hoisted_5$a, [
            createElementVNode("div", _hoisted_6$a, [
              ((_b = unref(item)) == null ? void 0 : _b.avatar) ? (openBlock(), createElementBlock("img", {
                key: 0,
                src: unref(item).avatar,
                alt: "",
                onError: hideAvatar
              }, null, 40, _hoisted_7$a)) : (openBlock(), createElementBlock(
                "span",
                _hoisted_8$9,
                toDisplayString((((_c = unref(item)) == null ? void 0 : _c.author) || "?").slice(0, 1)),
                1
                /* TEXT */
              )),
              _cache[9] || (_cache[9] = createElementVNode(
                "i",
                { class: "author__ring" },
                null,
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("div", _hoisted_9$9, [
              createElementVNode("div", _hoisted_10$8, [
                createElementVNode(
                  "strong",
                  null,
                  toDisplayString(((_d = unref(item)) == null ? void 0 : _d.author) || "未知作者"),
                  1
                  /* TEXT */
                ),
                ((_e = unref(item)) == null ? void 0 : _e.platform) === "bilibili" ? (openBlock(), createElementBlock("span", _hoisted_11$8, [
                  createVNode(Icon, {
                    name: "check",
                    size: 9
                  })
                ])) : createCommentVNode("v-if", true)
              ]),
              createElementVNode("div", _hoisted_12$7, [
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(unref(item) ? unref(timeAgo)(unref(item).publishedAt || 0) : ""),
                  1
                  /* TEXT */
                ),
                unref(settings).showStats && unref(item) ? (openBlock(), createElementBlock("span", _hoisted_13$7, "·")) : createCommentVNode("v-if", true),
                unref(settings).showStats && unref(item) ? (openBlock(), createElementBlock(
                  "span",
                  _hoisted_14$7,
                  toDisplayString(unref(fmtCount)(unref(item).stats.view)) + " 播放",
                  1
                  /* TEXT */
                )) : createCommentVNode("v-if", true)
              ])
            ]),
            createElementVNode("div", _hoisted_15$7, [
              createElementVNode(
                "button",
                {
                  class: normalizeClass(["tool", { "is-on": !unref(flow).muted }]),
                  onClick: toggleMute
                },
                [
                  createVNode(Icon, {
                    name: unref(flow).muted ? "volumeOff" : "volumeOn",
                    size: 16
                  }, null, 8, ["name"])
                ],
                2
                /* CLASS */
              ),
              createElementVNode("button", {
                class: "tool",
                onClick: cycleRate
              }, [
                createElementVNode(
                  "span",
                  _hoisted_16$7,
                  toDisplayString(unref(flow).rate) + "×",
                  1
                  /* TEXT */
                )
              ]),
              createElementVNode("button", {
                class: "tool",
                onClick: _cache[0] || (_cache[0] = ($event) => emit("quality"))
              }, [
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(qualityLabel.value),
                  1
                  /* TEXT */
                )
              ])
            ])
          ]),
          createCommentVNode(" 标题 "),
          createElementVNode(
            "h2",
            {
              class: normalizeClass(["title", { "is-open": expanded.value }]),
              onClick: _cache[1] || (_cache[1] = ($event) => expanded.value = !expanded.value)
            },
            [
              createTextVNode(
                toDisplayString(((_f = unref(item)) == null ? void 0 : _f.title) || "还没有视频") + " ",
                1
                /* TEXT */
              ),
              ((_g = unref(item)) == null ? void 0 : _g.desc) ? (openBlock(), createElementBlock(
                "span",
                _hoisted_17$7,
                toDisplayString(expanded.value ? "收起" : "展开"),
                1
                /* TEXT */
              )) : createCommentVNode("v-if", true)
            ],
            2
            /* CLASS */
          ),
          expanded.value && ((_h = unref(item)) == null ? void 0 : _h.desc) ? (openBlock(), createElementBlock(
            "p",
            _hoisted_18$7,
            toDisplayString(unref(item).desc),
            1
            /* TEXT */
          )) : createCommentVNode("v-if", true),
          createCommentVNode(" 标签与操作 "),
          createElementVNode("div", _hoisted_19$7, [
            unref(item) ? (openBlock(), createElementBlock(
              "span",
              {
                key: 0,
                class: "tag tag--plat",
                style: normalizeStyle({ "--c": unref(platformAccent)(unref(item).platform) })
              },
              toDisplayString(unref(platformName)(unref(item).platform)),
              5
              /* TEXT, STYLE */
            )) : createCommentVNode("v-if", true),
            ((_i = unref(item)) == null ? void 0 : _i.channel) ? (openBlock(), createElementBlock(
              "span",
              _hoisted_20$6,
              toDisplayString(channelName.value),
              1
              /* TEXT */
            )) : createCommentVNode("v-if", true),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList((((_j = unref(item)) == null ? void 0 : _j.tags) || []).slice(0, 3), (tag) => {
                return openBlock(), createElementBlock(
                  "span",
                  {
                    key: tag,
                    class: "tag tag--soft"
                  },
                  "#" + toDisplayString(tag),
                  1
                  /* TEXT */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            unref(settings).showIndex && unref(flow).items.length ? (openBlock(), createElementBlock(
              "span",
              _hoisted_21$6,
              toDisplayString(unref(flow).index + 1) + " / " + toDisplayString(unref(flow).items.length) + toDisplayString(unref(flow).next ? "+" : ""),
              1
              /* TEXT */
            )) : createCommentVNode("v-if", true)
          ]),
          createElementVNode("div", _hoisted_22$5, [
            createElementVNode(
              "button",
              {
                class: normalizeClass(["act", { "is-on": unref(flow).danmakuOn }]),
                onClick: _cache[2] || (_cache[2] = //@ts-ignore
                (...args) => unref(toggleDanmaku) && unref(toggleDanmaku)(...args))
              },
              [
                createVNode(Icon, {
                  name: "comment",
                  size: 14
                }),
                createTextVNode(
                  " 弹幕" + toDisplayString(unref(flow).danmakuOn ? "开" : "关"),
                  1
                  /* TEXT */
                )
              ],
              2
              /* CLASS */
            ),
            createElementVNode("button", {
              class: "act",
              onClick: _cache[3] || (_cache[3] = //@ts-ignore
              (...args) => unref(openOverlay) && unref(openOverlay)(...args))
            }, [
              createVNode(Icon, {
                name: "pip",
                size: 14
              }),
              _cache[10] || (_cache[10] = createTextVNode(
                " 悬浮窗 ",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("button", {
              class: "act",
              onClick: _cache[4] || (_cache[4] = ($event) => emit("note"))
            }, [
              createVNode(Icon, {
                name: "todo",
                size: 14
              }),
              _cache[11] || (_cache[11] = createTextVNode(
                " 记笔记 ",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("button", {
              class: "act",
              onClick: _cache[5] || (_cache[5] = ($event) => emit("save"))
            }, [
              createVNode(Icon, {
                name: "download",
                size: 14
              }),
              _cache[12] || (_cache[12] = createTextVNode(
                " 保存 ",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("button", {
              class: "act act--ghost",
              onClick: _cache[6] || (_cache[6] = ($event) => emit("more"))
            }, [
              createVNode(Icon, {
                name: "grid",
                size: 14
              }),
              _cache[13] || (_cache[13] = createTextVNode(
                " 全部 ",
                -1
                /* CACHED */
              ))
            ])
          ]),
          unref(flow).notes.length ? (openBlock(), createElementBlock("div", _hoisted_23$5, [
            createVNode(Icon, {
              name: "info",
              size: 11
            }),
            createElementVNode(
              "span",
              _hoisted_24$5,
              toDisplayString(unref(flow).notes[0]),
              1
              /* TEXT */
            )
          ])) : createCommentVNode("v-if", true)
        ],
        34
        /* CLASS, NEED_HYDRATION */
      );
    };
  }
});
const BottomInfo = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-b3da2d12"]]);
const _hoisted_1$b = { class: "sheet-root" };
const _hoisted_2$b = { class: "sheet__head" };
const _hoisted_3$b = { class: "sheet__title" };
const _hoisted_4$a = {
  key: 0,
  class: "sheet__icon"
};
const _hoisted_5$9 = { class: "sheet__title-text" };
const _hoisted_6$9 = { key: 0 };
const _hoisted_7$9 = { class: "sheet__actions" };
const _hoisted_8$8 = { class: "sheet__body hide-scroll" };
const _hoisted_9$8 = {
  key: 0,
  class: "sheet__foot"
};
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "SheetShell",
  props: {
    title: {},
    subtitle: { default: "" },
    icon: { default: "" },
    full: { type: Boolean, default: false },
    maxHeight: { default: "86vh" }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const offset = ref(0);
    const dragging = ref(false);
    function close() {
      emit("close");
    }
    let startY = 0;
    let active = false;
    function startDrag(event) {
      active = true;
      dragging.value = true;
      startY = event.clientY;
      const move = (e) => {
        if (!active) return;
        offset.value = Math.max(0, e.clientY - startY);
      };
      const up = () => {
        active = false;
        dragging.value = false;
        if (offset.value > 96) {
          close();
          offset.value = 0;
        } else {
          offset.value = 0;
        }
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Teleport, { to: "body" }, [
        createElementVNode("div", _hoisted_1$b, [
          createElementVNode("div", {
            class: "sheet__scrim",
            onClick: close
          }),
          createElementVNode(
            "section",
            {
              class: normalizeClass(["sheet glass", { "sheet--full": __props.full, "sheet--dragging": dragging.value }]),
              style: normalizeStyle({ transform: "translateY(".concat(offset.value, "px)"), maxHeight: __props.maxHeight }),
              role: "dialog",
              "aria-modal": "true"
            },
            [
              createElementVNode(
                "div",
                {
                  class: "sheet__grab",
                  onPointerdown: withModifiers(startDrag, ["prevent"])
                },
                [..._cache[0] || (_cache[0] = [
                  createElementVNode(
                    "i",
                    null,
                    null,
                    -1
                    /* CACHED */
                  )
                ])],
                32
                /* NEED_HYDRATION */
              ),
              createElementVNode("header", _hoisted_2$b, [
                createElementVNode("div", _hoisted_3$b, [
                  __props.icon ? (openBlock(), createElementBlock("span", _hoisted_4$a, [
                    createVNode(Icon, {
                      name: __props.icon,
                      size: 16
                    }, null, 8, ["name"])
                  ])) : createCommentVNode("v-if", true),
                  createElementVNode("div", _hoisted_5$9, [
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(__props.title),
                      1
                      /* TEXT */
                    ),
                    __props.subtitle ? (openBlock(), createElementBlock(
                      "span",
                      _hoisted_6$9,
                      toDisplayString(__props.subtitle),
                      1
                      /* TEXT */
                    )) : createCommentVNode("v-if", true)
                  ])
                ]),
                createElementVNode("div", _hoisted_7$9, [
                  renderSlot(_ctx.$slots, "actions", {}, void 0, true),
                  createElementVNode("button", {
                    class: "icon-btn",
                    onClick: close
                  }, [
                    createVNode(Icon, {
                      name: "close",
                      size: 18
                    })
                  ])
                ])
              ]),
              createElementVNode("div", _hoisted_8$8, [
                renderSlot(_ctx.$slots, "default", {}, void 0, true)
              ]),
              _ctx.$slots.footer ? (openBlock(), createElementBlock("footer", _hoisted_9$8, [
                renderSlot(_ctx.$slots, "footer", {}, void 0, true)
              ])) : createCommentVNode("v-if", true)
            ],
            6
            /* CLASS, STYLE */
          )
        ])
      ]);
    };
  }
});
const SheetShell = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-41bca5b5"]]);
const _hoisted_1$a = {
  key: 0,
  class: "note"
};
const _hoisted_2$a = {
  key: 1,
  class: "skeleton"
};
const _hoisted_3$a = {
  key: 2,
  class: "empty"
};
const _hoisted_4$9 = { class: "empty__icon" };
const _hoisted_5$8 = { class: "empty__text" };
const _hoisted_6$8 = {
  key: 3,
  class: "list"
};
const _hoisted_7$8 = { class: "cmt__avatar" };
const _hoisted_8$7 = ["src"];
const _hoisted_9$7 = { key: 1 };
const _hoisted_10$7 = { class: "cmt__body" };
const _hoisted_11$7 = { class: "cmt__head" };
const _hoisted_12$6 = {
  key: 0,
  class: "up"
};
const _hoisted_13$6 = { class: "cmt__time" };
const _hoisted_14$6 = { class: "cmt__text" };
const _hoisted_15$6 = { class: "cmt__foot" };
const _hoisted_16$6 = {
  key: 0,
  class: "cmt__loc"
};
const _hoisted_17$6 = {
  key: 1,
  class: "cmt__reply"
};
const _hoisted_18$6 = { class: "cmt__like" };
const _hoisted_19$6 = ["disabled"];
const _hoisted_20$5 = {
  key: 0,
  class: "login-hint"
};
const _hoisted_21$5 = { class: "login-hint__text" };
const _hoisted_22$4 = {
  key: 1,
  class: "composer"
};
const _hoisted_23$4 = ["disabled"];
const _hoisted_24$4 = { key: 1 };
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "CommentSheet",
  setup(__props) {
    function toggleSort() {
      commentsState.sort = commentsState.sort === "hot" ? "new" : "hot";
      void loadComments(true);
    }
    function loadMore2() {
      void loadComments(false);
    }
    function send() {
      void sendComment();
    }
    function hideImg(event) {
      event.target.style.display = "none";
    }
    onMounted(() => {
      if (!commentsState.items.length) void loadComments(true);
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "评论",
        subtitle: unref(commentsState).total ? "".concat(unref(commentsState).total, " 条 · ").concat(unref(flow).guest ? "游客可读" : "已登录") : "还没有人说话",
        icon: "comment",
        "max-height": "92vh",
        full: "",
        onClose: _cache[2] || (_cache[2] = ($event) => unref(ui).sheet = "")
      }, {
        actions: withCtx(() => [
          createElementVNode("button", {
            class: "pill sort",
            onClick: toggleSort
          }, [
            createVNode(Icon, {
              name: unref(commentsState).sort === "hot" ? "flame" : "clock",
              size: 12
            }, null, 8, ["name"]),
            createTextVNode(
              " " + toDisplayString(unref(commentsState).sort === "hot" ? "热门" : "最新"),
              1
              /* TEXT */
            )
          ])
        ]),
        footer: withCtx(() => {
          var _a;
          return [
            !unref(authed) ? (openBlock(), createElementBlock("div", _hoisted_20$5, [
              createElementVNode("div", _hoisted_21$5, [
                _cache[5] || (_cache[5] = createElementVNode(
                  "strong",
                  null,
                  "登录后参与评论",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(((_a = unref(flow).statuses[unref(flow).platform]) == null ? void 0 : _a.loggedIn) ? "" : "扫码或粘贴 Cookie，10 秒完成"),
                  1
                  /* TEXT */
                )
              ]),
              createElementVNode("button", {
                class: "btn-primary",
                onClick: _cache[0] || (_cache[0] = ($event) => unref(ui).sheet = "login")
              }, "去登录")
            ])) : (openBlock(), createElementBlock("div", _hoisted_22$4, [
              withDirectives(createElementVNode(
                "input",
                {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(commentsState).draft = $event),
                  class: "composer__input",
                  placeholder: "说点什么…",
                  maxlength: "900",
                  onKeydown: withKeys(send, ["enter"])
                },
                null,
                544
                /* NEED_HYDRATION, NEED_PATCH */
              ), [
                [vModelText, unref(commentsState).draft]
              ]),
              createElementVNode("button", {
                class: "btn-primary composer__send",
                disabled: !unref(commentsState).draft.trim() || unref(commentsState).sending,
                onClick: send
              }, [
                unref(commentsState).sending ? (openBlock(), createBlock(Icon, {
                  key: 0,
                  name: "loader",
                  size: 14,
                  class: "spin"
                })) : (openBlock(), createElementBlock("span", _hoisted_24$4, "发送"))
              ], 8, _hoisted_23$4)
            ]))
          ];
        }),
        default: withCtx(() => [
          unref(commentsState).notes.length ? (openBlock(), createElementBlock("div", _hoisted_1$a, [
            createVNode(Icon, {
              name: "info",
              size: 12
            }),
            createElementVNode(
              "span",
              null,
              toDisplayString(unref(commentsState).notes[0]),
              1
              /* TEXT */
            )
          ])) : createCommentVNode("v-if", true),
          unref(commentsState).loading && !unref(commentsState).items.length ? (openBlock(), createElementBlock("div", _hoisted_2$a, [
            (openBlock(), createElementBlock(
              Fragment,
              null,
              renderList(5, (i) => {
                return createElementVNode("div", {
                  key: i,
                  class: "sk-row"
                }, [..._cache[3] || (_cache[3] = [
                  createElementVNode(
                    "div",
                    { class: "skel sk-avatar" },
                    null,
                    -1
                    /* CACHED */
                  ),
                  createElementVNode(
                    "div",
                    { class: "grow" },
                    [
                      createElementVNode("div", {
                        class: "skel sk-line",
                        style: { "width": "32%" }
                      }),
                      createElementVNode("div", {
                        class: "skel sk-line",
                        style: { "width": "88%" }
                      }),
                      createElementVNode("div", {
                        class: "skel sk-line",
                        style: { "width": "62%" }
                      })
                    ],
                    -1
                    /* CACHED */
                  )
                ])]);
              }),
              64
              /* STABLE_FRAGMENT */
            ))
          ])) : !unref(commentsState).items.length ? (openBlock(), createElementBlock("div", _hoisted_3$a, [
            createElementVNode("div", _hoisted_4$9, [
              createVNode(Icon, {
                name: "comment",
                size: 22
              })
            ]),
            _cache[4] || (_cache[4] = createElementVNode(
              "p",
              { class: "empty__title" },
              "还没有评论",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "p",
              _hoisted_5$8,
              toDisplayString(unref(commentsState).notes[0] || "来做第一个评论的人。"),
              1
              /* TEXT */
            )
          ])) : (openBlock(), createElementBlock("ul", _hoisted_6$8, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(commentsState).items, (comment) => {
                return openBlock(), createElementBlock("li", {
                  key: comment.id,
                  class: "cmt"
                }, [
                  createElementVNode("div", _hoisted_7$8, [
                    comment.avatar ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      src: comment.avatar,
                      alt: "",
                      onError: hideImg
                    }, null, 40, _hoisted_8$7)) : (openBlock(), createElementBlock(
                      "span",
                      _hoisted_9$7,
                      toDisplayString(comment.user.slice(0, 1)),
                      1
                      /* TEXT */
                    ))
                  ]),
                  createElementVNode("div", _hoisted_10$7, [
                    createElementVNode("div", _hoisted_11$7, [
                      createElementVNode(
                        "strong",
                        null,
                        toDisplayString(comment.user),
                        1
                        /* TEXT */
                      ),
                      comment.isUp ? (openBlock(), createElementBlock("span", _hoisted_12$6, "UP")) : createCommentVNode("v-if", true),
                      createElementVNode(
                        "span",
                        _hoisted_13$6,
                        toDisplayString(unref(timeAgo)(comment.time)),
                        1
                        /* TEXT */
                      )
                    ]),
                    createElementVNode(
                      "p",
                      _hoisted_14$6,
                      toDisplayString(comment.content),
                      1
                      /* TEXT */
                    ),
                    createElementVNode("div", _hoisted_15$6, [
                      comment.location ? (openBlock(), createElementBlock(
                        "span",
                        _hoisted_16$6,
                        toDisplayString(comment.location),
                        1
                        /* TEXT */
                      )) : createCommentVNode("v-if", true),
                      comment.replies ? (openBlock(), createElementBlock(
                        "span",
                        _hoisted_17$6,
                        toDisplayString(comment.replies) + " 条回复",
                        1
                        /* TEXT */
                      )) : createCommentVNode("v-if", true),
                      createElementVNode("span", _hoisted_18$6, [
                        createVNode(Icon, {
                          name: "heart",
                          size: 11
                        }),
                        createTextVNode(
                          " " + toDisplayString(unref(fmtCount)(comment.likes)),
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])),
          unref(commentsState).next ? (openBlock(), createElementBlock("button", {
            key: 4,
            class: "more",
            disabled: unref(commentsState).loading,
            onClick: loadMore2
          }, [
            unref(commentsState).loading ? (openBlock(), createBlock(Icon, {
              key: 0,
              name: "loader",
              size: 14,
              class: "spin"
            })) : createCommentVNode("v-if", true),
            createElementVNode(
              "span",
              null,
              toDisplayString(unref(commentsState).loading ? "加载中" : "查看更多评论"),
              1
              /* TEXT */
            )
          ], 8, _hoisted_19$6)) : createCommentVNode("v-if", true)
        ]),
        _: 1
        /* STABLE */
      }, 8, ["subtitle"]);
    };
  }
});
const CommentSheet = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-2f27fec0"]]);
const _hoisted_1$9 = { class: "settings" };
const _hoisted_2$9 = ["onClick"];
const _hoisted_3$9 = { class: "group__icon" };
const _hoisted_4$8 = { class: "group__title" };
const _hoisted_5$7 = {
  key: 0,
  class: "group__body"
};
const _hoisted_6$7 = {
  key: 0,
  class: "row-item"
};
const _hoisted_7$7 = { class: "row-item__text" };
const _hoisted_8$6 = { key: 0 };
const _hoisted_9$6 = ["onClick"];
const _hoisted_10$6 = { class: "row-item row-item--stack" };
const _hoisted_11$6 = { class: "row-item__text" };
const _hoisted_12$5 = { key: 0 };
const _hoisted_13$5 = { class: "segmented seg--wrap" };
const _hoisted_14$5 = ["onClick"];
const _hoisted_15$5 = { class: "row-item row-item--stack" };
const _hoisted_16$5 = { class: "row-item__label" };
const _hoisted_17$5 = { class: "row-item__value num" };
const _hoisted_18$5 = ["min", "max", "step", "value", "onInput"];
const _hoisted_19$5 = { class: "row-item row-item--stack" };
const _hoisted_20$4 = { class: "row-item__text" };
const _hoisted_21$4 = { class: "swatches" };
const _hoisted_22$3 = ["onClick"];
const _hoisted_23$3 = ["onClick"];
const _hoisted_24$3 = { class: "row-item__text" };
const _hoisted_25$2 = { key: 0 };
const _hoisted_26$2 = { class: "row-item row-item--info" };
const _hoisted_27$2 = { class: "group account" };
const _hoisted_28$2 = { class: "group__icon" };
const _hoisted_29$1 = { class: "group__title" };
const _hoisted_30$1 = {
  key: 0,
  class: "group__body"
};
const _hoisted_31$1 = { class: "account__name" };
const _hoisted_32$1 = ["onClick"];
const _hoisted_33$1 = ["onClick"];
const _hoisted_34$1 = {
  key: 0,
  class: "account__editor"
};
const _hoisted_35 = { class: "account__label" };
const _hoisted_36 = { class: "account__actions" };
const _hoisted_37 = ["disabled"];
const _hoisted_38 = { class: "about" };
const _hoisted_39 = { class: "about__brand" };
const _hoisted_40 = { class: "num" };
const _hoisted_41 = { class: "about__actions" };
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "SettingsSheet",
  setup(__props) {
    const version = ref("1.0.0");
    const platforms = [
      { id: "bilibili", name: "哔哩哔哩", color: "#FB7299" },
      { id: "douyin", name: "抖音", color: "#FE2C55" },
      { id: "kuaishou", name: "快手", color: "#FF5000" }
    ];
    const statuses = reactive({});
    const cookieFor = ref("");
    const cookieText = ref("");
    const saving = ref(false);
    const accountSummary = ref("未登录，点开登录以解锁 720P");
    function platformName2(id) {
      var _a;
      return ((_a = platforms.find((p) => p.id === id)) == null ? void 0 : _a.name) || id;
    }
    async function loadAuthStatus() {
      try {
        const result = await rpc(
          "auth.status"
        );
        for (const [id, st] of Object.entries((result == null ? void 0 : result.statuses) || {})) statuses[id] = st;
        const logged = platforms.filter((p) => {
          var _a;
          return (_a = statuses[p.id]) == null ? void 0 : _a.loggedIn;
        }).map((p) => p.name);
        accountSummary.value = logged.length ? "已登录：".concat(logged.join("、")) : "未登录，点开登录以解锁 720P";
      } catch (e) {
        accountSummary.value = "读取登录状态失败";
      }
    }
    function openCookie(id) {
      cookieFor.value = id;
      cookieText.value = "";
    }
    async function pasteCookie() {
      try {
        const clip = await window.aicode.clipboard.read();
        cookieText.value = clip || "";
      } catch (e) {
        pushToast("剪贴板读取失败", "error");
      }
    }
    async function saveCookie() {
      if (!cookieFor.value || !cookieText.value.trim()) {
        pushToast("Cookie 不能为空", "error");
        return;
      }
      saving.value = true;
      try {
        const res = await rpc(
          "auth.cookie.set",
          { platform: cookieFor.value, cookie: cookieText.value }
        );
        if (res == null ? void 0 : res.status) statuses[cookieFor.value] = res.status;
        cookieFor.value = "";
        cookieText.value = "";
        await loadAuthStatus();
        pushToast((res == null ? void 0 : res.message) || "Cookie 已保存", "ok");
      } catch (e) {
        pushToast(e instanceof Error ? e.message : "保存失败", "error");
      } finally {
        saving.value = false;
      }
    }
    async function logout2(id) {
      try {
        await rpc("auth.logout", { platform: id });
        statuses[id] = { loggedIn: false };
        await loadAuthStatus();
        pushToast("已退出 " + platformName2(id), "ok");
      } catch (e) {
        pushToast("退出失败", "error");
      }
    }
    onMounted(() => {
      void loadAuthStatus();
    });
    const groups = [
      {
        id: "look",
        title: "外观",
        desc: "主题、主色、圆角与动效",
        icon: "sun",
        rows: [
          {
            type: "segment",
            key: "theme",
            label: "主题",
            desc: "跟随宿主时，AI 面板会随系统深浅色切换",
            options: [
              { label: "跟随", value: "auto" },
              { label: "深色", value: "dark" },
              { label: "浅色", value: "light" }
            ]
          },
          { type: "color", key: "accent", label: "强调色", desc: "用于 AI 工作台与主按钮" },
          { type: "range", key: "radiusScale", label: "圆角", min: 0.6, max: 1.4, step: 0.05, unit: "×" },
          { type: "range", key: "fontScale", label: "字号", min: 0.85, max: 1.25, step: 0.05, unit: "×" },
          { type: "switch", key: "ambientGlow", label: "封面呼吸光", desc: "用封面生成背景氛围" },
          { type: "switch", key: "coverBlur", label: "背景模糊" },
          { type: "switch", key: "reduceMotion", label: "减少动效", desc: "关闭入场与循环动画" },
          { type: "switch", key: "compact", label: "紧凑排版", desc: "缩小间距，一屏放更多信息" }
        ]
      },
      {
        id: "play",
        title: "播放",
        desc: "画质、静音、续播与预加载",
        icon: "play",
        rows: [
          {
            type: "segment",
            key: "quality",
            label: "画质",
            desc: "游客最高 480P；登录后可取 720P",
            options: [
              { label: "自动", value: "auto" },
              { label: "省流", value: "low" },
              { label: "标准", value: "std" },
              { label: "高清", value: "high" }
            ]
          },
          { type: "switch", key: "autoplay", label: "自动播放", desc: "进入后静音起播" },
          { type: "switch", key: "muted", label: "默认静音" },
          { type: "switch", key: "loop", label: "单个循环" },
          { type: "switch", key: "autoNext", label: "播完自动下一个" },
          { type: "switch", key: "preloadNext", label: "预加载下一个", desc: "提前取流，滑动更跟手" },
          { type: "switch", key: "dataSaver", label: "省流模式", desc: "关闭预加载，降低码率" },
          {
            type: "segment",
            key: "resumeMode",
            label: "续播",
            desc: "退出时保存进度，再进来自动接着播",
            options: [
              { label: "总是", value: "always" },
              { label: "询问", value: "ask" },
              { label: "关闭", value: "off" }
            ]
          },
          {
            type: "segment",
            key: "playbackRate",
            label: "默认倍速",
            options: [
              { label: "0.75×", value: 0.75 },
              { label: "1×", value: 1 },
              { label: "1.25×", value: 1.25 },
              { label: "1.5×", value: 1.5 },
              { label: "2×", value: 2 }
            ]
          }
        ]
      },
      {
        id: "gesture",
        title: "手势",
        desc: "滑动、双击、长按的开关与灵敏度",
        icon: "fingerprint",
        rows: [
          { type: "switch", key: "gestureSwipe", label: "上下滑动切换" },
          { type: "switch", key: "gestureDoubleTapLike", label: "双击点赞" },
          { type: "switch", key: "gestureLongPressSpeed", label: "长按 2× 快进", desc: "松开恢复原速" },
          { type: "switch", key: "gestureSideSeek", label: "两侧点击快进/快退" },
          { type: "range", key: "seekStep", label: "快进步长", min: 3, max: 30, step: 1, unit: " 秒" },
          { type: "range", key: "swipeThreshold", label: "滑动触发距离", min: 30, max: 120, step: 2, unit: " px" }
        ]
      },
      {
        id: "ui",
        title: "界面",
        desc: "控件、进度条、弹幕与标题",
        icon: "layers",
        rows: [
          { type: "switch", key: "showProgress", label: "显示进度条" },
          { type: "switch", key: "showStats", label: "显示播放量" },
          { type: "switch", key: "showIndex", label: "显示序号" },
          { type: "switch", key: "showClock", label: "显示时间" },
          { type: "switch", key: "autoHideChrome", label: "自动隐藏控件", desc: "播放时 4 秒后淡出" },
          { type: "range", key: "chromeDelay", label: "隐藏延迟", min: 2, max: 15, step: 1, unit: " 秒" },
          { type: "range", key: "captionLines", label: "标题行数", min: 1, max: 6, step: 1, unit: " 行" },
          { type: "range", key: "captionSize", label: "弹幕字号", min: 12, max: 20, step: 1, unit: " px" },
          {
            type: "segment",
            key: "railStyle",
            label: "侧栏样式",
            options: [
              { label: "胶囊", value: "pill" },
              { label: "幽灵", value: "ghost" }
            ]
          }
        ]
      },
      {
        id: "ai",
        title: "AI 工作台",
        desc: "显示多少、多快、在哪一侧",
        icon: "sparkles",
        rows: [
          { type: "switch", key: "aiHud", label: "显示 AI 工作台", desc: "关闭后顶部只剩状态点" },
          {
            type: "segment",
            key: "aiPosition",
            label: "位置",
            options: [
              { label: "顶部", value: "top" },
              { label: "底部", value: "bottom" }
            ]
          },
          { type: "range", key: "aiPanelHeight", label: "面板高度", min: 0.18, max: 0.72, step: 0.02, unit: " 屏" },
          { type: "range", key: "aiPanelOpacity", label: "不透明度", min: 0.3, max: 1, step: 0.05, unit: "" },
          { type: "switch", key: "aiPanelBlur", label: "毛玻璃背景" },
          { type: "switch", key: "aiShowTodo", label: "显示任务清单" },
          { type: "switch", key: "aiShowApprovals", label: "显示工具审批" },
          { type: "switch", key: "aiShowReasoning", label: "显示思考过程" },
          {
            type: "segment",
            key: "aiStreamSpeed",
            label: "流式速度",
            desc: "正文逐字呈现的节奏",
            options: [
              { label: "慢", value: "slow" },
              { label: "正常", value: "normal" },
              { label: "快", value: "fast" },
              { label: "直出", value: "instant" }
            ]
          },
          { type: "range", key: "aiPollMs", label: "刷新间隔", min: 1200, max: 8e3, step: 200, unit: " ms" },
          { type: "switch", key: "aiAutoFocus", label: "自动聚焦运行中的会话" },
          { type: "switch", key: "aiNotifyDone", label: "完成时提示" }
        ]
      },
      {
        id: "data",
        title: "数据",
        desc: "评论、记录与诊断",
        icon: "chart",
        rows: [
          {
            type: "segment",
            key: "commentSort",
            label: "评论排序",
            options: [
              { label: "热门", value: "hot" },
              { label: "最新", value: "new" }
            ]
          },
          {
            type: "segment",
            key: "commentPageSize",
            label: "每页评论",
            options: [
              { label: "10", value: 10 },
              { label: "20", value: 20 },
              { label: "30", value: 30 }
            ]
          },
          { type: "range", key: "historyLimit", label: "记录上限", min: 50, max: 500, step: 10, unit: " 条" },
          { type: "switch", key: "diagEnabled", label: "记录网络诊断" },
          { type: "action", label: "查看网络诊断", desc: "每次请求的状态码与耗时", action: "diag" },
          { type: "action", label: "导出观看记录", desc: "复制为 Markdown 到剪贴板", action: "export" },
          { type: "action", label: "清空观看记录", desc: "不会删除 Cookie", action: "clear", danger: true }
        ]
      }
    ];
    const open = reactive({
      account: true,
      look: true,
      play: true,
      gesture: false,
      ui: false,
      ai: true,
      data: false
    });
    const accents = [
      { id: "flow", css: "linear-gradient(135deg,#6E7BFF,#A78BFA)" },
      { id: "bili", css: "linear-gradient(135deg,#FB7299,#FF9EBB)" },
      { id: "dy", css: "linear-gradient(135deg,#25F4EE,#8B7CFF)" },
      { id: "ks", css: "linear-gradient(135deg,#FF6A2B,#FFB03A)" }
    ];
    function toggle(id) {
      open[id] = !open[id];
    }
    function set(key, value) {
      patchSettings({ [key]: value }, true);
    }
    function toggleSwitch(key) {
      set(key, !settings[key]);
    }
    function onRange(key, event) {
      const value = Number(event.target.value);
      patchSettings({ [key]: value });
    }
    function formatValue(row) {
      const value = Number(settings[row.key]);
      if (row.key === "aiPanelHeight") return "".concat(Math.round(value * 100), "%");
      if (row.key === "aiPanelOpacity") return "".concat(Math.round(value * 100), "%");
      if (row.key === "radiusScale" || row.key === "fontScale") return "".concat(value.toFixed(2), "×");
      return "".concat(value).concat(row.unit || "");
    }
    async function runAction(action) {
      if (action === "diag") ui.sheet = "diag";
      else if (action === "export") {
        const data = await rpc("state.load");
        const lines = data.state.history.map(
          (item, index) => "".concat(index + 1, ". [").concat(item.platform, "] ").concat(item.title, " — ").concat(item.author)
        );
        await window.aicode.clipboard.write("# 流光观看记录\n\n".concat(lines.join("\n") || "（空）"));
        pushToast("已复制到剪贴板", "ok");
      } else if (action === "clear") {
        await rpc("state.history.clear");
        pushToast("观看记录已清空", "ok");
      }
    }
    async function copyConfig() {
      await window.aicode.clipboard.write(JSON.stringify(settings, null, 2));
      pushToast("配置已复制", "ok");
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "设置",
        subtitle: "所有改动即时生效，自动保存",
        icon: "settings",
        "max-height": "90vh",
        full: "",
        onClose: _cache[5] || (_cache[5] = ($event) => unref(ui).sheet = "")
      }, {
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1$9, [
            (openBlock(), createElementBlock(
              Fragment,
              null,
              renderList(groups, (group) => {
                return createElementVNode("section", {
                  key: group.id,
                  class: "group"
                }, [
                  createElementVNode("button", {
                    class: "group__head",
                    onClick: ($event) => toggle(group.id)
                  }, [
                    createElementVNode("span", _hoisted_3$9, [
                      createVNode(Icon, {
                        name: group.icon,
                        size: 14
                      }, null, 8, ["name"])
                    ]),
                    createElementVNode("span", _hoisted_4$8, [
                      createElementVNode(
                        "strong",
                        null,
                        toDisplayString(group.title),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        null,
                        toDisplayString(group.desc),
                        1
                        /* TEXT */
                      )
                    ]),
                    createVNode(Icon, {
                      name: open[group.id] ? "chevronUp" : "chevronDown",
                      size: 15,
                      class: "dim"
                    }, null, 8, ["name"])
                  ], 8, _hoisted_2$9),
                  open[group.id] ? (openBlock(), createElementBlock("div", _hoisted_5$7, [
                    (openBlock(true), createElementBlock(
                      Fragment,
                      null,
                      renderList(group.rows, (row) => {
                        return openBlock(), createElementBlock(
                          Fragment,
                          {
                            key: row.key
                          },
                          [
                            createCommentVNode(" 开关 "),
                            row.type === "switch" ? (openBlock(), createElementBlock("div", _hoisted_6$7, [
                              createElementVNode("div", _hoisted_7$7, [
                                createElementVNode(
                                  "strong",
                                  null,
                                  toDisplayString(row.label),
                                  1
                                  /* TEXT */
                                ),
                                row.desc ? (openBlock(), createElementBlock(
                                  "span",
                                  _hoisted_8$6,
                                  toDisplayString(row.desc),
                                  1
                                  /* TEXT */
                                )) : createCommentVNode("v-if", true)
                              ]),
                              createElementVNode("button", {
                                class: normalizeClass(["switch", { "is-on": Boolean(unref(settings)[row.key]) }]),
                                onClick: ($event) => toggleSwitch(row.key)
                              }, [..._cache[6] || (_cache[6] = [
                                createElementVNode(
                                  "i",
                                  null,
                                  null,
                                  -1
                                  /* CACHED */
                                )
                              ])], 10, _hoisted_9$6)
                            ])) : row.type === "segment" ? (openBlock(), createElementBlock(
                              Fragment,
                              { key: 1 },
                              [
                                createCommentVNode(" 分段 "),
                                createElementVNode("div", _hoisted_10$6, [
                                  createElementVNode("div", _hoisted_11$6, [
                                    createElementVNode(
                                      "strong",
                                      null,
                                      toDisplayString(row.label),
                                      1
                                      /* TEXT */
                                    ),
                                    row.desc ? (openBlock(), createElementBlock(
                                      "span",
                                      _hoisted_12$5,
                                      toDisplayString(row.desc),
                                      1
                                      /* TEXT */
                                    )) : createCommentVNode("v-if", true)
                                  ]),
                                  createElementVNode("div", _hoisted_13$5, [
                                    (openBlock(true), createElementBlock(
                                      Fragment,
                                      null,
                                      renderList(row.options, (option) => {
                                        return openBlock(), createElementBlock("button", {
                                          key: String(option.value),
                                          class: normalizeClass({ "is-on": unref(settings)[row.key] === option.value }),
                                          onClick: ($event) => set(row.key, option.value)
                                        }, toDisplayString(option.label), 11, _hoisted_14$5);
                                      }),
                                      128
                                      /* KEYED_FRAGMENT */
                                    ))
                                  ])
                                ])
                              ],
                              2112
                              /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                            )) : row.type === "range" ? (openBlock(), createElementBlock(
                              Fragment,
                              { key: 2 },
                              [
                                createCommentVNode(" 滑块 "),
                                createElementVNode("div", _hoisted_15$5, [
                                  createElementVNode("div", _hoisted_16$5, [
                                    createElementVNode(
                                      "strong",
                                      null,
                                      toDisplayString(row.label),
                                      1
                                      /* TEXT */
                                    ),
                                    createElementVNode(
                                      "span",
                                      _hoisted_17$5,
                                      toDisplayString(formatValue(row)),
                                      1
                                      /* TEXT */
                                    )
                                  ]),
                                  createElementVNode("input", {
                                    class: "slider",
                                    type: "range",
                                    min: row.min,
                                    max: row.max,
                                    step: row.step,
                                    value: Number(unref(settings)[row.key]),
                                    onInput: ($event) => onRange(row.key, $event)
                                  }, null, 40, _hoisted_18$5)
                                ])
                              ],
                              2112
                              /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                            )) : row.type === "color" ? (openBlock(), createElementBlock(
                              Fragment,
                              { key: 3 },
                              [
                                createCommentVNode(" 颜色 "),
                                createElementVNode("div", _hoisted_19$5, [
                                  createElementVNode("div", _hoisted_20$4, [
                                    createElementVNode(
                                      "strong",
                                      null,
                                      toDisplayString(row.label),
                                      1
                                      /* TEXT */
                                    ),
                                    createElementVNode(
                                      "span",
                                      null,
                                      toDisplayString(row.desc),
                                      1
                                      /* TEXT */
                                    )
                                  ]),
                                  createElementVNode("div", _hoisted_21$4, [
                                    (openBlock(), createElementBlock(
                                      Fragment,
                                      null,
                                      renderList(accents, (accent) => {
                                        return createElementVNode("button", {
                                          key: accent.id,
                                          class: normalizeClass(["swatch", { "is-on": unref(settings).accent === accent.id }]),
                                          style: normalizeStyle({ background: accent.css }),
                                          onClick: ($event) => set("accent", accent.id)
                                        }, [
                                          unref(settings).accent === accent.id ? (openBlock(), createBlock(Icon, {
                                            key: 0,
                                            name: "check",
                                            size: 13
                                          })) : createCommentVNode("v-if", true)
                                        ], 14, _hoisted_22$3);
                                      }),
                                      64
                                      /* STABLE_FRAGMENT */
                                    ))
                                  ])
                                ])
                              ],
                              2112
                              /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                            )) : row.type === "action" ? (openBlock(), createElementBlock(
                              Fragment,
                              { key: 4 },
                              [
                                createCommentVNode(" 动作 "),
                                createElementVNode("button", {
                                  class: "row-item row-item--action",
                                  onClick: ($event) => runAction(row.action)
                                }, [
                                  createElementVNode("div", _hoisted_24$3, [
                                    createElementVNode(
                                      "strong",
                                      {
                                        class: normalizeClass({ danger: row.danger })
                                      },
                                      toDisplayString(row.label),
                                      3
                                      /* TEXT, CLASS */
                                    ),
                                    row.desc ? (openBlock(), createElementBlock(
                                      "span",
                                      _hoisted_25$2,
                                      toDisplayString(row.desc),
                                      1
                                      /* TEXT */
                                    )) : createCommentVNode("v-if", true)
                                  ]),
                                  createVNode(Icon, {
                                    name: "chevronRight",
                                    size: 15,
                                    class: "dim"
                                  })
                                ], 8, _hoisted_23$3)
                              ],
                              2112
                              /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                            )) : (openBlock(), createElementBlock(
                              Fragment,
                              { key: 5 },
                              [
                                createCommentVNode(" 说明 "),
                                createElementVNode("div", _hoisted_26$2, [
                                  createVNode(Icon, {
                                    name: "info",
                                    size: 13
                                  }),
                                  createElementVNode(
                                    "span",
                                    null,
                                    toDisplayString(row.label),
                                    1
                                    /* TEXT */
                                  )
                                ])
                              ],
                              2112
                              /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                            ))
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        );
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ])) : createCommentVNode("v-if", true)
                ]);
              }),
              64
              /* STABLE_FRAGMENT */
            )),
            createCommentVNode(" 账号：随时可登录 / 粘贴 Cookie "),
            createElementVNode("section", _hoisted_27$2, [
              createElementVNode("button", {
                class: "group__head",
                onClick: _cache[0] || (_cache[0] = ($event) => toggle("account"))
              }, [
                createElementVNode("span", _hoisted_28$2, [
                  createVNode(Icon, {
                    name: "user",
                    size: 14
                  })
                ]),
                createElementVNode("span", _hoisted_29$1, [
                  _cache[7] || (_cache[7] = createElementVNode(
                    "strong",
                    null,
                    "账号",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(accountSummary.value),
                    1
                    /* TEXT */
                  )
                ]),
                createVNode(Icon, {
                  name: open.account ? "chevronUp" : "chevronDown",
                  size: 15,
                  class: "dim"
                }, null, 8, ["name"])
              ]),
              open.account ? (openBlock(), createElementBlock("div", _hoisted_30$1, [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(platforms, (p) => {
                    var _a, _b, _c, _d, _e;
                    return createElementVNode("div", {
                      key: p.id,
                      class: "account__row"
                    }, [
                      createElementVNode(
                        "span",
                        {
                          class: "account__dot",
                          style: normalizeStyle({ background: p.color })
                        },
                        null,
                        4
                        /* STYLE */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_31$1,
                        toDisplayString(p.name),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        {
                          class: normalizeClass(["account__state", { "is-on": (_a = statuses[p.id]) == null ? void 0 : _a.loggedIn }])
                        },
                        toDisplayString(((_b = statuses[p.id]) == null ? void 0 : _b.loggedIn) ? ((_c = statuses[p.id]) == null ? void 0 : _c.name) || "已登录" : "未登录"),
                        3
                        /* TEXT, CLASS */
                      ),
                      createElementVNode("button", {
                        class: "pill",
                        onClick: ($event) => openCookie(p.id)
                      }, toDisplayString(((_d = statuses[p.id]) == null ? void 0 : _d.loggedIn) ? "更新" : "登录"), 9, _hoisted_32$1),
                      ((_e = statuses[p.id]) == null ? void 0 : _e.loggedIn) ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        class: "pill pill--danger",
                        onClick: ($event) => logout2(p.id)
                      }, "退出", 8, _hoisted_33$1)) : createCommentVNode("v-if", true)
                    ]);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                )),
                cookieFor.value ? (openBlock(), createElementBlock("div", _hoisted_34$1, [
                  createElementVNode(
                    "label",
                    _hoisted_35,
                    "粘贴 " + toDisplayString(platformName2(cookieFor.value)) + " 的 Cookie",
                    1
                    /* TEXT */
                  ),
                  withDirectives(createElementVNode(
                    "textarea",
                    {
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => cookieText.value = $event),
                      class: "account__input",
                      rows: "3",
                      placeholder: "整段 Cookie 或 JSON 都可以，会存进宿主 Keystore"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vModelText, cookieText.value]
                  ]),
                  createElementVNode("div", _hoisted_36, [
                    createElementVNode("button", {
                      class: "pill",
                      onClick: pasteCookie
                    }, [
                      createVNode(Icon, {
                        name: "copy",
                        size: 12
                      }),
                      _cache[8] || (_cache[8] = createTextVNode(
                        " 从剪贴板",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    createElementVNode("button", {
                      class: "pill pill--primary",
                      disabled: saving.value,
                      onClick: saveCookie
                    }, toDisplayString(saving.value ? "保存中…" : "保存"), 9, _hoisted_37),
                    createElementVNode("button", {
                      class: "pill",
                      onClick: _cache[2] || (_cache[2] = ($event) => cookieFor.value = "")
                    }, "取消")
                  ])
                ])) : createCommentVNode("v-if", true),
                _cache[9] || (_cache[9] = createElementVNode(
                  "p",
                  { class: "account__hint" },
                  "游客最高 480P；登录后可取 720P。Cookie 只在本地加密保存。",
                  -1
                  /* CACHED */
                ))
              ])) : createCommentVNode("v-if", true)
            ]),
            createElementVNode("div", _hoisted_38, [
              createElementVNode("div", _hoisted_39, [
                createVNode(Icon, {
                  name: "sparkles",
                  size: 14
                }),
                _cache[10] || (_cache[10] = createElementVNode(
                  "strong",
                  null,
                  "流光 ShortFlow",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  _hoisted_40,
                  "v" + toDisplayString(version.value),
                  1
                  /* TEXT */
                )
              ]),
              _cache[14] || (_cache[14] = createElementVNode(
                "p",
                { class: "about__text" },
                " B 站信息流直连；抖音 / 快手支持分享链接解析。所有 Cookie 存放在宿主 Keystore，不写明文。 ",
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_41, [
                createElementVNode("button", {
                  class: "pill",
                  onClick: copyConfig
                }, [
                  createVNode(Icon, {
                    name: "copy",
                    size: 12
                  }),
                  _cache[11] || (_cache[11] = createTextVNode(
                    " 复制配置",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("button", {
                  class: "pill",
                  onClick: _cache[3] || (_cache[3] = ($event) => unref(ui).sheet = "diag")
                }, [
                  createVNode(Icon, {
                    name: "terminal",
                    size: 12
                  }),
                  _cache[12] || (_cache[12] = createTextVNode(
                    " 网络诊断",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("button", {
                  class: "pill",
                  onClick: _cache[4] || (_cache[4] = ($event) => unref(ui).sheet = "history")
                }, [
                  createVNode(Icon, {
                    name: "clock",
                    size: 12
                  }),
                  _cache[13] || (_cache[13] = createTextVNode(
                    " 观看记录",
                    -1
                    /* CACHED */
                  ))
                ])
              ])
            ])
          ])
        ]),
        _: 1
        /* STABLE */
      });
    };
  }
});
const SettingsSheet = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-9e86c703"]]);
const qrcode = function(typeNumber, errorCorrectionLevel) {
  const PAD0 = 236;
  const PAD1 = 17;
  let _typeNumber = typeNumber;
  const _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
  let _modules = null;
  let _moduleCount = 0;
  let _dataCache = null;
  const _dataList = [];
  const _this = {};
  const makeImpl = function(test, maskPattern) {
    _moduleCount = _typeNumber * 4 + 17;
    _modules = function(moduleCount) {
      const modules = new Array(moduleCount);
      for (let row = 0; row < moduleCount; row += 1) {
        modules[row] = new Array(moduleCount);
        for (let col = 0; col < moduleCount; col += 1) {
          modules[row][col] = null;
        }
      }
      return modules;
    }(_moduleCount);
    setupPositionProbePattern(0, 0);
    setupPositionProbePattern(_moduleCount - 7, 0);
    setupPositionProbePattern(0, _moduleCount - 7);
    setupPositionAdjustPattern();
    setupTimingPattern();
    setupTypeInfo(test, maskPattern);
    if (_typeNumber >= 7) {
      setupTypeNumber(test);
    }
    if (_dataCache == null) {
      _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
    }
    mapData(_dataCache, maskPattern);
  };
  const setupPositionProbePattern = function(row, col) {
    for (let r = -1; r <= 7; r += 1) {
      if (row + r <= -1 || _moduleCount <= row + r) continue;
      for (let c = -1; c <= 7; c += 1) {
        if (col + c <= -1 || _moduleCount <= col + c) continue;
        if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
          _modules[row + r][col + c] = true;
        } else {
          _modules[row + r][col + c] = false;
        }
      }
    }
  };
  const getBestMaskPattern = function() {
    let minLostPoint = 0;
    let pattern = 0;
    for (let i = 0; i < 8; i += 1) {
      makeImpl(true, i);
      const lostPoint = QRUtil.getLostPoint(_this);
      if (i == 0 || minLostPoint > lostPoint) {
        minLostPoint = lostPoint;
        pattern = i;
      }
    }
    return pattern;
  };
  const setupTimingPattern = function() {
    for (let r = 8; r < _moduleCount - 8; r += 1) {
      if (_modules[r][6] != null) {
        continue;
      }
      _modules[r][6] = r % 2 == 0;
    }
    for (let c = 8; c < _moduleCount - 8; c += 1) {
      if (_modules[6][c] != null) {
        continue;
      }
      _modules[6][c] = c % 2 == 0;
    }
  };
  const setupPositionAdjustPattern = function() {
    const pos = QRUtil.getPatternPosition(_typeNumber);
    for (let i = 0; i < pos.length; i += 1) {
      for (let j = 0; j < pos.length; j += 1) {
        const row = pos[i];
        const col = pos[j];
        if (_modules[row][col] != null) {
          continue;
        }
        for (let r = -2; r <= 2; r += 1) {
          for (let c = -2; c <= 2; c += 1) {
            if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
              _modules[row + r][col + c] = true;
            } else {
              _modules[row + r][col + c] = false;
            }
          }
        }
      }
    }
  };
  const setupTypeNumber = function(test) {
    const bits = QRUtil.getBCHTypeNumber(_typeNumber);
    for (let i = 0; i < 18; i += 1) {
      const mod = !test && (bits >> i & 1) == 1;
      _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
    }
    for (let i = 0; i < 18; i += 1) {
      const mod = !test && (bits >> i & 1) == 1;
      _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
    }
  };
  const setupTypeInfo = function(test, maskPattern) {
    const data = _errorCorrectionLevel << 3 | maskPattern;
    const bits = QRUtil.getBCHTypeInfo(data);
    for (let i = 0; i < 15; i += 1) {
      const mod = !test && (bits >> i & 1) == 1;
      if (i < 6) {
        _modules[i][8] = mod;
      } else if (i < 8) {
        _modules[i + 1][8] = mod;
      } else {
        _modules[_moduleCount - 15 + i][8] = mod;
      }
    }
    for (let i = 0; i < 15; i += 1) {
      const mod = !test && (bits >> i & 1) == 1;
      if (i < 8) {
        _modules[8][_moduleCount - i - 1] = mod;
      } else if (i < 9) {
        _modules[8][15 - i - 1 + 1] = mod;
      } else {
        _modules[8][15 - i - 1] = mod;
      }
    }
    _modules[_moduleCount - 8][8] = !test;
  };
  const mapData = function(data, maskPattern) {
    let inc = -1;
    let row = _moduleCount - 1;
    let bitIndex = 7;
    let byteIndex = 0;
    const maskFunc = QRUtil.getMaskFunction(maskPattern);
    for (let col = _moduleCount - 1; col > 0; col -= 2) {
      if (col == 6) col -= 1;
      while (true) {
        for (let c = 0; c < 2; c += 1) {
          if (_modules[row][col - c] == null) {
            let dark = false;
            if (byteIndex < data.length) {
              dark = (data[byteIndex] >>> bitIndex & 1) == 1;
            }
            const mask = maskFunc(row, col - c);
            if (mask) {
              dark = !dark;
            }
            _modules[row][col - c] = dark;
            bitIndex -= 1;
            if (bitIndex == -1) {
              byteIndex += 1;
              bitIndex = 7;
            }
          }
        }
        row += inc;
        if (row < 0 || _moduleCount <= row) {
          row -= inc;
          inc = -inc;
          break;
        }
      }
    }
  };
  const createBytes = function(buffer, rsBlocks) {
    let offset = 0;
    let maxDcCount = 0;
    let maxEcCount = 0;
    const dcdata = new Array(rsBlocks.length);
    const ecdata = new Array(rsBlocks.length);
    for (let r = 0; r < rsBlocks.length; r += 1) {
      const dcCount = rsBlocks[r].dataCount;
      const ecCount = rsBlocks[r].totalCount - dcCount;
      maxDcCount = Math.max(maxDcCount, dcCount);
      maxEcCount = Math.max(maxEcCount, ecCount);
      dcdata[r] = new Array(dcCount);
      for (let i = 0; i < dcdata[r].length; i += 1) {
        dcdata[r][i] = 255 & buffer.getBuffer()[i + offset];
      }
      offset += dcCount;
      const rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
      const rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);
      const modPoly = rawPoly.mod(rsPoly);
      ecdata[r] = new Array(rsPoly.getLength() - 1);
      for (let i = 0; i < ecdata[r].length; i += 1) {
        const modIndex = i + modPoly.getLength() - ecdata[r].length;
        ecdata[r][i] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
      }
    }
    let totalCodeCount = 0;
    for (let i = 0; i < rsBlocks.length; i += 1) {
      totalCodeCount += rsBlocks[i].totalCount;
    }
    const data = new Array(totalCodeCount);
    let index = 0;
    for (let i = 0; i < maxDcCount; i += 1) {
      for (let r = 0; r < rsBlocks.length; r += 1) {
        if (i < dcdata[r].length) {
          data[index] = dcdata[r][i];
          index += 1;
        }
      }
    }
    for (let i = 0; i < maxEcCount; i += 1) {
      for (let r = 0; r < rsBlocks.length; r += 1) {
        if (i < ecdata[r].length) {
          data[index] = ecdata[r][i];
          index += 1;
        }
      }
    }
    return data;
  };
  const createData = function(typeNumber2, errorCorrectionLevel2, dataList) {
    const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, errorCorrectionLevel2);
    const buffer = qrBitBuffer();
    for (let i = 0; i < dataList.length; i += 1) {
      const data = dataList[i];
      buffer.put(data.getMode(), 4);
      buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
      data.write(buffer);
    }
    let totalDataCount = 0;
    for (let i = 0; i < rsBlocks.length; i += 1) {
      totalDataCount += rsBlocks[i].dataCount;
    }
    if (buffer.getLengthInBits() > totalDataCount * 8) {
      throw "code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")";
    }
    if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
      buffer.put(0, 4);
    }
    while (buffer.getLengthInBits() % 8 != 0) {
      buffer.putBit(false);
    }
    while (true) {
      if (buffer.getLengthInBits() >= totalDataCount * 8) {
        break;
      }
      buffer.put(PAD0, 8);
      if (buffer.getLengthInBits() >= totalDataCount * 8) {
        break;
      }
      buffer.put(PAD1, 8);
    }
    return createBytes(buffer, rsBlocks);
  };
  _this.addData = function(data, mode) {
    mode = mode || "Byte";
    let newData = null;
    switch (mode) {
      case "Numeric":
        newData = qrNumber(data);
        break;
      case "Alphanumeric":
        newData = qrAlphaNum(data);
        break;
      case "Byte":
        newData = qr8BitByte(data);
        break;
      case "Kanji":
        newData = qrKanji(data);
        break;
      default:
        throw "mode:" + mode;
    }
    _dataList.push(newData);
    _dataCache = null;
  };
  _this.isDark = function(row, col) {
    if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
      throw row + "," + col;
    }
    return _modules[row][col];
  };
  _this.getModuleCount = function() {
    return _moduleCount;
  };
  _this.make = function() {
    if (_typeNumber < 1) {
      let typeNumber2 = 1;
      for (; typeNumber2 < 40; typeNumber2++) {
        const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, _errorCorrectionLevel);
        const buffer = qrBitBuffer();
        for (let i = 0; i < _dataList.length; i++) {
          const data = _dataList[i];
          buffer.put(data.getMode(), 4);
          buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
          data.write(buffer);
        }
        let totalDataCount = 0;
        for (let i = 0; i < rsBlocks.length; i++) {
          totalDataCount += rsBlocks[i].dataCount;
        }
        if (buffer.getLengthInBits() <= totalDataCount * 8) {
          break;
        }
      }
      _typeNumber = typeNumber2;
    }
    makeImpl(false, getBestMaskPattern());
  };
  _this.createTableTag = function(cellSize, margin) {
    cellSize = cellSize || 2;
    margin = typeof margin == "undefined" ? cellSize * 4 : margin;
    let qrHtml = "";
    qrHtml += '<table style="';
    qrHtml += " border-width: 0px; border-style: none;";
    qrHtml += " border-collapse: collapse;";
    qrHtml += " padding: 0px; margin: " + margin + "px;";
    qrHtml += '">';
    qrHtml += "<tbody>";
    for (let r = 0; r < _this.getModuleCount(); r += 1) {
      qrHtml += "<tr>";
      for (let c = 0; c < _this.getModuleCount(); c += 1) {
        qrHtml += '<td style="';
        qrHtml += " border-width: 0px; border-style: none;";
        qrHtml += " border-collapse: collapse;";
        qrHtml += " padding: 0px; margin: 0px;";
        qrHtml += " width: " + cellSize + "px;";
        qrHtml += " height: " + cellSize + "px;";
        qrHtml += " background-color: ";
        qrHtml += _this.isDark(r, c) ? "#000000" : "#ffffff";
        qrHtml += ";";
        qrHtml += '"/>';
      }
      qrHtml += "</tr>";
    }
    qrHtml += "</tbody>";
    qrHtml += "</table>";
    return qrHtml;
  };
  _this.createSvgTag = function(cellSize, margin, alt, title) {
    let opts = {};
    if (typeof arguments[0] == "object") {
      opts = arguments[0];
      cellSize = opts.cellSize;
      margin = opts.margin;
      alt = opts.alt;
      title = opts.title;
    }
    cellSize = cellSize || 2;
    margin = typeof margin == "undefined" ? cellSize * 4 : margin;
    alt = typeof alt === "string" ? { text: alt } : alt || {};
    alt.text = alt.text || null;
    alt.id = alt.text ? alt.id || "qrcode-description" : null;
    title = typeof title === "string" ? { text: title } : title || {};
    title.text = title.text || null;
    title.id = title.text ? title.id || "qrcode-title" : null;
    const size = _this.getModuleCount() * cellSize + margin * 2;
    let c, mc, r, mr, qrSvg = "", rect;
    rect = "l" + cellSize + ",0 0," + cellSize + " -" + cellSize + ",0 0,-" + cellSize + "z ";
    qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
    qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : "";
    qrSvg += ' viewBox="0 0 ' + size + " " + size + '" ';
    qrSvg += ' preserveAspectRatio="xMinYMin meet"';
    qrSvg += title.text || alt.text ? ' role="img" aria-labelledby="' + escapeXml([title.id, alt.id].join(" ").trim()) + '"' : "";
    qrSvg += ">";
    qrSvg += title.text ? '<title id="' + escapeXml(title.id) + '">' + escapeXml(title.text) + "</title>" : "";
    qrSvg += alt.text ? '<description id="' + escapeXml(alt.id) + '">' + escapeXml(alt.text) + "</description>" : "";
    qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
    qrSvg += '<path d="';
    for (r = 0; r < _this.getModuleCount(); r += 1) {
      mr = r * cellSize + margin;
      for (c = 0; c < _this.getModuleCount(); c += 1) {
        if (_this.isDark(r, c)) {
          mc = c * cellSize + margin;
          qrSvg += "M" + mc + "," + mr + rect;
        }
      }
    }
    qrSvg += '" stroke="transparent" fill="black"/>';
    qrSvg += "</svg>";
    return qrSvg;
  };
  _this.createDataURL = function(cellSize, margin) {
    cellSize = cellSize || 2;
    margin = typeof margin == "undefined" ? cellSize * 4 : margin;
    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;
    return createDataURL(size, size, function(x, y) {
      if (min <= x && x < max && min <= y && y < max) {
        const c = Math.floor((x - min) / cellSize);
        const r = Math.floor((y - min) / cellSize);
        return _this.isDark(r, c) ? 0 : 1;
      } else {
        return 1;
      }
    });
  };
  _this.createImgTag = function(cellSize, margin, alt) {
    cellSize = cellSize || 2;
    margin = typeof margin == "undefined" ? cellSize * 4 : margin;
    const size = _this.getModuleCount() * cellSize + margin * 2;
    let img = "";
    img += "<img";
    img += ' src="';
    img += _this.createDataURL(cellSize, margin);
    img += '"';
    img += ' width="';
    img += size;
    img += '"';
    img += ' height="';
    img += size;
    img += '"';
    if (alt) {
      img += ' alt="';
      img += escapeXml(alt);
      img += '"';
    }
    img += "/>";
    return img;
  };
  const escapeXml = function(s) {
    let escaped = "";
    for (let i = 0; i < s.length; i += 1) {
      const c = s.charAt(i);
      switch (c) {
        case "<":
          escaped += "&lt;";
          break;
        case ">":
          escaped += "&gt;";
          break;
        case "&":
          escaped += "&amp;";
          break;
        case '"':
          escaped += "&quot;";
          break;
        default:
          escaped += c;
          break;
      }
    }
    return escaped;
  };
  const _createHalfASCII = function(margin) {
    const cellSize = 1;
    margin = typeof margin == "undefined" ? cellSize * 2 : margin;
    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;
    let y, x, r1, r2, p;
    const blocks = {
      "██": "█",
      "█ ": "▀",
      " █": "▄",
      "  ": " "
    };
    const blocksLastLineNoMargin = {
      "██": "▀",
      "█ ": "▀",
      " █": " ",
      "  ": " "
    };
    let ascii = "";
    for (y = 0; y < size; y += 2) {
      r1 = Math.floor((y - min) / cellSize);
      r2 = Math.floor((y + 1 - min) / cellSize);
      for (x = 0; x < size; x += 1) {
        p = "█";
        if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
          p = " ";
        }
        if (min <= x && x < max && min <= y + 1 && y + 1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
          p += " ";
        } else {
          p += "█";
        }
        ascii += margin < 1 && y + 1 >= max ? blocksLastLineNoMargin[p] : blocks[p];
      }
      ascii += "\n";
    }
    if (size % 2 && margin > 0) {
      return ascii.substring(0, ascii.length - size - 1) + Array(size + 1).join("▀");
    }
    return ascii.substring(0, ascii.length - 1);
  };
  _this.createASCII = function(cellSize, margin) {
    cellSize = cellSize || 1;
    if (cellSize < 2) {
      return _createHalfASCII(margin);
    }
    cellSize -= 1;
    margin = typeof margin == "undefined" ? cellSize * 2 : margin;
    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;
    let y, x, r, p;
    const white = Array(cellSize + 1).join("██");
    const black = Array(cellSize + 1).join("  ");
    let ascii = "";
    let line = "";
    for (y = 0; y < size; y += 1) {
      r = Math.floor((y - min) / cellSize);
      line = "";
      for (x = 0; x < size; x += 1) {
        p = 1;
        if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
          p = 0;
        }
        line += p ? white : black;
      }
      for (r = 0; r < cellSize; r += 1) {
        ascii += line + "\n";
      }
    }
    return ascii.substring(0, ascii.length - 1);
  };
  _this.renderTo2dContext = function(context, cellSize) {
    cellSize = cellSize || 2;
    const length = _this.getModuleCount();
    for (let row = 0; row < length; row++) {
      for (let col = 0; col < length; col++) {
        context.fillStyle = _this.isDark(row, col) ? "black" : "white";
        context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
      }
    }
  };
  return _this;
};
qrcode.stringToBytes = function(s) {
  const bytes = [];
  for (let i = 0; i < s.length; i += 1) {
    const c = s.charCodeAt(i);
    bytes.push(c & 255);
  }
  return bytes;
};
qrcode.createStringToBytes = function(unicodeData, numChars) {
  const unicodeMap = function() {
    const bin = base64DecodeInputStream(unicodeData);
    const read = function() {
      const b = bin.read();
      if (b == -1) throw "eof";
      return b;
    };
    let count = 0;
    const unicodeMap2 = {};
    while (true) {
      const b0 = bin.read();
      if (b0 == -1) break;
      const b1 = read();
      const b2 = read();
      const b3 = read();
      const k = String.fromCharCode(b0 << 8 | b1);
      const v = b2 << 8 | b3;
      unicodeMap2[k] = v;
      count += 1;
    }
    if (count != numChars) {
      throw count + " != " + numChars;
    }
    return unicodeMap2;
  }();
  const unknownChar = "?".charCodeAt(0);
  return function(s) {
    const bytes = [];
    for (let i = 0; i < s.length; i += 1) {
      const c = s.charCodeAt(i);
      if (c < 128) {
        bytes.push(c);
      } else {
        const b = unicodeMap[s.charAt(i)];
        if (typeof b == "number") {
          if ((b & 255) == b) {
            bytes.push(b);
          } else {
            bytes.push(b >>> 8);
            bytes.push(b & 255);
          }
        } else {
          bytes.push(unknownChar);
        }
      }
    }
    return bytes;
  };
};
const QRMode = {
  MODE_NUMBER: 1 << 0,
  MODE_ALPHA_NUM: 1 << 1,
  MODE_8BIT_BYTE: 1 << 2,
  MODE_KANJI: 1 << 3
};
const QRErrorCorrectionLevel = {
  L: 1,
  M: 0,
  Q: 3,
  H: 2
};
const QRMaskPattern = {
  PATTERN000: 0,
  PATTERN001: 1,
  PATTERN010: 2,
  PATTERN011: 3,
  PATTERN100: 4,
  PATTERN101: 5,
  PATTERN110: 6,
  PATTERN111: 7
};
const QRUtil = function() {
  const PATTERN_POSITION_TABLE = [
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74],
    [6, 30, 54, 78],
    [6, 30, 56, 82],
    [6, 30, 58, 86],
    [6, 34, 62, 90],
    [6, 28, 50, 72, 94],
    [6, 26, 50, 74, 98],
    [6, 30, 54, 78, 102],
    [6, 28, 54, 80, 106],
    [6, 32, 58, 84, 110],
    [6, 30, 58, 86, 114],
    [6, 34, 62, 90, 118],
    [6, 26, 50, 74, 98, 122],
    [6, 30, 54, 78, 102, 126],
    [6, 26, 52, 78, 104, 130],
    [6, 30, 56, 82, 108, 134],
    [6, 34, 60, 86, 112, 138],
    [6, 30, 58, 86, 114, 142],
    [6, 34, 62, 90, 118, 146],
    [6, 30, 54, 78, 102, 126, 150],
    [6, 24, 50, 76, 102, 128, 154],
    [6, 28, 54, 80, 106, 132, 158],
    [6, 32, 58, 84, 110, 136, 162],
    [6, 26, 54, 82, 110, 138, 166],
    [6, 30, 58, 86, 114, 142, 170]
  ];
  const G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
  const G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
  const G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
  const _this = {};
  const getBCHDigit = function(data) {
    let digit = 0;
    while (data != 0) {
      digit += 1;
      data >>>= 1;
    }
    return digit;
  };
  _this.getBCHTypeInfo = function(data) {
    let d = data << 10;
    while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
      d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
    }
    return (data << 10 | d) ^ G15_MASK;
  };
  _this.getBCHTypeNumber = function(data) {
    let d = data << 12;
    while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
      d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
    }
    return data << 12 | d;
  };
  _this.getPatternPosition = function(typeNumber) {
    return PATTERN_POSITION_TABLE[typeNumber - 1];
  };
  _this.getMaskFunction = function(maskPattern) {
    switch (maskPattern) {
      case QRMaskPattern.PATTERN000:
        return function(i, j) {
          return (i + j) % 2 == 0;
        };
      case QRMaskPattern.PATTERN001:
        return function(i, j) {
          return i % 2 == 0;
        };
      case QRMaskPattern.PATTERN010:
        return function(i, j) {
          return j % 3 == 0;
        };
      case QRMaskPattern.PATTERN011:
        return function(i, j) {
          return (i + j) % 3 == 0;
        };
      case QRMaskPattern.PATTERN100:
        return function(i, j) {
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 == 0;
        };
      case QRMaskPattern.PATTERN101:
        return function(i, j) {
          return i * j % 2 + i * j % 3 == 0;
        };
      case QRMaskPattern.PATTERN110:
        return function(i, j) {
          return (i * j % 2 + i * j % 3) % 2 == 0;
        };
      case QRMaskPattern.PATTERN111:
        return function(i, j) {
          return (i * j % 3 + (i + j) % 2) % 2 == 0;
        };
      default:
        throw "bad maskPattern:" + maskPattern;
    }
  };
  _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
    let a = qrPolynomial([1], 0);
    for (let i = 0; i < errorCorrectLength; i += 1) {
      a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0));
    }
    return a;
  };
  _this.getLengthInBits = function(mode, type) {
    if (1 <= type && type < 10) {
      switch (mode) {
        case QRMode.MODE_NUMBER:
          return 10;
        case QRMode.MODE_ALPHA_NUM:
          return 9;
        case QRMode.MODE_8BIT_BYTE:
          return 8;
        case QRMode.MODE_KANJI:
          return 8;
        default:
          throw "mode:" + mode;
      }
    } else if (type < 27) {
      switch (mode) {
        case QRMode.MODE_NUMBER:
          return 12;
        case QRMode.MODE_ALPHA_NUM:
          return 11;
        case QRMode.MODE_8BIT_BYTE:
          return 16;
        case QRMode.MODE_KANJI:
          return 10;
        default:
          throw "mode:" + mode;
      }
    } else if (type < 41) {
      switch (mode) {
        case QRMode.MODE_NUMBER:
          return 14;
        case QRMode.MODE_ALPHA_NUM:
          return 13;
        case QRMode.MODE_8BIT_BYTE:
          return 16;
        case QRMode.MODE_KANJI:
          return 12;
        default:
          throw "mode:" + mode;
      }
    } else {
      throw "type:" + type;
    }
  };
  _this.getLostPoint = function(qrcode2) {
    const moduleCount = qrcode2.getModuleCount();
    let lostPoint = 0;
    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount; col += 1) {
        let sameCount = 0;
        const dark = qrcode2.isDark(row, col);
        for (let r = -1; r <= 1; r += 1) {
          if (row + r < 0 || moduleCount <= row + r) {
            continue;
          }
          for (let c = -1; c <= 1; c += 1) {
            if (col + c < 0 || moduleCount <= col + c) {
              continue;
            }
            if (r == 0 && c == 0) {
              continue;
            }
            if (dark == qrcode2.isDark(row + r, col + c)) {
              sameCount += 1;
            }
          }
        }
        if (sameCount > 5) {
          lostPoint += 3 + sameCount - 5;
        }
      }
    }
    for (let row = 0; row < moduleCount - 1; row += 1) {
      for (let col = 0; col < moduleCount - 1; col += 1) {
        let count = 0;
        if (qrcode2.isDark(row, col)) count += 1;
        if (qrcode2.isDark(row + 1, col)) count += 1;
        if (qrcode2.isDark(row, col + 1)) count += 1;
        if (qrcode2.isDark(row + 1, col + 1)) count += 1;
        if (count == 0 || count == 4) {
          lostPoint += 3;
        }
      }
    }
    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount - 6; col += 1) {
        if (qrcode2.isDark(row, col) && !qrcode2.isDark(row, col + 1) && qrcode2.isDark(row, col + 2) && qrcode2.isDark(row, col + 3) && qrcode2.isDark(row, col + 4) && !qrcode2.isDark(row, col + 5) && qrcode2.isDark(row, col + 6)) {
          lostPoint += 40;
        }
      }
    }
    for (let col = 0; col < moduleCount; col += 1) {
      for (let row = 0; row < moduleCount - 6; row += 1) {
        if (qrcode2.isDark(row, col) && !qrcode2.isDark(row + 1, col) && qrcode2.isDark(row + 2, col) && qrcode2.isDark(row + 3, col) && qrcode2.isDark(row + 4, col) && !qrcode2.isDark(row + 5, col) && qrcode2.isDark(row + 6, col)) {
          lostPoint += 40;
        }
      }
    }
    let darkCount = 0;
    for (let col = 0; col < moduleCount; col += 1) {
      for (let row = 0; row < moduleCount; row += 1) {
        if (qrcode2.isDark(row, col)) {
          darkCount += 1;
        }
      }
    }
    const ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
    lostPoint += ratio * 10;
    return lostPoint;
  };
  return _this;
}();
const QRMath = function() {
  const EXP_TABLE = new Array(256);
  const LOG_TABLE = new Array(256);
  for (let i = 0; i < 8; i += 1) {
    EXP_TABLE[i] = 1 << i;
  }
  for (let i = 8; i < 256; i += 1) {
    EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
  }
  for (let i = 0; i < 255; i += 1) {
    LOG_TABLE[EXP_TABLE[i]] = i;
  }
  const _this = {};
  _this.glog = function(n) {
    if (n < 1) {
      throw "glog(" + n + ")";
    }
    return LOG_TABLE[n];
  };
  _this.gexp = function(n) {
    while (n < 0) {
      n += 255;
    }
    while (n >= 256) {
      n -= 255;
    }
    return EXP_TABLE[n];
  };
  return _this;
}();
const qrPolynomial = function(num, shift) {
  if (typeof num.length == "undefined") {
    throw num.length + "/" + shift;
  }
  const _num = function() {
    let offset = 0;
    while (offset < num.length && num[offset] == 0) {
      offset += 1;
    }
    const _num2 = new Array(num.length - offset + shift);
    for (let i = 0; i < num.length - offset; i += 1) {
      _num2[i] = num[i + offset];
    }
    return _num2;
  }();
  const _this = {};
  _this.getAt = function(index) {
    return _num[index];
  };
  _this.getLength = function() {
    return _num.length;
  };
  _this.multiply = function(e) {
    const num2 = new Array(_this.getLength() + e.getLength() - 1);
    for (let i = 0; i < _this.getLength(); i += 1) {
      for (let j = 0; j < e.getLength(); j += 1) {
        num2[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i)) + QRMath.glog(e.getAt(j)));
      }
    }
    return qrPolynomial(num2, 0);
  };
  _this.mod = function(e) {
    if (_this.getLength() - e.getLength() < 0) {
      return _this;
    }
    const ratio = QRMath.glog(_this.getAt(0)) - QRMath.glog(e.getAt(0));
    const num2 = new Array(_this.getLength());
    for (let i = 0; i < _this.getLength(); i += 1) {
      num2[i] = _this.getAt(i);
    }
    for (let i = 0; i < e.getLength(); i += 1) {
      num2[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i)) + ratio);
    }
    return qrPolynomial(num2, 0).mod(e);
  };
  return _this;
};
const QRRSBlock = function() {
  const RS_BLOCK_TABLE = [
    // L
    // M
    // Q
    // H
    // 1
    [1, 26, 19],
    [1, 26, 16],
    [1, 26, 13],
    [1, 26, 9],
    // 2
    [1, 44, 34],
    [1, 44, 28],
    [1, 44, 22],
    [1, 44, 16],
    // 3
    [1, 70, 55],
    [1, 70, 44],
    [2, 35, 17],
    [2, 35, 13],
    // 4
    [1, 100, 80],
    [2, 50, 32],
    [2, 50, 24],
    [4, 25, 9],
    // 5
    [1, 134, 108],
    [2, 67, 43],
    [2, 33, 15, 2, 34, 16],
    [2, 33, 11, 2, 34, 12],
    // 6
    [2, 86, 68],
    [4, 43, 27],
    [4, 43, 19],
    [4, 43, 15],
    // 7
    [2, 98, 78],
    [4, 49, 31],
    [2, 32, 14, 4, 33, 15],
    [4, 39, 13, 1, 40, 14],
    // 8
    [2, 121, 97],
    [2, 60, 38, 2, 61, 39],
    [4, 40, 18, 2, 41, 19],
    [4, 40, 14, 2, 41, 15],
    // 9
    [2, 146, 116],
    [3, 58, 36, 2, 59, 37],
    [4, 36, 16, 4, 37, 17],
    [4, 36, 12, 4, 37, 13],
    // 10
    [2, 86, 68, 2, 87, 69],
    [4, 69, 43, 1, 70, 44],
    [6, 43, 19, 2, 44, 20],
    [6, 43, 15, 2, 44, 16],
    // 11
    [4, 101, 81],
    [1, 80, 50, 4, 81, 51],
    [4, 50, 22, 4, 51, 23],
    [3, 36, 12, 8, 37, 13],
    // 12
    [2, 116, 92, 2, 117, 93],
    [6, 58, 36, 2, 59, 37],
    [4, 46, 20, 6, 47, 21],
    [7, 42, 14, 4, 43, 15],
    // 13
    [4, 133, 107],
    [8, 59, 37, 1, 60, 38],
    [8, 44, 20, 4, 45, 21],
    [12, 33, 11, 4, 34, 12],
    // 14
    [3, 145, 115, 1, 146, 116],
    [4, 64, 40, 5, 65, 41],
    [11, 36, 16, 5, 37, 17],
    [11, 36, 12, 5, 37, 13],
    // 15
    [5, 109, 87, 1, 110, 88],
    [5, 65, 41, 5, 66, 42],
    [5, 54, 24, 7, 55, 25],
    [11, 36, 12, 7, 37, 13],
    // 16
    [5, 122, 98, 1, 123, 99],
    [7, 73, 45, 3, 74, 46],
    [15, 43, 19, 2, 44, 20],
    [3, 45, 15, 13, 46, 16],
    // 17
    [1, 135, 107, 5, 136, 108],
    [10, 74, 46, 1, 75, 47],
    [1, 50, 22, 15, 51, 23],
    [2, 42, 14, 17, 43, 15],
    // 18
    [5, 150, 120, 1, 151, 121],
    [9, 69, 43, 4, 70, 44],
    [17, 50, 22, 1, 51, 23],
    [2, 42, 14, 19, 43, 15],
    // 19
    [3, 141, 113, 4, 142, 114],
    [3, 70, 44, 11, 71, 45],
    [17, 47, 21, 4, 48, 22],
    [9, 39, 13, 16, 40, 14],
    // 20
    [3, 135, 107, 5, 136, 108],
    [3, 67, 41, 13, 68, 42],
    [15, 54, 24, 5, 55, 25],
    [15, 43, 15, 10, 44, 16],
    // 21
    [4, 144, 116, 4, 145, 117],
    [17, 68, 42],
    [17, 50, 22, 6, 51, 23],
    [19, 46, 16, 6, 47, 17],
    // 22
    [2, 139, 111, 7, 140, 112],
    [17, 74, 46],
    [7, 54, 24, 16, 55, 25],
    [34, 37, 13],
    // 23
    [4, 151, 121, 5, 152, 122],
    [4, 75, 47, 14, 76, 48],
    [11, 54, 24, 14, 55, 25],
    [16, 45, 15, 14, 46, 16],
    // 24
    [6, 147, 117, 4, 148, 118],
    [6, 73, 45, 14, 74, 46],
    [11, 54, 24, 16, 55, 25],
    [30, 46, 16, 2, 47, 17],
    // 25
    [8, 132, 106, 4, 133, 107],
    [8, 75, 47, 13, 76, 48],
    [7, 54, 24, 22, 55, 25],
    [22, 45, 15, 13, 46, 16],
    // 26
    [10, 142, 114, 2, 143, 115],
    [19, 74, 46, 4, 75, 47],
    [28, 50, 22, 6, 51, 23],
    [33, 46, 16, 4, 47, 17],
    // 27
    [8, 152, 122, 4, 153, 123],
    [22, 73, 45, 3, 74, 46],
    [8, 53, 23, 26, 54, 24],
    [12, 45, 15, 28, 46, 16],
    // 28
    [3, 147, 117, 10, 148, 118],
    [3, 73, 45, 23, 74, 46],
    [4, 54, 24, 31, 55, 25],
    [11, 45, 15, 31, 46, 16],
    // 29
    [7, 146, 116, 7, 147, 117],
    [21, 73, 45, 7, 74, 46],
    [1, 53, 23, 37, 54, 24],
    [19, 45, 15, 26, 46, 16],
    // 30
    [5, 145, 115, 10, 146, 116],
    [19, 75, 47, 10, 76, 48],
    [15, 54, 24, 25, 55, 25],
    [23, 45, 15, 25, 46, 16],
    // 31
    [13, 145, 115, 3, 146, 116],
    [2, 74, 46, 29, 75, 47],
    [42, 54, 24, 1, 55, 25],
    [23, 45, 15, 28, 46, 16],
    // 32
    [17, 145, 115],
    [10, 74, 46, 23, 75, 47],
    [10, 54, 24, 35, 55, 25],
    [19, 45, 15, 35, 46, 16],
    // 33
    [17, 145, 115, 1, 146, 116],
    [14, 74, 46, 21, 75, 47],
    [29, 54, 24, 19, 55, 25],
    [11, 45, 15, 46, 46, 16],
    // 34
    [13, 145, 115, 6, 146, 116],
    [14, 74, 46, 23, 75, 47],
    [44, 54, 24, 7, 55, 25],
    [59, 46, 16, 1, 47, 17],
    // 35
    [12, 151, 121, 7, 152, 122],
    [12, 75, 47, 26, 76, 48],
    [39, 54, 24, 14, 55, 25],
    [22, 45, 15, 41, 46, 16],
    // 36
    [6, 151, 121, 14, 152, 122],
    [6, 75, 47, 34, 76, 48],
    [46, 54, 24, 10, 55, 25],
    [2, 45, 15, 64, 46, 16],
    // 37
    [17, 152, 122, 4, 153, 123],
    [29, 74, 46, 14, 75, 47],
    [49, 54, 24, 10, 55, 25],
    [24, 45, 15, 46, 46, 16],
    // 38
    [4, 152, 122, 18, 153, 123],
    [13, 74, 46, 32, 75, 47],
    [48, 54, 24, 14, 55, 25],
    [42, 45, 15, 32, 46, 16],
    // 39
    [20, 147, 117, 4, 148, 118],
    [40, 75, 47, 7, 76, 48],
    [43, 54, 24, 22, 55, 25],
    [10, 45, 15, 67, 46, 16],
    // 40
    [19, 148, 118, 6, 149, 119],
    [18, 75, 47, 31, 76, 48],
    [34, 54, 24, 34, 55, 25],
    [20, 45, 15, 61, 46, 16]
  ];
  const qrRSBlock = function(totalCount, dataCount) {
    const _this2 = {};
    _this2.totalCount = totalCount;
    _this2.dataCount = dataCount;
    return _this2;
  };
  const _this = {};
  const getRsBlockTable = function(typeNumber, errorCorrectionLevel) {
    switch (errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L:
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M:
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q:
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H:
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default:
        return void 0;
    }
  };
  _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {
    const rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);
    if (typeof rsBlock == "undefined") {
      throw "bad rs block @ typeNumber:" + typeNumber + "/errorCorrectionLevel:" + errorCorrectionLevel;
    }
    const length = rsBlock.length / 3;
    const list = [];
    for (let i = 0; i < length; i += 1) {
      const count = rsBlock[i * 3 + 0];
      const totalCount = rsBlock[i * 3 + 1];
      const dataCount = rsBlock[i * 3 + 2];
      for (let j = 0; j < count; j += 1) {
        list.push(qrRSBlock(totalCount, dataCount));
      }
    }
    return list;
  };
  return _this;
}();
const qrBitBuffer = function() {
  const _buffer = [];
  let _length = 0;
  const _this = {};
  _this.getBuffer = function() {
    return _buffer;
  };
  _this.getAt = function(index) {
    const bufIndex = Math.floor(index / 8);
    return (_buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
  };
  _this.put = function(num, length) {
    for (let i = 0; i < length; i += 1) {
      _this.putBit((num >>> length - i - 1 & 1) == 1);
    }
  };
  _this.getLengthInBits = function() {
    return _length;
  };
  _this.putBit = function(bit) {
    const bufIndex = Math.floor(_length / 8);
    if (_buffer.length <= bufIndex) {
      _buffer.push(0);
    }
    if (bit) {
      _buffer[bufIndex] |= 128 >>> _length % 8;
    }
    _length += 1;
  };
  return _this;
};
const qrNumber = function(data) {
  const _mode = QRMode.MODE_NUMBER;
  const _data = data;
  const _this = {};
  _this.getMode = function() {
    return _mode;
  };
  _this.getLength = function(buffer) {
    return _data.length;
  };
  _this.write = function(buffer) {
    const data2 = _data;
    let i = 0;
    while (i + 2 < data2.length) {
      buffer.put(strToNum(data2.substring(i, i + 3)), 10);
      i += 3;
    }
    if (i < data2.length) {
      if (data2.length - i == 1) {
        buffer.put(strToNum(data2.substring(i, i + 1)), 4);
      } else if (data2.length - i == 2) {
        buffer.put(strToNum(data2.substring(i, i + 2)), 7);
      }
    }
  };
  const strToNum = function(s) {
    let num = 0;
    for (let i = 0; i < s.length; i += 1) {
      num = num * 10 + chatToNum(s.charAt(i));
    }
    return num;
  };
  const chatToNum = function(c) {
    if ("0" <= c && c <= "9") {
      return c.charCodeAt(0) - "0".charCodeAt(0);
    }
    throw "illegal char :" + c;
  };
  return _this;
};
const qrAlphaNum = function(data) {
  const _mode = QRMode.MODE_ALPHA_NUM;
  const _data = data;
  const _this = {};
  _this.getMode = function() {
    return _mode;
  };
  _this.getLength = function(buffer) {
    return _data.length;
  };
  _this.write = function(buffer) {
    const s = _data;
    let i = 0;
    while (i + 1 < s.length) {
      buffer.put(
        getCode(s.charAt(i)) * 45 + getCode(s.charAt(i + 1)),
        11
      );
      i += 2;
    }
    if (i < s.length) {
      buffer.put(getCode(s.charAt(i)), 6);
    }
  };
  const getCode = function(c) {
    if ("0" <= c && c <= "9") {
      return c.charCodeAt(0) - "0".charCodeAt(0);
    } else if ("A" <= c && c <= "Z") {
      return c.charCodeAt(0) - "A".charCodeAt(0) + 10;
    } else {
      switch (c) {
        case " ":
          return 36;
        case "$":
          return 37;
        case "%":
          return 38;
        case "*":
          return 39;
        case "+":
          return 40;
        case "-":
          return 41;
        case ".":
          return 42;
        case "/":
          return 43;
        case ":":
          return 44;
        default:
          throw "illegal char :" + c;
      }
    }
  };
  return _this;
};
const qr8BitByte = function(data) {
  const _mode = QRMode.MODE_8BIT_BYTE;
  const _bytes = qrcode.stringToBytes(data);
  const _this = {};
  _this.getMode = function() {
    return _mode;
  };
  _this.getLength = function(buffer) {
    return _bytes.length;
  };
  _this.write = function(buffer) {
    for (let i = 0; i < _bytes.length; i += 1) {
      buffer.put(_bytes[i], 8);
    }
  };
  return _this;
};
const qrKanji = function(data) {
  const _mode = QRMode.MODE_KANJI;
  const stringToBytes = qrcode.stringToBytes;
  !function(c, code) {
    const test = stringToBytes(c);
    if (test.length != 2 || (test[0] << 8 | test[1]) != code) {
      throw "sjis not supported.";
    }
  }("友", 38726);
  const _bytes = stringToBytes(data);
  const _this = {};
  _this.getMode = function() {
    return _mode;
  };
  _this.getLength = function(buffer) {
    return ~~(_bytes.length / 2);
  };
  _this.write = function(buffer) {
    const data2 = _bytes;
    let i = 0;
    while (i + 1 < data2.length) {
      let c = (255 & data2[i]) << 8 | 255 & data2[i + 1];
      if (33088 <= c && c <= 40956) {
        c -= 33088;
      } else if (57408 <= c && c <= 60351) {
        c -= 49472;
      } else {
        throw "illegal char at " + (i + 1) + "/" + c;
      }
      c = (c >>> 8 & 255) * 192 + (c & 255);
      buffer.put(c, 13);
      i += 2;
    }
    if (i < data2.length) {
      throw "illegal char at " + (i + 1);
    }
  };
  return _this;
};
const byteArrayOutputStream = function() {
  const _bytes = [];
  const _this = {};
  _this.writeByte = function(b) {
    _bytes.push(b & 255);
  };
  _this.writeShort = function(i) {
    _this.writeByte(i);
    _this.writeByte(i >>> 8);
  };
  _this.writeBytes = function(b, off, len) {
    off = off || 0;
    len = len || b.length;
    for (let i = 0; i < len; i += 1) {
      _this.writeByte(b[i + off]);
    }
  };
  _this.writeString = function(s) {
    for (let i = 0; i < s.length; i += 1) {
      _this.writeByte(s.charCodeAt(i));
    }
  };
  _this.toByteArray = function() {
    return _bytes;
  };
  _this.toString = function() {
    let s = "";
    s += "[";
    for (let i = 0; i < _bytes.length; i += 1) {
      if (i > 0) {
        s += ",";
      }
      s += _bytes[i];
    }
    s += "]";
    return s;
  };
  return _this;
};
const base64EncodeOutputStream = function() {
  let _buffer = 0;
  let _buflen = 0;
  let _length = 0;
  let _base64 = "";
  const _this = {};
  const writeEncoded = function(b) {
    _base64 += String.fromCharCode(encode(b & 63));
  };
  const encode = function(n) {
    if (n < 0) {
      throw "n:" + n;
    } else if (n < 26) {
      return 65 + n;
    } else if (n < 52) {
      return 97 + (n - 26);
    } else if (n < 62) {
      return 48 + (n - 52);
    } else if (n == 62) {
      return 43;
    } else if (n == 63) {
      return 47;
    } else {
      throw "n:" + n;
    }
  };
  _this.writeByte = function(n) {
    _buffer = _buffer << 8 | n & 255;
    _buflen += 8;
    _length += 1;
    while (_buflen >= 6) {
      writeEncoded(_buffer >>> _buflen - 6);
      _buflen -= 6;
    }
  };
  _this.flush = function() {
    if (_buflen > 0) {
      writeEncoded(_buffer << 6 - _buflen);
      _buffer = 0;
      _buflen = 0;
    }
    if (_length % 3 != 0) {
      const padlen = 3 - _length % 3;
      for (let i = 0; i < padlen; i += 1) {
        _base64 += "=";
      }
    }
  };
  _this.toString = function() {
    return _base64;
  };
  return _this;
};
const base64DecodeInputStream = function(str) {
  const _str = str;
  let _pos = 0;
  let _buffer = 0;
  let _buflen = 0;
  const _this = {};
  _this.read = function() {
    while (_buflen < 8) {
      if (_pos >= _str.length) {
        if (_buflen == 0) {
          return -1;
        }
        throw "unexpected end of file./" + _buflen;
      }
      const c = _str.charAt(_pos);
      _pos += 1;
      if (c == "=") {
        _buflen = 0;
        return -1;
      } else if (c.match(/^\s$/)) {
        continue;
      }
      _buffer = _buffer << 6 | decode(c.charCodeAt(0));
      _buflen += 6;
    }
    const n = _buffer >>> _buflen - 8 & 255;
    _buflen -= 8;
    return n;
  };
  const decode = function(c) {
    if (65 <= c && c <= 90) {
      return c - 65;
    } else if (97 <= c && c <= 122) {
      return c - 97 + 26;
    } else if (48 <= c && c <= 57) {
      return c - 48 + 52;
    } else if (c == 43) {
      return 62;
    } else if (c == 47) {
      return 63;
    } else {
      throw "c:" + c;
    }
  };
  return _this;
};
const gifImage = function(width, height) {
  const _width = width;
  const _height = height;
  const _data = new Array(width * height);
  const _this = {};
  _this.setPixel = function(x, y, pixel) {
    _data[y * _width + x] = pixel;
  };
  _this.write = function(out) {
    out.writeString("GIF87a");
    out.writeShort(_width);
    out.writeShort(_height);
    out.writeByte(128);
    out.writeByte(0);
    out.writeByte(0);
    out.writeByte(0);
    out.writeByte(0);
    out.writeByte(0);
    out.writeByte(255);
    out.writeByte(255);
    out.writeByte(255);
    out.writeString(",");
    out.writeShort(0);
    out.writeShort(0);
    out.writeShort(_width);
    out.writeShort(_height);
    out.writeByte(0);
    const lzwMinCodeSize = 2;
    const raster = getLZWRaster(lzwMinCodeSize);
    out.writeByte(lzwMinCodeSize);
    let offset = 0;
    while (raster.length - offset > 255) {
      out.writeByte(255);
      out.writeBytes(raster, offset, 255);
      offset += 255;
    }
    out.writeByte(raster.length - offset);
    out.writeBytes(raster, offset, raster.length - offset);
    out.writeByte(0);
    out.writeString(";");
  };
  const bitOutputStream = function(out) {
    const _out = out;
    let _bitLength = 0;
    let _bitBuffer = 0;
    const _this2 = {};
    _this2.write = function(data, length) {
      if (data >>> length != 0) {
        throw "length over";
      }
      while (_bitLength + length >= 8) {
        _out.writeByte(255 & (data << _bitLength | _bitBuffer));
        length -= 8 - _bitLength;
        data >>>= 8 - _bitLength;
        _bitBuffer = 0;
        _bitLength = 0;
      }
      _bitBuffer = data << _bitLength | _bitBuffer;
      _bitLength = _bitLength + length;
    };
    _this2.flush = function() {
      if (_bitLength > 0) {
        _out.writeByte(_bitBuffer);
      }
    };
    return _this2;
  };
  const getLZWRaster = function(lzwMinCodeSize) {
    const clearCode = 1 << lzwMinCodeSize;
    const endCode = (1 << lzwMinCodeSize) + 1;
    let bitLength = lzwMinCodeSize + 1;
    const table = lzwTable();
    for (let i = 0; i < clearCode; i += 1) {
      table.add(String.fromCharCode(i));
    }
    table.add(String.fromCharCode(clearCode));
    table.add(String.fromCharCode(endCode));
    const byteOut = byteArrayOutputStream();
    const bitOut = bitOutputStream(byteOut);
    bitOut.write(clearCode, bitLength);
    let dataIndex = 0;
    let s = String.fromCharCode(_data[dataIndex]);
    dataIndex += 1;
    while (dataIndex < _data.length) {
      const c = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;
      if (table.contains(s + c)) {
        s = s + c;
      } else {
        bitOut.write(table.indexOf(s), bitLength);
        if (table.size() < 4095) {
          if (table.size() == 1 << bitLength) {
            bitLength += 1;
          }
          table.add(s + c);
        }
        s = c;
      }
    }
    bitOut.write(table.indexOf(s), bitLength);
    bitOut.write(endCode, bitLength);
    bitOut.flush();
    return byteOut.toByteArray();
  };
  const lzwTable = function() {
    const _map = {};
    let _size = 0;
    const _this2 = {};
    _this2.add = function(key) {
      if (_this2.contains(key)) {
        throw "dup key:" + key;
      }
      _map[key] = _size;
      _size += 1;
    };
    _this2.size = function() {
      return _size;
    };
    _this2.indexOf = function(key) {
      return _map[key];
    };
    _this2.contains = function(key) {
      return typeof _map[key] != "undefined";
    };
    return _this2;
  };
  return _this;
};
const createDataURL = function(width, height, getPixel) {
  const gif = gifImage(width, height);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      gif.setPixel(x, y, getPixel(x, y));
    }
  }
  const b = byteArrayOutputStream();
  gif.write(b);
  const base64 = base64EncodeOutputStream();
  const bytes = b.toByteArray();
  for (let i = 0; i < bytes.length; i += 1) {
    base64.writeByte(bytes[i]);
  }
  base64.flush();
  return "data:image/gif;base64," + base64;
};
qrcode.stringToBytes;
const _hoisted_1$8 = { class: "login" };
const _hoisted_2$8 = { class: "plat-tabs" };
const _hoisted_3$8 = ["onClick"];
const _hoisted_4$7 = { class: "status-card__avatar" };
const _hoisted_5$6 = ["src"];
const _hoisted_6$6 = { key: 1 };
const _hoisted_7$6 = { class: "status-card__text" };
const _hoisted_8$5 = { key: 0 };
const _hoisted_9$5 = { key: 1 };
const _hoisted_10$5 = { key: 2 };
const _hoisted_11$5 = {
  key: 0,
  class: "qr-card"
};
const _hoisted_12$4 = { class: "qr-card__head" };
const _hoisted_13$4 = { class: "row" };
const _hoisted_14$4 = { class: "tag" };
const _hoisted_15$4 = { class: "qr-card__body" };
const _hoisted_16$4 = {
  key: 0,
  class: "qr-box__loading"
};
const _hoisted_17$4 = { class: "spin" };
const _hoisted_18$4 = ["innerHTML"];
const _hoisted_19$4 = {
  key: 3,
  class: "qr-box__mask qr-box__mask--ok"
};
const _hoisted_20$3 = { class: "qr-note" };
const _hoisted_21$3 = { class: "cookie-card" };
const _hoisted_22$2 = { class: "cookie-card__head" };
const _hoisted_23$2 = { class: "row" };
const _hoisted_24$2 = ["placeholder"];
const _hoisted_25$1 = { class: "cookie-actions" };
const _hoisted_26$1 = ["disabled"];
const _hoisted_27$1 = { key: 1 };
const _hoisted_28$1 = { class: "guide" };
const _hoisted_29 = { class: "unlock" };
const _hoisted_30 = { class: "unlock__grid" };
const _hoisted_31 = { class: "unlock__item" };
const _hoisted_32 = { class: "unlock__item" };
const _hoisted_33 = { class: "unlock__item" };
const _hoisted_34 = { class: "unlock__item" };
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "LoginSheet",
  setup(__props) {
    const platforms = [
      { id: "bilibili", name: "B 站", color: "#FB7299" },
      { id: "douyin", name: "抖音", color: "#25F4EE" },
      { id: "kuaishou", name: "快手", color: "#FF6A2B" }
    ];
    const tab = ref(ui.loginPlatform || "bilibili");
    const cookieDraft = ref("");
    const saving = ref(false);
    const qrLoading = ref(false);
    const qrSvg = ref("");
    const qr = ref({
      key: "",
      url: "",
      state: "waiting",
      message: ""
    });
    const tabName = computed(() => {
      var _a;
      return ((_a = platforms.find((item) => item.id === tab.value)) == null ? void 0 : _a.name) || "平台";
    });
    const placeholder = computed(
      () => tab.value === "bilibili" ? "SESSDATA=xxx; bili_jct=xxx; DedeUserID=xxx;" : tab.value === "douyin" ? "ttwid=xxx; odin_tt=xxx; passport_csrf_token=xxx;" : "did=web_xxx; kuaishou.web.cp.api_st=xxx;"
    );
    let pollTimer = null;
    function clearPoll() {
      if (pollTimer) window.clearInterval(pollTimer);
      pollTimer = null;
    }
    function switchTab(next) {
      tab.value = next;
      cookieDraft.value = "";
      clearPoll();
      if (next === "bilibili") void startQr();
    }
    async function startQr() {
      clearPoll();
      qrLoading.value = true;
      qrSvg.value = "";
      qr.value = { key: "", url: "", state: "waiting", message: "" };
      try {
        const result = await rpc("auth.qr.start");
        qr.value = { key: result.key, url: result.url, state: "waiting", message: "等待扫码" };
        qrSvg.value = renderQr(result.url);
        pollTimer = window.setInterval(() => void pollQr(), 2200);
      } catch (error) {
        pushError(error);
      } finally {
        qrLoading.value = false;
      }
    }
    function renderQr(url) {
      try {
        const qrCode = qrcode(0, "M");
        qrCode.addData(url);
        qrCode.make();
        return qrCode.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
      } catch (e) {
        return "";
      }
    }
    async function pollQr() {
      if (!qr.value.key) return;
      try {
        const result = await rpc("auth.qr.poll", { key: qr.value.key });
        qr.value.state = result.state;
        qr.value.message = result.message;
        if (result.state === "confirmed") {
          clearPoll();
          await refreshAuth("bilibili");
          pushToast(result.message || "登录成功", "ok");
          window.setTimeout(() => close(), 700);
        }
        if (result.state === "expired") clearPoll();
      } catch (error) {
        const message = normalizeError(error).message;
        qr.value.message = message;
      }
    }
    async function save() {
      saving.value = true;
      const result = await submitCookie(tab.value, cookieDraft.value);
      saving.value = false;
      if (result.ok) {
        cookieDraft.value = "";
        window.setTimeout(() => close(), 500);
      }
    }
    async function paste() {
      const result = await readCookieFromClipboard(tab.value);
      if (result.ok) window.setTimeout(() => close(), 500);
    }
    async function doLogout() {
      await logout(tab.value);
    }
    async function openBrowser() {
      await rpc("auth.openLoginPage", { platform: tab.value }).catch(() => void 0);
    }
    function close() {
      clearPoll();
      ui.sheet = "";
    }
    watch(tab, (value) => {
      ui.loginPlatform = value;
    });
    if (tab.value === "bilibili") void startQr();
    onBeforeUnmount(clearPoll);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "登录",
        subtitle: "Cookie 加密存放在宿主 Keystore",
        icon: "user",
        "max-height": "90vh",
        onClose: close
      }, {
        default: withCtx(() => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i;
          return [
            createElementVNode("div", _hoisted_1$8, [
              createElementVNode("div", _hoisted_2$8, [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(platforms, (p) => {
                    var _a2;
                    return createElementVNode("button", {
                      key: p.id,
                      class: normalizeClass(["plat-tab", { "is-on": tab.value === p.id }]),
                      style: normalizeStyle({ "--c": p.color }),
                      onClick: ($event) => switchTab(p.id)
                    }, [
                      _cache[1] || (_cache[1] = createElementVNode(
                        "span",
                        { class: "plat-tab__dot" },
                        null,
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        null,
                        toDisplayString(p.name),
                        1
                        /* TEXT */
                      ),
                      ((_a2 = unref(flow).statuses[p.id]) == null ? void 0 : _a2.loggedIn) ? (openBlock(), createBlock(Icon, {
                        key: 0,
                        name: "check",
                        size: 11
                      })) : createCommentVNode("v-if", true)
                    ], 14, _hoisted_3$8);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                ))
              ]),
              createElementVNode(
                "div",
                {
                  class: normalizeClass(["status-card", { "is-on": (_a = unref(flow).statuses[tab.value]) == null ? void 0 : _a.loggedIn }])
                },
                [
                  createElementVNode("div", _hoisted_4$7, [
                    ((_b = unref(flow).statuses[tab.value]) == null ? void 0 : _b.avatar) ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      src: (_c = unref(flow).statuses[tab.value]) == null ? void 0 : _c.avatar,
                      alt: ""
                    }, null, 8, _hoisted_5$6)) : (openBlock(), createElementBlock(
                      "span",
                      _hoisted_6$6,
                      toDisplayString((((_d = unref(flow).statuses[tab.value]) == null ? void 0 : _d.name) || tabName.value).slice(0, 1)),
                      1
                      /* TEXT */
                    ))
                  ]),
                  createElementVNode("div", _hoisted_7$6, [
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(((_e = unref(flow).statuses[tab.value]) == null ? void 0 : _e.loggedIn) ? (_f = unref(flow).statuses[tab.value]) == null ? void 0 : _f.name : "未登录"),
                      1
                      /* TEXT */
                    ),
                    ((_g = unref(flow).statuses[tab.value]) == null ? void 0 : _g.loggedIn) ? (openBlock(), createElementBlock(
                      "span",
                      _hoisted_8$5,
                      " Cookie 字段 " + toDisplayString((_h = unref(flow).statuses[tab.value]) == null ? void 0 : _h.cookieKeys) + " 个 · 高清与互动已解锁 ",
                      1
                      /* TEXT */
                    )) : tab.value === "bilibili" ? (openBlock(), createElementBlock("span", _hoisted_9$5, "扫码 10 秒完成，或手动粘贴 Cookie")) : (openBlock(), createElementBlock("span", _hoisted_10$5, "可跳过登录，用「粘贴链接」播放"))
                  ]),
                  ((_i = unref(flow).statuses[tab.value]) == null ? void 0 : _i.loggedIn) ? (openBlock(), createElementBlock("button", {
                    key: 0,
                    class: "logout",
                    onClick: doLogout
                  }, "退出")) : createCommentVNode("v-if", true)
                ],
                2
                /* CLASS */
              ),
              createCommentVNode(" B 站扫码 "),
              tab.value === "bilibili" ? (openBlock(), createElementBlock("section", _hoisted_11$5, [
                createElementVNode("div", _hoisted_12$4, [
                  createElementVNode("div", _hoisted_13$4, [
                    createVNode(Icon, {
                      name: "qr",
                      size: 14
                    }),
                    _cache[2] || (_cache[2] = createElementVNode(
                      "strong",
                      null,
                      "扫码登录",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "span",
                      _hoisted_14$4,
                      toDisplayString(qr.value.state === "waiting" ? "等待扫码" : qr.value.state === "scanned" ? "已扫码" : qr.value.state === "expired" ? "已过期" : "请稍候"),
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode("button", {
                    class: "pill",
                    onClick: startQr
                  }, [
                    createVNode(Icon, {
                      name: "refresh",
                      size: 12
                    }),
                    _cache[3] || (_cache[3] = createTextVNode(
                      " 刷新",
                      -1
                      /* CACHED */
                    ))
                  ])
                ]),
                createElementVNode("div", _hoisted_15$4, [
                  createElementVNode(
                    "div",
                    {
                      class: normalizeClass(["qr-box", { "is-loading": qrLoading.value }])
                    },
                    [
                      qrLoading.value ? (openBlock(), createElementBlock("div", _hoisted_16$4, [
                        createElementVNode("span", _hoisted_17$4, [
                          createVNode(Icon, {
                            name: "loader",
                            size: 20
                          })
                        ])
                      ])) : qrSvg.value ? (openBlock(), createElementBlock("div", {
                        key: 1,
                        class: "qr-box__svg",
                        innerHTML: qrSvg.value
                      }, null, 8, _hoisted_18$4)) : (openBlock(), createElementBlock("div", {
                        key: 2,
                        class: "qr-box__err",
                        onClick: startQr
                      }, [
                        createVNode(Icon, {
                          name: "alert",
                          size: 20
                        }),
                        _cache[4] || (_cache[4] = createElementVNode(
                          "span",
                          null,
                          "二维码获取失败，点此重试",
                          -1
                          /* CACHED */
                        ))
                      ])),
                      qr.value.state === "scanned" ? (openBlock(), createElementBlock("div", _hoisted_19$4, [
                        createVNode(Icon, {
                          name: "check",
                          size: 26
                        }),
                        _cache[5] || (_cache[5] = createElementVNode(
                          "span",
                          null,
                          "已扫码，请在手机上确认",
                          -1
                          /* CACHED */
                        ))
                      ])) : qr.value.state === "expired" ? (openBlock(), createElementBlock("div", {
                        key: 4,
                        class: "qr-box__mask",
                        onClick: startQr
                      }, [
                        createVNode(Icon, {
                          name: "refresh",
                          size: 22
                        }),
                        _cache[6] || (_cache[6] = createElementVNode(
                          "span",
                          null,
                          "二维码已过期，点击刷新",
                          -1
                          /* CACHED */
                        ))
                      ])) : createCommentVNode("v-if", true)
                    ],
                    2
                    /* CLASS */
                  ),
                  _cache[7] || (_cache[7] = createElementVNode(
                    "ol",
                    { class: "qr-steps" },
                    [
                      createElementVNode("li", null, "用 B 站 App 扫左侧二维码"),
                      createElementVNode("li", null, "手机上点「确认登录」"),
                      createElementVNode("li", null, "回到这里，自动完成")
                    ],
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("p", _hoisted_20$3, [
                  createVNode(Icon, {
                    name: "info",
                    size: 11
                  }),
                  _cache[8] || (_cache[8] = createTextVNode(
                    " 扫码走的是官方 passport 接口，插件只保存 SESSDATA / bili_jct / DedeUserID。 ",
                    -1
                    /* CACHED */
                  ))
                ])
              ])) : createCommentVNode("v-if", true),
              createCommentVNode(" Cookie 粘贴 "),
              createElementVNode("section", _hoisted_21$3, [
                createElementVNode("div", _hoisted_22$2, [
                  createElementVNode("div", _hoisted_23$2, [
                    createVNode(Icon, {
                      name: "cookie",
                      size: 14
                    }),
                    _cache[9] || (_cache[9] = createElementVNode(
                      "strong",
                      null,
                      "手动 Cookie",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("button", {
                    class: "pill",
                    onClick: paste
                  }, [
                    createVNode(Icon, {
                      name: "copy",
                      size: 12
                    }),
                    _cache[10] || (_cache[10] = createTextVNode(
                      " 从剪贴板",
                      -1
                      /* CACHED */
                    ))
                  ])
                ]),
                withDirectives(createElementVNode("textarea", {
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => cookieDraft.value = $event),
                  class: "cookie-input",
                  rows: "3",
                  placeholder: placeholder.value,
                  spellcheck: "false"
                }, null, 8, _hoisted_24$2), [
                  [vModelText, cookieDraft.value]
                ]),
                createElementVNode("div", _hoisted_25$1, [
                  createElementVNode("button", {
                    class: "btn-ghost",
                    onClick: openBrowser
                  }, [
                    createVNode(Icon, {
                      name: "external",
                      size: 13
                    }),
                    _cache[11] || (_cache[11] = createTextVNode(
                      " 去浏览器登录 ",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("button", {
                    class: "btn-primary",
                    disabled: !cookieDraft.value.trim() || saving.value,
                    onClick: save
                  }, [
                    saving.value ? (openBlock(), createBlock(Icon, {
                      key: 0,
                      name: "loader",
                      size: 13,
                      class: "spin"
                    })) : (openBlock(), createElementBlock("span", _hoisted_27$1, "校验并保存"))
                  ], 8, _hoisted_26$1)
                ]),
                createElementVNode("details", _hoisted_28$1, [
                  _cache[14] || (_cache[14] = createElementVNode(
                    "summary",
                    null,
                    "怎么拿到 Cookie？",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode("ol", null, [
                    createElementVNode(
                      "li",
                      null,
                      "在电脑浏览器登录 " + toDisplayString(tabName.value) + " 网页版；",
                      1
                      /* TEXT */
                    ),
                    _cache[12] || (_cache[12] = createElementVNode(
                      "li",
                      null,
                      "按 F12 → Application / 应用 → Cookies，复制整个 cookie 串；",
                      -1
                      /* CACHED */
                    )),
                    _cache[13] || (_cache[13] = createElementVNode(
                      "li",
                      null,
                      "粘贴到上面，点「校验并保存」。",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  _cache[15] || (_cache[15] = createElementVNode(
                    "p",
                    null,
                    "也可以直接粘贴 `Cookie: xxx` 形式的请求头，插件会自动清理格式。",
                    -1
                    /* CACHED */
                  ))
                ])
              ]),
              createElementVNode("div", _hoisted_29, [
                _cache[20] || (_cache[20] = createElementVNode(
                  "span",
                  { class: "unlock__title" },
                  "登录能解锁",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_30, [
                  createElementVNode("div", _hoisted_31, [
                    createVNode(Icon, {
                      name: "quality",
                      size: 14
                    }),
                    _cache[16] || (_cache[16] = createElementVNode(
                      "span",
                      null,
                      "720P 高清",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("div", _hoisted_32, [
                    createVNode(Icon, {
                      name: "heart",
                      size: 14
                    }),
                    _cache[17] || (_cache[17] = createElementVNode(
                      "span",
                      null,
                      "点赞",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("div", _hoisted_33, [
                    createVNode(Icon, {
                      name: "star",
                      size: 14
                    }),
                    _cache[18] || (_cache[18] = createElementVNode(
                      "span",
                      null,
                      "收藏",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("div", _hoisted_34, [
                    createVNode(Icon, {
                      name: "comment",
                      size: 14
                    }),
                    _cache[19] || (_cache[19] = createElementVNode(
                      "span",
                      null,
                      "发评论",
                      -1
                      /* CACHED */
                    ))
                  ])
                ])
              ])
            ])
          ];
        }),
        _: 1
        /* STABLE */
      });
    };
  }
});
const LoginSheet = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-672595a6"]]);
const _hoisted_1$7 = { class: "search" };
const _hoisted_2$7 = { class: "field" };
const _hoisted_3$7 = ["placeholder"];
const _hoisted_4$6 = { class: "row quick-row" };
const _hoisted_5$5 = {
  key: 0,
  class: "history"
};
const _hoisted_6$5 = { class: "history__chips" };
const _hoisted_7$5 = ["onClick"];
const _hoisted_8$4 = {
  key: 1,
  class: "skeleton"
};
const _hoisted_9$4 = {
  key: 2,
  class: "err"
};
const _hoisted_10$4 = {
  key: 3,
  class: "results"
};
const _hoisted_11$4 = ["onClick"];
const _hoisted_12$3 = { class: "result__cover" };
const _hoisted_13$3 = ["src"];
const _hoisted_14$3 = { class: "result__dur num" };
const _hoisted_15$3 = { class: "result__body" };
const _hoisted_16$3 = { class: "result__title" };
const _hoisted_17$3 = { class: "result__author" };
const _hoisted_18$3 = { class: "result__stats" };
const _hoisted_19$3 = { class: "num" };
const _hoisted_20$2 = { class: "num" };
const _hoisted_21$2 = {
  key: 4,
  class: "empty"
};
const _hoisted_22$1 = { class: "empty__icon" };
const _hoisted_23$1 = { class: "empty__title" };
const _hoisted_24$1 = { class: "empty__text" };
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "SearchSheet",
  setup(__props) {
    const keyword = ref(searchState.keyword || "");
    const isLinkMode = computed(() => flow.platform !== "bilibili");
    function submit() {
      const text = keyword.value.trim();
      if (!text) return;
      if (/^https?:\/\//i.test(text) || /douyin|kuaishou|bilibili/i.test(text)) {
        void resolveAndPlay(text);
        return;
      }
      void runSearch(text);
    }
    function quick(word) {
      keyword.value = word;
      void runSearch(word);
    }
    async function paste() {
      try {
        const result = await window.aicode.clipboard.read();
        const text = (result.text || "").trim();
        if (!text) {
          pushToast("剪贴板是空的", "info");
          return;
        }
        keyword.value = text.slice(0, 80);
        await resolveAndPlay(text);
      } catch (error) {
        pushError(error);
      }
    }
    function play(item) {
      playSearchItem(item);
    }
    function hideImg(event) {
      event.target.style.display = "none";
    }
    onMounted(() => {
      if (searchState.items.length === 0 && searchState.keyword) keyword.value = searchState.keyword;
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "搜索",
        subtitle: isLinkMode.value ? "抖音 / 快手请粘贴分享链接" : "B 站全站视频搜索",
        icon: "search",
        "max-height": "90vh",
        onClose: _cache[5] || (_cache[5] = ($event) => unref(ui).sheet = "")
      }, {
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1$7, [
            createElementVNode("div", _hoisted_2$7, [
              createVNode(Icon, {
                name: "search",
                size: 16
              }),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => keyword.value = $event),
                placeholder: isLinkMode.value ? "粘贴分享链接或文案" : "搜视频、UP 主、关键词",
                onKeydown: withKeys(submit, ["enter"])
              }, null, 40, _hoisted_3$7), [
                [vModelText, keyword.value]
              ]),
              keyword.value ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "icon-btn clear",
                onClick: _cache[1] || (_cache[1] = ($event) => keyword.value = "")
              }, [
                createVNode(Icon, {
                  name: "close",
                  size: 14
                })
              ])) : createCommentVNode("v-if", true)
            ]),
            createElementVNode("div", _hoisted_4$6, [
              createElementVNode("button", {
                class: "pill",
                onClick: paste
              }, [
                createVNode(Icon, {
                  name: "copy",
                  size: 12
                }),
                _cache[6] || (_cache[6] = createTextVNode(
                  " 从剪贴板解析",
                  -1
                  /* CACHED */
                ))
              ]),
              createElementVNode("button", {
                class: "pill",
                onClick: _cache[2] || (_cache[2] = ($event) => keyword.value = "猫咪")
              }, "猫咪"),
              createElementVNode("button", {
                class: "pill",
                onClick: _cache[3] || (_cache[3] = ($event) => keyword.value = "编程")
              }, "编程"),
              createElementVNode("button", {
                class: "pill",
                onClick: _cache[4] || (_cache[4] = ($event) => keyword.value = "旅行")
              }, "旅行")
            ]),
            unref(searchState).history.length && !unref(searchState).items.length ? (openBlock(), createElementBlock("div", _hoisted_5$5, [
              _cache[7] || (_cache[7] = createElementVNode(
                "span",
                { class: "history__label" },
                "最近搜索",
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_6$5, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(searchState).history, (word) => {
                    return openBlock(), createElementBlock("button", {
                      key: word,
                      class: "chip",
                      onClick: ($event) => quick(word)
                    }, toDisplayString(word), 9, _hoisted_7$5);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ])) : createCommentVNode("v-if", true),
            unref(searchState).loading ? (openBlock(), createElementBlock("div", _hoisted_8$4, [
              (openBlock(), createElementBlock(
                Fragment,
                null,
                renderList(4, (i) => {
                  return createElementVNode("div", {
                    key: i,
                    class: "sk-row"
                  }, [..._cache[8] || (_cache[8] = [
                    createElementVNode(
                      "div",
                      { class: "skel sk-thumb" },
                      null,
                      -1
                      /* CACHED */
                    ),
                    createElementVNode(
                      "div",
                      { class: "grow" },
                      [
                        createElementVNode("div", {
                          class: "skel sk-line",
                          style: { "width": "82%" }
                        }),
                        createElementVNode("div", {
                          class: "skel sk-line",
                          style: { "width": "46%" }
                        })
                      ],
                      -1
                      /* CACHED */
                    )
                  ])]);
                }),
                64
                /* STABLE_FRAGMENT */
              ))
            ])) : unref(searchState).error ? (openBlock(), createElementBlock("div", _hoisted_9$4, [
              createVNode(Icon, {
                name: "alert",
                size: 18
              }),
              createElementVNode(
                "p",
                null,
                toDisplayString(unref(searchState).error),
                1
                /* TEXT */
              ),
              createElementVNode("button", {
                class: "btn-ghost",
                onClick: submit
              }, "重试")
            ])) : unref(searchState).items.length ? (openBlock(), createElementBlock("ul", _hoisted_10$4, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(searchState).items, (item) => {
                  return openBlock(), createElementBlock("li", {
                    key: item.id
                  }, [
                    createElementVNode("button", {
                      class: "result",
                      onClick: ($event) => play(item)
                    }, [
                      createElementVNode("div", _hoisted_12$3, [
                        createElementVNode("img", {
                          src: item.cover,
                          alt: "",
                          loading: "lazy",
                          onError: hideImg
                        }, null, 40, _hoisted_13$3),
                        createElementVNode(
                          "span",
                          _hoisted_14$3,
                          toDisplayString(unref(fmtTime)(item.duration)),
                          1
                          /* TEXT */
                        )
                      ]),
                      createElementVNode("div", _hoisted_15$3, [
                        createElementVNode(
                          "p",
                          _hoisted_16$3,
                          toDisplayString(item.title),
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "span",
                          _hoisted_17$3,
                          toDisplayString(item.author),
                          1
                          /* TEXT */
                        ),
                        createElementVNode("div", _hoisted_18$3, [
                          createElementVNode("span", _hoisted_19$3, [
                            createVNode(Icon, {
                              name: "play",
                              size: 9
                            }),
                            createTextVNode(
                              " " + toDisplayString(unref(fmtCount)(item.stats.view)),
                              1
                              /* TEXT */
                            )
                          ]),
                          createElementVNode("span", _hoisted_20$2, [
                            createVNode(Icon, {
                              name: "comment",
                              size: 9
                            }),
                            createTextVNode(
                              " " + toDisplayString(unref(fmtCount)(item.stats.comment)),
                              1
                              /* TEXT */
                            )
                          ])
                        ])
                      ])
                    ], 8, _hoisted_11$4)
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])) : (openBlock(), createElementBlock("div", _hoisted_21$2, [
              createElementVNode("div", _hoisted_22$1, [
                createVNode(Icon, {
                  name: "compass",
                  size: 22
                })
              ]),
              createElementVNode(
                "p",
                _hoisted_23$1,
                toDisplayString(isLinkMode.value ? "粘贴链接直接播" : "搜点什么"),
                1
                /* TEXT */
              ),
              createElementVNode(
                "p",
                _hoisted_24$1,
                toDisplayString(isLinkMode.value ? "在抖音/快手点「分享 → 复制链接」，回来粘贴即可。插件会在容器里跟随跳转并解析直链。" : "B 站搜索不需要登录，输入关键词回车即可。"),
                1
                /* TEXT */
              )
            ]))
          ])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["subtitle"]);
    };
  }
});
const SearchSheet = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-819ad9eb"]]);
const ai = reactive({
  sessions: [],
  activeId: "",
  error: "",
  ready: false,
  polling: false,
  approvals: [],
  approvalBusy: false,
  composer: "",
  sending: false,
  lastSync: 0
});
const TOOL_VERBS = {
  read: "读取文件",
  read_file: "读取文件",
  write: "写入文件",
  write_file: "写入文件",
  edit: "修改代码",
  edit_file: "修改代码",
  multiedit: "批量修改",
  bash: "执行命令",
  shell: "执行命令",
  grep: "搜索代码",
  glob: "查找文件",
  ls: "浏览目录",
  todo: "更新任务清单",
  webfetch: "抓取网页",
  websearch: "联网搜索",
  web_search: "联网搜索",
  task: "调度子代理",
  agent: "调度子代理"
};
function verbOf(name) {
  const key = name.toLowerCase();
  return TOOL_VERBS[key] || "调用 ".concat(name);
}
function parseArgs(raw) {
  if (!raw) return {};
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch (e) {
      return {};
    }
  }
  if (typeof raw === "object") return raw;
  return {};
}
function pickTodos(messages) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    const calls = message.toolCalls || [];
    for (let callIndex = calls.length - 1; callIndex >= 0; callIndex -= 1) {
      const call = calls[callIndex];
      if (call.name !== "todo" && call.name !== "TodoWrite" && call.name !== "todos") continue;
      const args = parseArgs(call.arguments);
      const items = Array.isArray(args.items) ? args.items : [];
      const todos = items.map((row) => ({
        subject: String(row.subject || row.title || "").trim(),
        description: row.description ? String(row.description) : void 0,
        status: row.status === "completed" ? "completed" : row.status === "in_progress" ? "in_progress" : "pending",
        priority: Number(row.priority) || 0
      })).filter((row) => row.subject);
      if (todos.length) return todos;
    }
  }
  return [];
}
function lastAssistant(messages) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    if (messages[index].role === "assistant") return messages[index];
  }
  return null;
}
function lastUser(messages) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (message.role === "user" && message.content) return message.content;
  }
  return "";
}
function pendingTool(messages) {
  const assistant = lastAssistant(messages);
  if (!assistant) return null;
  const calls = assistant.toolCalls || [];
  if (!calls.length) return null;
  const call = calls[calls.length - 1];
  return { name: call.name, args: parseArgs(call.arguments) };
}
function derive(view, messages, run) {
  var _a;
  const assistant = lastAssistant(messages);
  const tool = messages.filter((message) => message.role === "tool").slice(-1)[0];
  const todos = pickTodos(messages);
  if (todos.length) view.todos = todos;
  view.messages = messages.length;
  view.lastUser = lastUser(messages).slice(0, 160);
  const content = (assistant == null ? void 0 : assistant.content) || "";
  const reasoning = (assistant == null ? void 0 : assistant.reasoning) || "";
  const hasTool = Boolean((_a = assistant == null ? void 0 : assistant.toolCalls) == null ? void 0 : _a.length);
  const toolPending = pendingTool(messages);
  if (content) {
    view.target = content;
    if (view.stream.length > content.length || !content.startsWith(view.stream)) {
      view.stream = content.slice(0, Math.min(view.stream.length, content.length));
    }
  }
  if (view.running) {
    if (content && (!hasTool || content.length > 0)) {
      view.status = "writing";
      view.action = "正在写正文";
    } else if (reasoning) {
      view.status = "thinking";
      view.action = "正在思考";
      if (view.thinking.length < reasoning.length) view.thinking = reasoning;
    } else if (toolPending) {
      view.status = "working";
      view.toolName = toolPending.name;
      view.action = verbOf(toolPending.name);
    } else if (tool && tool.toolName) {
      view.status = "working";
      view.toolName = tool.toolName;
      view.action = verbOf(tool.toolName);
    } else {
      view.status = "thinking";
      view.action = "正在思考";
    }
  } else if (run.error) {
    view.status = "error";
    view.action = "运行失败";
    view.error = run.error;
  } else if (content) {
    view.status = "done";
    view.action = "已完成";
    view.target = content;
  } else {
    view.status = "idle";
    view.action = "空闲";
  }
}
let refreshTimer = null;
let polling = false;
async function refreshAi(force = false) {
  var _a, _b, _c, _d;
  if (polling) return;
  polling = true;
  ai.polling = true;
  try {
    const sessions = await window.aicode.chat.listSessions({ limit: 12 });
    const sorted = (sessions.sessions || []).slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, 6);
    const views = [];
    for (const session of sorted) {
      const existing = ai.sessions.find((item) => item.id === session.id);
      const view = existing || {
        id: session.id,
        title: session.title || "未命名会话",
        mode: session.mode || "build",
        updatedAt: session.updatedAt || 0,
        status: "idle",
        action: "空闲",
        toolName: "",
        target: "",
        stream: "",
        reasoning: "",
        thinking: "",
        todos: [],
        messages: 0,
        lastUser: "",
        error: "",
        unread: false,
        running: false,
        runSince: 0,
        fetchedAt: 0
      };
      view.title = session.title || view.title;
      view.mode = session.mode || view.mode;
      view.updatedAt = session.updatedAt || view.updatedAt;
      const stale = !view.fetchedAt || Date.now() - view.fetchedAt > 2600;
      let run = {
        running: false,
        status: "idle"
      };
      if (force || stale || sorted.length <= 4) {
        try {
          const state = await window.aicode.chat.getRunState(session.id);
          run = {
            running: Boolean((_a = state.run) == null ? void 0 : _a.running),
            status: ((_b = state.run) == null ? void 0 : _b.status) || "idle",
            error: (_c = state.run) == null ? void 0 : _c.error
          };
        } catch (e) {
          run = { running: false, status: "idle" };
        }
      } else if (existing) {
        run = { running: existing.running, status: existing.status };
      }
      view.running = run.running;
      if (run.running && !view.runSince) view.runSince = Date.now();
      if (!run.running) view.runSince = 0;
      const shouldLoad = force || run.running || !view.fetchedAt || Date.now() - view.fetchedAt > 8e3;
      if (shouldLoad) {
        try {
          const messages = await window.aicode.chat.listMessages(session.id, { limit: 14 });
          const rows = (messages.messages || []).slice().sort((a, b) => a.timestamp - b.timestamp);
          const previous = view.status;
          derive(view, rows, run);
          view.fetchedAt = Date.now();
          if (previous === "writing" && view.status === "done" && ai.activeId && ai.activeId !== view.id) {
            view.unread = true;
          }
          if (!view.stream && view.target) view.stream = "";
        } catch (error) {
          view.error = error instanceof Error ? error.message : "读取会话失败";
        }
      } else if (!run.running && view.status === "writing") {
        view.status = "done";
        view.action = "已完成";
      }
      views.push(view);
    }
    ai.sessions = views;
    ai.ready = true;
    ai.error = "";
    ai.lastSync = Date.now();
    if (!ai.activeId || !views.some((item) => item.id === ai.activeId)) {
      const running = views.find((item) => item.running);
      ai.activeId = ((_d = running || views[0]) == null ? void 0 : _d.id) || "";
    }
  } catch (error) {
    ai.error = error instanceof Error ? error.message : "AI 会话读取失败";
  } finally {
    ai.polling = false;
    polling = false;
  }
  void loadApprovals();
}
async function loadApprovals() {
  if (!ai.activeId) {
    ai.approvals = [];
    return;
  }
  try {
    const result = await window.aicode.chat.listApprovals(ai.activeId);
    const out = [];
    if (result.tool) {
      out.push({
        kind: "tool",
        id: result.tool.id,
        title: result.tool.title || result.tool.toolName || "工具调用",
        summary: result.tool.summary || "",
        details: result.tool.argsPreview || result.tool.details || ""
      });
    }
    if (result.question) {
      out.push({
        kind: "question",
        id: result.question.id,
        title: "AI 想确认一个问题",
        summary: (result.question.questions || []).map((item) => item.question).join(" / "),
        details: (result.question.questions || []).flatMap((item) => (item.options || []).map((option) => "".concat(option.label, "：").concat(option.description))).join("\n")
      });
    }
    if (result.plan) {
      out.push({
        kind: "plan",
        id: result.plan.id,
        title: "计划待审批",
        summary: result.plan.reason || "",
        details: ""
      });
    }
    ai.approvals = out;
  } catch (e) {
    ai.approvals = [];
  }
}
async function resolveApproval(view, allow) {
  if (!ai.activeId || ai.approvalBusy) return;
  ai.approvalBusy = true;
  try {
    if (view.kind === "tool") {
      await window.aicode.chat.resolveToolApproval(ai.activeId, view.id, allow ? "once" : "reject");
    } else if (view.kind === "question") {
      await window.aicode.chat.resolveQuestion(ai.activeId, view.id, []);
    } else {
      await window.aicode.chat.resolvePlanApproval(ai.activeId, view.id, allow ? "approve" : "refine");
    }
    ai.approvals = ai.approvals.filter((item) => item.id !== view.id);
  } finally {
    ai.approvalBusy = false;
  }
  void refreshAi(true);
}
async function sendToAi(text) {
  const session = ai.sessions.find((item) => item.id === ai.activeId);
  if (!session) return false;
  const trimmed = text.trim();
  if (!trimmed) return false;
  ai.sending = true;
  try {
    await window.aicode.chat.sendMessage(session.id, trimmed);
    ai.composer = "";
    session.lastUser = trimmed;
    session.status = "thinking";
    session.action = "已收到追加要求";
    window.setTimeout(() => void refreshAi(true), 600);
    return true;
  } catch (error) {
    ai.error = error instanceof Error ? error.message : "发送失败";
    return false;
  } finally {
    ai.sending = false;
  }
}
function focusSession(id) {
  ai.activeId = id;
  const session = ai.sessions.find((item) => item.id === id);
  if (session) session.unread = false;
  void loadApprovals();
}
function startPolling() {
  const tick = () => {
    void refreshAi();
    refreshTimer = window.setTimeout(tick, Math.max(1200, settingsPoll()));
  };
  refreshTimer = window.setTimeout(tick, 120);
  return () => {
    if (refreshTimer) window.clearTimeout(refreshTimer);
    refreshTimer = null;
  };
}
let pollMs = 1800;
function setPollInterval(value) {
  pollMs = value;
}
function settingsPoll() {
  return pollMs;
}
const speedOf = () => {
  const mode = document.documentElement.dataset.stream || "normal";
  if (mode === "instant") return 9999;
  if (mode === "fast") return 90;
  if (mode === "slow") return 16;
  return 40;
};
let rafId = 0;
function startStreaming() {
  const step = () => {
    const speed = speedOf();
    for (const session of ai.sessions) {
      if (!session.target) continue;
      if (session.stream.length >= session.target.length) continue;
      const remain = session.target.length - session.stream.length;
      const take = speed >= 9999 ? remain : Math.max(1, Math.min(speed, Math.ceil(remain / 8)));
      session.stream = session.target.slice(0, session.stream.length + take);
    }
    rafId = window.requestAnimationFrame(step);
  };
  rafId = window.requestAnimationFrame(step);
  return () => window.cancelAnimationFrame(rafId);
}
function bindAiEvents() {
  const off = window.aicode.events.on((event) => {
    const name = event.name;
    if (name === "chat.messages.changed" || name === "chat.run.finished" || name === "chat.approval.changed" || name === "chat.session.created") {
      void refreshAi(true);
    }
  });
  return off;
}
function markdown(text) {
  if (!text) return "";
  const ui2 = window.AicodeUI;
  if (ui2 && typeof ui2.renderMarkdown === "function") {
    try {
      return ui2.renderMarkdown(text);
    } catch (e) {
    }
  }
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
}
const _hoisted_1$6 = { class: "quick" };
const _hoisted_2$6 = { class: "block" };
const _hoisted_3$6 = { class: "segmented seg--wrap" };
const _hoisted_4$5 = ["onClick"];
const _hoisted_5$4 = { class: "block" };
const _hoisted_6$4 = { class: "segmented seg--wrap" };
const _hoisted_7$4 = ["onClick"];
const _hoisted_8$3 = { class: "toggles" };
const _hoisted_9$3 = { class: "grid" };
const _hoisted_10$3 = ["onClick"];
const _hoisted_11$3 = { class: "cell__icon" };
const _hoisted_12$2 = { class: "cell__text" };
const _hoisted_13$2 = {
  key: 0,
  class: "meta"
};
const _hoisted_14$2 = { class: "meta__row" };
const _hoisted_15$2 = { class: "num" };
const _hoisted_16$2 = { class: "meta__row" };
const _hoisted_17$2 = { class: "meta__row" };
const _hoisted_18$2 = { class: "meta__row" };
const _hoisted_19$2 = { class: "meta__row" };
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "QuickSheet",
  setup(__props) {
    const item = currentItem;
    const qualities = [
      { label: "自动", value: "auto" },
      { label: "省流", value: "low" },
      { label: "标准", value: "std" },
      { label: "高清", value: "high" }
    ];
    const rates = [0.75, 1, 1.25, 1.5, 2];
    const actions = [
      { id: "overlay", label: "悬浮窗", desc: "在其他应用上层继续刷", icon: "copy", accent: true },
      { id: "ai", label: "让 AI 看这个视频", desc: "把标题与简介发给当前会话", icon: "sparkles", accent: true },
      { id: "save", label: "保存到工作区", desc: "Downloads/shortflow", icon: "download" },
      { id: "note", label: "记一条笔记", desc: "带时间戳存到本地", icon: "todo" },
      { id: "copy", label: "复制链接", desc: "标题 + 作者 + 原页面", icon: "link" },
      { id: "open", label: "浏览器打开", desc: "交给系统浏览器", icon: "external" },
      { id: "fav", label: "收藏", desc: "B 站默认收藏夹", icon: "star" },
      { id: "reload", label: "刷新取流", desc: "直链过期时用", icon: "refresh" },
      { id: "search", label: "搜索同类", desc: "按作者名搜索", icon: "search" },
      { id: "history", label: "观看记录", desc: "最近看过与统计", icon: "clock" },
      { id: "skip", label: "不感兴趣", desc: "直接下一个", icon: "chevronDown" },
      { id: "diag", label: "网络诊断", desc: "看每次请求的状态码", icon: "terminal" }
    ];
    const host = computed(() => {
      var _a;
      const url = ((_a = flow.play) == null ? void 0 : _a.url) || "";
      const match = /^https?:\/\/([^/]+)/.exec(url);
      return match ? match[1] : "—";
    });
    const expiry = computed(() => {
      var _a;
      const at = ((_a = flow.play) == null ? void 0 : _a.expiresAt) || 0;
      if (!at) return "—";
      const left = Math.max(0, Math.round((at - Date.now()) / 6e4));
      return "约 ".concat(left, " 分钟");
    });
    function mute() {
      flow.muted = !flow.muted;
      patchSettings({ muted: flow.muted }, true);
    }
    function setRate(rate) {
      flow.rate = rate;
      patchSettings({ playbackRate: rate }, true);
    }
    async function run(id) {
      const video = item.value;
      if (id === "overlay") return void openOverlay();
      if (!video) return;
      if (id === "save") {
        pushToast("开始下载，稍后到 Downloads/shortflow 查看", "info");
        try {
          const result = await rpc("tools.saveVideo", {
            platform: video.platform,
            id: video.id
          });
          pushToast("已保存：".concat(result.path), "ok");
        } catch (error) {
          pushError(error);
        }
        return;
      }
      if (id === "note") {
        ui.sheet = "note";
        return;
      }
      if (id === "copy") {
        await shareCurrent();
        return;
      }
      if (id === "open") {
        await window.aicode.ui.openUrl(video.pageUrl).catch(() => pushToast("打开失败", "error"));
        return;
      }
      if (id === "fav") {
        await toggleFav();
        return;
      }
      if (id === "reload") {
        await playCurrent(false);
        pushToast("已重新取流", "ok");
        return;
      }
      if (id === "search") {
        ui.sheet = "search";
        return;
      }
      if (id === "history") {
        await loadHistory();
        ui.sheet = "history";
        return;
      }
      if (id === "skip") {
        ui.sheet = "";
        nextVideo();
        return;
      }
      if (id === "diag") {
        ui.sheet = "diag";
        return;
      }
      if (id === "ai") {
        await askAi();
      }
    }
    async function askAi() {
      const video = item.value;
      if (!video) return;
      const text = "我在流光里看到一个视频：\n标题：".concat(video.title, "\n作者：").concat(video.author, "\n链接：").concat(video.pageUrl, "\n简介：").concat(video.desc || "（无）", "\n\n请用三句话提炼它讲了什么，再给一个适合发在评论区的观点。");
      try {
        await refreshAi(true);
        let session = ai.sessions[0];
        if (!session) {
          const created = await window.aicode.chat.createSession({ title: "流光 · 视频观察" });
          await refreshAi(true);
          session = ai.sessions.find((row) => row.id === created.session.id) || ai.sessions[0];
        }
        if (!session) throw new Error("没有可用会话");
        await window.aicode.chat.sendMessage(session.id, text);
        focusSession(session.id);
        ui.sheet = "";
        pushToast("已发给 AI，顶部可以看到它的思考过程", "ok");
        await saveProgress(0);
      } catch (error) {
        pushError(error);
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "更多",
        subtitle: unref(item) ? unref(item).platform === "bilibili" ? unref(item).id : unref(item).author : "",
        icon: "grid",
        "max-height": "86vh",
        onClose: _cache[3] || (_cache[3] = ($event) => unref(ui).sheet = "")
      }, {
        default: withCtx(() => {
          var _a;
          return [
            createElementVNode("div", _hoisted_1$6, [
              createElementVNode("div", _hoisted_2$6, [
                _cache[4] || (_cache[4] = createElementVNode(
                  "span",
                  { class: "block__label" },
                  "画质",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_3$6, [
                  (openBlock(), createElementBlock(
                    Fragment,
                    null,
                    renderList(qualities, (option) => {
                      return createElementVNode("button", {
                        key: option.value,
                        class: normalizeClass({ "is-on": unref(settings).quality === option.value }),
                        onClick: ($event) => unref(setQuality)(option.value)
                      }, toDisplayString(option.label), 11, _hoisted_4$5);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ])
              ]),
              createElementVNode("div", _hoisted_5$4, [
                _cache[5] || (_cache[5] = createElementVNode(
                  "span",
                  { class: "block__label" },
                  "倍速",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_6$4, [
                  (openBlock(), createElementBlock(
                    Fragment,
                    null,
                    renderList(rates, (rate) => {
                      return createElementVNode("button", {
                        key: rate,
                        class: normalizeClass({ "is-on": unref(flow).rate === rate }),
                        onClick: ($event) => setRate(rate)
                      }, toDisplayString(rate) + "×", 11, _hoisted_7$4);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ])
              ]),
              createElementVNode("div", _hoisted_8$3, [
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass(["toggle", { "is-on": unref(flow).danmakuOn }]),
                    onClick: _cache[0] || (_cache[0] = //@ts-ignore
                    (...args) => unref(toggleDanmaku) && unref(toggleDanmaku)(...args))
                  },
                  [
                    createVNode(Icon, {
                      name: "comment",
                      size: 14
                    }),
                    _cache[6] || (_cache[6] = createElementVNode(
                      "span",
                      null,
                      "弹幕",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "i",
                      null,
                      toDisplayString(unref(flow).danmakuOn ? "".concat(unref(flow).danmaku.length, " 条") : "关"),
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                ),
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass(["toggle", { "is-on": unref(settings).loop }]),
                    onClick: _cache[1] || (_cache[1] = ($event) => unref(patchSettings)({ loop: !unref(settings).loop }, true))
                  },
                  [
                    createVNode(Icon, {
                      name: "refresh",
                      size: 14
                    }),
                    _cache[7] || (_cache[7] = createElementVNode(
                      "span",
                      null,
                      "循环",
                      -1
                      /* CACHED */
                    ))
                  ],
                  2
                  /* CLASS */
                ),
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass(["toggle", { "is-on": unref(settings).autoNext }]),
                    onClick: _cache[2] || (_cache[2] = ($event) => unref(patchSettings)({ autoNext: !unref(settings).autoNext }, true))
                  },
                  [
                    createVNode(Icon, {
                      name: "chevronDown",
                      size: 14
                    }),
                    _cache[8] || (_cache[8] = createElementVNode(
                      "span",
                      null,
                      "自动下一个",
                      -1
                      /* CACHED */
                    ))
                  ],
                  2
                  /* CLASS */
                ),
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass(["toggle", { "is-on": unref(flow).muted }]),
                    onClick: mute
                  },
                  [
                    createVNode(Icon, {
                      name: unref(flow).muted ? "volumeOff" : "volumeOn",
                      size: 14
                    }, null, 8, ["name"]),
                    createElementVNode(
                      "span",
                      null,
                      toDisplayString(unref(flow).muted ? "已静音" : "有声"),
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                )
              ]),
              createElementVNode("div", _hoisted_9$3, [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(actions, (action) => {
                    return createElementVNode("button", {
                      key: action.id,
                      class: normalizeClass(["cell", { "cell--accent": action.accent }]),
                      onClick: ($event) => run(action.id)
                    }, [
                      createElementVNode("span", _hoisted_11$3, [
                        createVNode(Icon, {
                          name: action.icon,
                          size: 17
                        }, null, 8, ["name"])
                      ]),
                      createElementVNode("span", _hoisted_12$2, [
                        createElementVNode(
                          "strong",
                          null,
                          toDisplayString(action.label),
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "span",
                          null,
                          toDisplayString(action.desc),
                          1
                          /* TEXT */
                        )
                      ])
                    ], 10, _hoisted_10$3);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                ))
              ]),
              unref(item) ? (openBlock(), createElementBlock("div", _hoisted_13$2, [
                createElementVNode("div", _hoisted_14$2, [
                  _cache[9] || (_cache[9] = createElementVNode(
                    "span",
                    null,
                    "视频 ID",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    _hoisted_15$2,
                    toDisplayString(unref(item).id),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode("div", _hoisted_16$2, [
                  _cache[10] || (_cache[10] = createElementVNode(
                    "span",
                    null,
                    "直链域名",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(host.value),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode("div", _hoisted_17$2, [
                  _cache[11] || (_cache[11] = createElementVNode(
                    "span",
                    null,
                    "画质",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(((_a = unref(flow).play) == null ? void 0 : _a.label) || "—"),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode("div", _hoisted_18$2, [
                  _cache[12] || (_cache[12] = createElementVNode(
                    "span",
                    null,
                    "链接有效期",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(expiry.value),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode("div", _hoisted_19$2, [
                  _cache[13] || (_cache[13] = createElementVNode(
                    "span",
                    null,
                    "播放状态",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(unref(flow).playing ? "播放中" : "暂停"),
                    1
                    /* TEXT */
                  )
                ])
              ])) : createCommentVNode("v-if", true)
            ])
          ];
        }),
        _: 1
        /* STABLE */
      }, 8, ["subtitle"]);
    };
  }
});
const QuickSheet = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-9d982381"]]);
const _hoisted_1$5 = { class: "tabs" };
const _hoisted_2$5 = ["onClick"];
const _hoisted_3$5 = { key: 0 };
const _hoisted_4$4 = {
  key: 0,
  class: "skel",
  style: { "height": "90px" }
};
const _hoisted_5$3 = {
  key: 1,
  class: "list"
};
const _hoisted_6$3 = { class: "row__cover" };
const _hoisted_7$3 = ["src"];
const _hoisted_8$2 = { class: "row__pos num" };
const _hoisted_9$2 = { class: "row__body" };
const _hoisted_10$2 = { class: "row__title" };
const _hoisted_11$2 = { class: "row__meta" };
const _hoisted_12$1 = { class: "row__progress" };
const _hoisted_13$1 = {
  key: 2,
  class: "empty"
};
const _hoisted_14$1 = {
  key: 1,
  class: "stats"
};
const _hoisted_15$1 = { class: "stat-card__head" };
const _hoisted_16$1 = { class: "stat-card__min num" };
const _hoisted_17$1 = { class: "stat-card__grid" };
const _hoisted_18$1 = { class: "num" };
const _hoisted_19$1 = { class: "num" };
const _hoisted_20$1 = { class: "num" };
const _hoisted_21$1 = { class: "num" };
const _hoisted_22 = { class: "stats__note" };
const _hoisted_23 = {
  key: 2,
  class: "notes"
};
const _hoisted_24 = {
  key: 0,
  class: "empty"
};
const _hoisted_25 = { class: "note__head" };
const _hoisted_26 = { class: "num" };
const _hoisted_27 = { class: "note__text" };
const _hoisted_28 = { class: "note__time" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "HistorySheet",
  setup(__props) {
    const tabs = [
      { id: "history", label: "记录", icon: "clock" },
      { id: "stats", label: "统计", icon: "chart" },
      { id: "notes", label: "笔记", icon: "todo" }
    ];
    const active = ref("history");
    const platformStats = computed(() => {
      const stats = historyState.stats;
      const meta = [
        { id: "bilibili", name: "B 站", color: "#FB7299" },
        { id: "douyin", name: "抖音", color: "#25F4EE" },
        { id: "kuaishou", name: "快手", color: "#FF6A2B" }
      ];
      return meta.map((row) => __spreadValues(__spreadValues({}, row), stats ? stats[row.id] : { watched: 0, seconds: 0, likes: 0, favs: 0, comments: 0 }));
    });
    function hideImg(event) {
      event.target.style.display = "none";
    }
    onMounted(() => void loadHistory());
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "观看记录",
        subtitle: "本地保存，不上传",
        icon: "clock",
        "max-height": "86vh",
        onClose: _cache[1] || (_cache[1] = ($event) => unref(ui).sheet = "")
      }, {
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1$5, [
            (openBlock(), createElementBlock(
              Fragment,
              null,
              renderList(tabs, (tab) => {
                return createElementVNode("button", {
                  key: tab.id,
                  class: normalizeClass(["tab", { "is-on": active.value === tab.id }]),
                  onClick: ($event) => active.value = tab.id
                }, [
                  createVNode(Icon, {
                    name: tab.icon,
                    size: 13
                  }, null, 8, ["name"]),
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(tab.label),
                    1
                    /* TEXT */
                  )
                ], 10, _hoisted_2$5);
              }),
              64
              /* STABLE_FRAGMENT */
            ))
          ]),
          active.value === "history" ? (openBlock(), createElementBlock("div", _hoisted_3$5, [
            unref(historyState).loading ? (openBlock(), createElementBlock("div", _hoisted_4$4)) : unref(historyState).items.length ? (openBlock(), createElementBlock("ul", _hoisted_5$3, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(historyState).items, (row) => {
                  return openBlock(), createElementBlock("li", {
                    key: "".concat(row.platform, "-").concat(row.id),
                    class: "row"
                  }, [
                    createElementVNode("div", _hoisted_6$3, [
                      createElementVNode("img", {
                        src: row.cover,
                        alt: "",
                        loading: "lazy",
                        onError: hideImg
                      }, null, 40, _hoisted_7$3),
                      createElementVNode(
                        "span",
                        _hoisted_8$2,
                        toDisplayString(unref(fmtTime)(row.position)),
                        1
                        /* TEXT */
                      )
                    ]),
                    createElementVNode("div", _hoisted_9$2, [
                      createElementVNode(
                        "p",
                        _hoisted_10$2,
                        toDisplayString(row.title),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_11$2,
                        toDisplayString(row.author) + " · " + toDisplayString(unref(timeAgo)(row.at)),
                        1
                        /* TEXT */
                      ),
                      createElementVNode("div", _hoisted_12$1, [
                        createElementVNode(
                          "i",
                          {
                            style: normalizeStyle({ width: "".concat(Math.min(100, row.position / (row.duration || 1) * 100), "%") })
                          },
                          null,
                          4
                          /* STYLE */
                        )
                      ])
                    ])
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])) : (openBlock(), createElementBlock("div", _hoisted_13$1, [
              createVNode(Icon, {
                name: "clock",
                size: 22
              }),
              _cache[2] || (_cache[2] = createElementVNode(
                "p",
                null,
                "还没有观看记录",
                -1
                /* CACHED */
              ))
            ])),
            unref(historyState).items.length ? (openBlock(), createElementBlock("button", {
              key: 3,
              class: "danger",
              onClick: _cache[0] || (_cache[0] = //@ts-ignore
              (...args) => unref(clearHistory) && unref(clearHistory)(...args))
            }, [
              createVNode(Icon, {
                name: "trash",
                size: 13
              }),
              _cache[3] || (_cache[3] = createTextVNode(
                " 清空记录 ",
                -1
                /* CACHED */
              ))
            ])) : createCommentVNode("v-if", true)
          ])) : active.value === "stats" ? (openBlock(), createElementBlock("div", _hoisted_14$1, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(platformStats.value, (platform) => {
                return openBlock(), createElementBlock("div", {
                  key: platform.id,
                  class: "stat-card"
                }, [
                  createElementVNode("div", _hoisted_15$1, [
                    createElementVNode(
                      "span",
                      {
                        class: "stat-card__dot",
                        style: normalizeStyle({ background: platform.color })
                      },
                      null,
                      4
                      /* STYLE */
                    ),
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(platform.name),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_16$1,
                      toDisplayString(Math.round(platform.seconds / 60)) + " 分钟",
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode("div", _hoisted_17$1, [
                    createElementVNode("div", null, [
                      createElementVNode(
                        "strong",
                        _hoisted_18$1,
                        toDisplayString(platform.watched),
                        1
                        /* TEXT */
                      ),
                      _cache[4] || (_cache[4] = createElementVNode(
                        "span",
                        null,
                        "看过",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    createElementVNode("div", null, [
                      createElementVNode(
                        "strong",
                        _hoisted_19$1,
                        toDisplayString(platform.likes),
                        1
                        /* TEXT */
                      ),
                      _cache[5] || (_cache[5] = createElementVNode(
                        "span",
                        null,
                        "点赞",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    createElementVNode("div", null, [
                      createElementVNode(
                        "strong",
                        _hoisted_20$1,
                        toDisplayString(platform.favs),
                        1
                        /* TEXT */
                      ),
                      _cache[6] || (_cache[6] = createElementVNode(
                        "span",
                        null,
                        "收藏",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    createElementVNode("div", null, [
                      createElementVNode(
                        "strong",
                        _hoisted_21$1,
                        toDisplayString(platform.comments),
                        1
                        /* TEXT */
                      ),
                      _cache[7] || (_cache[7] = createElementVNode(
                        "span",
                        null,
                        "评论",
                        -1
                        /* CACHED */
                      ))
                    ])
                  ])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            createElementVNode("p", _hoisted_22, [
              createVNode(Icon, {
                name: "info",
                size: 11
              }),
              _cache[8] || (_cache[8] = createTextVNode(
                " 统计只记录本机在流光里的操作，与平台账号数据无关。 ",
                -1
                /* CACHED */
              ))
            ])
          ])) : (openBlock(), createElementBlock("div", _hoisted_23, [
            !unref(historyState).notes.length ? (openBlock(), createElementBlock("div", _hoisted_24, [
              createVNode(Icon, {
                name: "todo",
                size: 22
              }),
              _cache[9] || (_cache[9] = createElementVNode(
                "p",
                null,
                "还没有笔记，播放时点「记笔记」",
                -1
                /* CACHED */
              ))
            ])) : createCommentVNode("v-if", true),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(historyState).notes, (note) => {
                return openBlock(), createElementBlock("div", {
                  key: note.id,
                  class: "note"
                }, [
                  createElementVNode("div", _hoisted_25, [
                    createElementVNode(
                      "span",
                      _hoisted_26,
                      toDisplayString(unref(fmtTime)(note.position)),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(note.title),
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode(
                    "p",
                    _hoisted_27,
                    toDisplayString(note.text),
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "span",
                    _hoisted_28,
                    toDisplayString(unref(timeAgo)(note.at)),
                    1
                    /* TEXT */
                  )
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]))
        ]),
        _: 1
        /* STABLE */
      });
    };
  }
});
const HistorySheet = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-af520511"]]);
const _hoisted_1$4 = { class: "diag" };
const _hoisted_2$4 = {
  key: 0,
  class: "empty"
};
const _hoisted_3$4 = { class: "entry__head" };
const _hoisted_4$3 = { class: "entry__method" };
const _hoisted_5$2 = { class: "entry__ms num" };
const _hoisted_6$2 = { class: "entry__size num" };
const _hoisted_7$2 = { class: "entry__url" };
const _hoisted_8$1 = {
  key: 0,
  class: "entry__err"
};
const _hoisted_9$1 = { class: "entry__foot" };
const _hoisted_10$1 = { class: "entry__plat" };
const _hoisted_11$1 = { class: "entry__time" };
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "DiagSheet",
  setup(__props) {
    const entries = ref([]);
    async function refresh() {
      try {
        const result = await rpc("diag.list");
        entries.value = result.entries;
      } catch (e) {
        entries.value = [];
      }
    }
    async function clear() {
      await rpc("diag.clear").catch(() => void 0);
      entries.value = [];
    }
    function statusClass(status) {
      if (!status) return "is-err";
      if (status < 300) return "is-ok";
      if (status < 400) return "is-warn";
      return "is-err";
    }
    function shortUrl(url) {
      const match = /^https?:\/\/([^/]+)(\/[^?]*)?/.exec(url);
      if (!match) return url.slice(0, 60);
      return "".concat(match[1]).concat(match[2] || "").concat(url.includes("?") ? "?…" : "");
    }
    function formatBytes(bytes) {
      if (!bytes) return "0";
      if (bytes > 1024 * 1024) return "".concat((bytes / 1024 / 1024).toFixed(1), "M");
      if (bytes > 1024) return "".concat(Math.round(bytes / 1024), "K");
      return "".concat(bytes, "B");
    }
    function time(at) {
      const date = new Date(at);
      return "".concat(String(date.getHours()).padStart(2, "0"), ":").concat(String(date.getMinutes()).padStart(2, "0"), ":").concat(String(
        date.getSeconds()
      ).padStart(2, "0"));
    }
    onMounted(() => void refresh());
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "网络诊断",
        subtitle: "每次请求的状态码与耗时",
        icon: "terminal",
        "max-height": "86vh",
        onClose: _cache[0] || (_cache[0] = ($event) => unref(ui).sheet = "")
      }, {
        actions: withCtx(() => [
          createElementVNode("button", {
            class: "pill",
            onClick: refresh
          }, [
            createVNode(Icon, {
              name: "refresh",
              size: 12
            }),
            _cache[1] || (_cache[1] = createTextVNode(
              " 刷新",
              -1
              /* CACHED */
            ))
          ]),
          createElementVNode("button", {
            class: "pill",
            onClick: clear
          }, [
            createVNode(Icon, {
              name: "trash",
              size: 12
            }),
            _cache[2] || (_cache[2] = createTextVNode(
              " 清空",
              -1
              /* CACHED */
            ))
          ])
        ]),
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1$4, [
            !entries.value.length ? (openBlock(), createElementBlock("div", _hoisted_2$4, [
              createVNode(Icon, {
                name: "wifiOff",
                size: 22
              }),
              _cache[3] || (_cache[3] = createElementVNode(
                "p",
                null,
                "还没有请求记录",
                -1
                /* CACHED */
              )),
              _cache[4] || (_cache[4] = createElementVNode(
                "span",
                null,
                "去刷一个视频，再回来看。",
                -1
                /* CACHED */
              ))
            ])) : createCommentVNode("v-if", true),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(entries.value, (entry) => {
                return openBlock(), createElementBlock("div", {
                  key: "".concat(entry.at, "-").concat(entry.url),
                  class: "entry"
                }, [
                  createElementVNode("div", _hoisted_3$4, [
                    createElementVNode(
                      "span",
                      {
                        class: normalizeClass(["entry__status", statusClass(entry.status)])
                      },
                      toDisplayString(entry.status || "ERR"),
                      3
                      /* TEXT, CLASS */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_4$3,
                      toDisplayString(entry.method),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_5$2,
                      toDisplayString(entry.ms) + "ms",
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_6$2,
                      toDisplayString(formatBytes(entry.bytes)),
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode(
                    "p",
                    _hoisted_7$2,
                    toDisplayString(shortUrl(entry.url)),
                    1
                    /* TEXT */
                  ),
                  entry.error ? (openBlock(), createElementBlock(
                    "p",
                    _hoisted_8$1,
                    toDisplayString(entry.error),
                    1
                    /* TEXT */
                  )) : createCommentVNode("v-if", true),
                  createElementVNode("div", _hoisted_9$1, [
                    createElementVNode(
                      "span",
                      _hoisted_10$1,
                      toDisplayString(entry.platform),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_11$1,
                      toDisplayString(time(entry.at)),
                      1
                      /* TEXT */
                    )
                  ])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            _cache[5] || (_cache[5] = createElementVNode(
              "div",
              { class: "tips" },
              [
                createElementVNode("p", { class: "tips__title" }, "常见状态码"),
                createElementVNode("div", { class: "tips__row" }, [
                  createElementVNode("span", { class: "entry__status is-ok" }, "200"),
                  createElementVNode("span", null, "正常")
                ]),
                createElementVNode("div", { class: "tips__row" }, [
                  createElementVNode("span", { class: "entry__status is-warn" }, "302"),
                  createElementVNode("span", null, "重定向（插件会手动跟随）")
                ]),
                createElementVNode("div", { class: "tips__row" }, [
                  createElementVNode("span", { class: "entry__status is-warn" }, "412"),
                  createElementVNode("span", null, "被风控，需要登录或换网络")
                ]),
                createElementVNode("div", { class: "tips__row" }, [
                  createElementVNode("span", { class: "entry__status is-err" }, "403"),
                  createElementVNode("span", null, "直链过期，点「刷新取流」")
                ])
              ],
              -1
              /* CACHED */
            ))
          ])
        ]),
        _: 1
        /* STABLE */
      });
    };
  }
});
const DiagSheet = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-f9eaf4e5"]]);
const _hoisted_1$3 = { class: "note" };
const _hoisted_2$3 = { class: "note__row" };
const _hoisted_3$3 = { class: "note__count num" };
const _hoisted_4$2 = { class: "note__quick" };
const _hoisted_5$1 = ["onClick"];
const _hoisted_6$1 = ["disabled"];
const _hoisted_7$1 = { key: 1 };
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "NoteSheet",
  setup(__props) {
    const item = currentItem;
    const text = ref("");
    const saving = ref(false);
    const tags = ["有启发", "回头看", "代码片段", "选题"];
    function append(tag) {
      text.value = "".concat(text.value).concat(text.value ? " " : "", "#").concat(tag);
    }
    async function save() {
      if (!text.value.trim()) return;
      saving.value = true;
      try {
        await rpc("feed.note.add", { text: text.value.trim() });
        pushToast("已保存", "ok");
        text.value = "";
        ui.sheet = "";
      } catch (error) {
        pushError(error);
      } finally {
        saving.value = false;
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "记一条笔记",
        subtitle: unref(item) ? "".concat(unref(item).title.slice(0, 24), " · ").concat(unref(fmtTime)(unref(flow).currentTime)) : "",
        icon: "todo",
        "max-height": "70vh",
        onClose: _cache[1] || (_cache[1] = ($event) => unref(ui).sheet = "")
      }, {
        footer: withCtx(() => [
          createElementVNode("button", {
            class: "btn-primary note__save",
            disabled: !text.value.trim() || saving.value,
            onClick: save
          }, [
            saving.value ? (openBlock(), createBlock(Icon, {
              key: 0,
              name: "loader",
              size: 14,
              class: "spin"
            })) : (openBlock(), createElementBlock("span", _hoisted_7$1, "保存笔记"))
          ], 8, _hoisted_6$1)
        ]),
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1$3, [
            withDirectives(createElementVNode(
              "textarea",
              {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => text.value = $event),
                class: "note__input",
                rows: "5",
                placeholder: "这一刻你想到什么？会带上当前播放时间一起存下来。",
                maxlength: "500"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vModelText, text.value]
            ]),
            createElementVNode("div", _hoisted_2$3, [
              createElementVNode(
                "span",
                _hoisted_3$3,
                toDisplayString(text.value.length) + "/500",
                1
                /* TEXT */
              ),
              createElementVNode("div", _hoisted_4$2, [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(tags, (tag) => {
                    return createElementVNode("button", {
                      key: tag,
                      class: "pill",
                      onClick: ($event) => append(tag)
                    }, toDisplayString(tag), 9, _hoisted_5$1);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])
            ])
          ])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["subtitle"]);
    };
  }
});
const NoteSheet = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-6929ffe3"]]);
const _hoisted_1$2 = { class: "onb" };
const _hoisted_2$2 = { class: "onb__dots" };
const _hoisted_3$2 = {
  key: "1",
  class: "onb__body"
};
const _hoisted_4$1 = { class: "plat-list" };
const _hoisted_5 = ["onClick"];
const _hoisted_6 = { class: "plat__icon" };
const _hoisted_7 = { class: "plat__text" };
const _hoisted_8 = { class: "plat__check" };
const _hoisted_9 = {
  key: "2",
  class: "onb__body"
};
const _hoisted_10 = { class: "login-options" };
const _hoisted_11 = { class: "opt__icon" };
const _hoisted_12 = { class: "opt__text" };
const _hoisted_13 = { class: "opt__icon" };
const _hoisted_14 = {
  key: "3",
  class: "onb__body"
};
const _hoisted_15 = { class: "tips" };
const _hoisted_16 = { class: "tip__icon" };
const _hoisted_17 = { class: "tip__text" };
const _hoisted_18 = { class: "theme-pick" };
const _hoisted_19 = { class: "segmented" };
const _hoisted_20 = ["disabled"];
const _hoisted_21 = { key: 1 };
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "OnboardSheet",
  setup(__props) {
    const step = ref(1);
    const platform_ = ref(flow.platform || "bilibili");
    const finishing = ref(false);
    const platforms = [
      {
        id: "bilibili",
        name: "哔哩哔哩",
        desc: "公开接口直连：热门、排行榜、搜索、弹幕、评论",
        icon: "play",
        color: "#FB7299",
        mode: "feed",
        modeLabel: "直连"
      },
      {
        id: "douyin",
        name: "抖音",
        desc: "分享链接解析播放；热榜接口受签名限制",
        icon: "flame",
        color: "#25F4EE",
        mode: "link",
        modeLabel: "链接"
      },
      {
        id: "kuaishou",
        name: "快手",
        desc: "作品链接解析播放，需要 __NS_sig3 的接口已绕过",
        icon: "bolt",
        color: "#FF6A2B",
        mode: "link",
        modeLabel: "链接"
      }
    ];
    const tips = [
      { icon: "arrowUp", title: "上下滑动 / 滚轮", desc: "切换上一个、下一个视频" },
      { icon: "heart", title: "双击中间", desc: "点赞，并在屏幕上炸一颗心" },
      { icon: "bolt", title: "长按画面", desc: "临时 2× 快进，松手恢复" },
      { icon: "sparkles", title: "顶部 AI 条", desc: "看会话在思考什么，随手追加要求" }
    ];
    const loginLabel = computed(() => platform_.value === "bilibili" ? "扫码登录 B 站" : "粘贴 Cookie 登录");
    const loginHint = computed(
      () => platform_.value === "bilibili" ? "官方 passport 扫码，10 秒完成" : "从浏览器复制 Cookie，插件会自动校验"
    );
    function goLogin() {
      ui.loginPlatform = platform_.value;
      patchSettings({ onboarded: true, lastPlatform: platform_.value }, true);
      ui.sheet = "login";
      void finish(true);
    }
    function skipLogin() {
      void finish(true);
    }
    async function finish(keepSheet = false) {
      if (finishing.value) return;
      finishing.value = true;
      patchSettings({ onboarded: true, lastPlatform: platform_.value }, true);
      if (flow.platform !== platform_.value) switchPlatform(platform_.value);
      if (!keepSheet) ui.sheet = "";
      await loadFeed(true);
      finishing.value = false;
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Teleport, { to: "body" }, [
        createElementVNode("div", _hoisted_1$2, [
          _cache[17] || (_cache[17] = createElementVNode(
            "div",
            { class: "onb__bg" },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode("div", _hoisted_2$2, [
            (openBlock(), createElementBlock(
              Fragment,
              null,
              renderList(3, (i) => {
                return createElementVNode(
                  "i",
                  {
                    key: i,
                    class: normalizeClass({ "is-on": step.value >= i })
                  },
                  null,
                  2
                  /* CLASS */
                );
              }),
              64
              /* STABLE_FRAGMENT */
            ))
          ]),
          createVNode(Transition, {
            name: "step",
            mode: "out-in"
          }, {
            default: withCtx(() => [
              step.value === 1 ? (openBlock(), createElementBlock("div", _hoisted_3$2, [
                _cache[6] || (_cache[6] = createElementVNode(
                  "div",
                  { class: "onb__brand" },
                  [
                    createElementVNode("svg", {
                      viewBox: "0 0 32 32",
                      class: "onb__logo"
                    }, [
                      createElementVNode("defs", null, [
                        createElementVNode("linearGradient", {
                          id: "onbLogo",
                          x1: "0",
                          y1: "0",
                          x2: "1",
                          y2: "1"
                        }, [
                          createElementVNode("stop", {
                            offset: "0%",
                            "stop-color": "var(--sf-flow-1)"
                          }),
                          createElementVNode("stop", {
                            offset: "100%",
                            "stop-color": "var(--sf-flow-2)"
                          })
                        ])
                      ]),
                      createElementVNode("rect", {
                        x: "1.6",
                        y: "1.6",
                        width: "28.8",
                        height: "28.8",
                        rx: "9.4",
                        fill: "none",
                        stroke: "url(#onbLogo)",
                        "stroke-width": "1.3"
                      }),
                      createElementVNode("path", {
                        d: "M13 10.6v10.8L23 16z",
                        fill: "url(#onbLogo)"
                      }),
                      createElementVNode("circle", {
                        cx: "23.4",
                        cy: "8.8",
                        r: "1.6",
                        fill: "var(--sf-flow-3)"
                      })
                    ]),
                    createElementVNode("span", { class: "onb__badge" }, "v1.0")
                  ],
                  -1
                  /* CACHED */
                )),
                _cache[7] || (_cache[7] = createElementVNode(
                  "h1",
                  { class: "onb__title" },
                  "先选一个平台",
                  -1
                  /* CACHED */
                )),
                _cache[8] || (_cache[8] = createElementVNode(
                  "p",
                  { class: "onb__sub" },
                  "三个平台可以随时切换，登录状态各自独立。",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_4$1, [
                  (openBlock(), createElementBlock(
                    Fragment,
                    null,
                    renderList(platforms, (platform) => {
                      return createElementVNode("button", {
                        key: platform.id,
                        class: normalizeClass(["plat", { "is-on": platform_.value === platform.id }]),
                        style: normalizeStyle({ "--c": platform.color }),
                        onClick: ($event) => platform_.value = platform.id
                      }, [
                        createElementVNode("span", _hoisted_6, [
                          createVNode(Icon, {
                            name: platform.icon,
                            size: 20
                          }, null, 8, ["name"])
                        ]),
                        createElementVNode("span", _hoisted_7, [
                          createElementVNode(
                            "strong",
                            null,
                            toDisplayString(platform.name),
                            1
                            /* TEXT */
                          ),
                          createElementVNode(
                            "span",
                            null,
                            toDisplayString(platform.desc),
                            1
                            /* TEXT */
                          )
                        ]),
                        createElementVNode(
                          "span",
                          {
                            class: normalizeClass(["plat__mode", "is-".concat(platform.mode)])
                          },
                          toDisplayString(platform.modeLabel),
                          3
                          /* TEXT, CLASS */
                        ),
                        createElementVNode("span", _hoisted_8, [
                          platform_.value === platform.id ? (openBlock(), createBlock(Icon, {
                            key: 0,
                            name: "check",
                            size: 12
                          })) : createCommentVNode("v-if", true)
                        ])
                      ], 14, _hoisted_5);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ]),
                createElementVNode("button", {
                  class: "onb__next btn-primary",
                  onClick: _cache[0] || (_cache[0] = ($event) => step.value = 2)
                }, [
                  _cache[5] || (_cache[5] = createTextVNode(
                    " 下一步 ",
                    -1
                    /* CACHED */
                  )),
                  createVNode(Icon, {
                    name: "chevronRight",
                    size: 15
                  })
                ]),
                _cache[9] || (_cache[9] = createElementVNode(
                  "p",
                  { class: "onb__foot" },
                  "视频来自各平台公开接口 · Cookie 只存在本机 Keystore",
                  -1
                  /* CACHED */
                ))
              ])) : step.value === 2 ? (openBlock(), createElementBlock("div", _hoisted_9, [
                _cache[11] || (_cache[11] = createElementVNode(
                  "h1",
                  { class: "onb__title" },
                  "要不要登录？",
                  -1
                  /* CACHED */
                )),
                _cache[12] || (_cache[12] = createElementVNode(
                  "p",
                  { class: "onb__sub" },
                  "不登录也能刷，只是画质会被压到 480P，顺序随机。",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_10, [
                  createElementVNode("button", {
                    class: "opt opt--primary",
                    onClick: goLogin
                  }, [
                    createElementVNode("span", _hoisted_11, [
                      createVNode(Icon, {
                        name: "qr",
                        size: 19
                      })
                    ]),
                    createElementVNode("span", _hoisted_12, [
                      createElementVNode(
                        "strong",
                        null,
                        toDisplayString(loginLabel.value),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        null,
                        toDisplayString(loginHint.value),
                        1
                        /* TEXT */
                      )
                    ]),
                    createVNode(Icon, {
                      name: "chevronRight",
                      size: 15,
                      class: "dim"
                    })
                  ]),
                  createElementVNode("button", {
                    class: "opt",
                    onClick: skipLogin
                  }, [
                    createElementVNode("span", _hoisted_13, [
                      createVNode(Icon, {
                        name: "eyeOff",
                        size: 19
                      })
                    ]),
                    _cache[10] || (_cache[10] = createElementVNode(
                      "span",
                      { class: "opt__text" },
                      [
                        createElementVNode("strong", null, "先随便看看"),
                        createElementVNode("span", null, "游客模式：低画质、随机顺序、不能点赞")
                      ],
                      -1
                      /* CACHED */
                    )),
                    createVNode(Icon, {
                      name: "chevronRight",
                      size: 15,
                      class: "dim"
                    })
                  ])
                ]),
                _cache[13] || (_cache[13] = createElementVNode(
                  "div",
                  { class: "compare" },
                  [
                    createElementVNode("div", { class: "compare__col" }, [
                      createElementVNode("span", { class: "compare__head" }, "游客"),
                      createElementVNode("span", null, "480P"),
                      createElementVNode("span", null, "随机顺序"),
                      createElementVNode("span", null, "只看不互动"),
                      createElementVNode("span", null, "评论可读")
                    ]),
                    createElementVNode("div", { class: "compare__col compare__col--on" }, [
                      createElementVNode("span", { class: "compare__head" }, "登录"),
                      createElementVNode("span", null, "720P"),
                      createElementVNode("span", null, "正常信息流"),
                      createElementVNode("span", null, "点赞 / 收藏 / 评论"),
                      createElementVNode("span", null, "弹幕更全")
                    ])
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode("button", {
                  class: "onb__next btn-ghost",
                  onClick: _cache[1] || (_cache[1] = ($event) => step.value = 3)
                }, "继续")
              ])) : (openBlock(), createElementBlock("div", _hoisted_14, [
                _cache[15] || (_cache[15] = createElementVNode(
                  "h1",
                  { class: "onb__title" },
                  "几个手势就够用了",
                  -1
                  /* CACHED */
                )),
                _cache[16] || (_cache[16] = createElementVNode(
                  "p",
                  { class: "onb__sub" },
                  "顶部那条会实时显示 AI 在做什么，点开就能追加要求。",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_15, [
                  (openBlock(), createElementBlock(
                    Fragment,
                    null,
                    renderList(tips, (tip) => {
                      return createElementVNode("div", {
                        key: tip.title,
                        class: "tip"
                      }, [
                        createElementVNode("span", _hoisted_16, [
                          createVNode(Icon, {
                            name: tip.icon,
                            size: 17
                          }, null, 8, ["name"])
                        ]),
                        createElementVNode("div", _hoisted_17, [
                          createElementVNode(
                            "strong",
                            null,
                            toDisplayString(tip.title),
                            1
                            /* TEXT */
                          ),
                          createElementVNode(
                            "span",
                            null,
                            toDisplayString(tip.desc),
                            1
                            /* TEXT */
                          )
                        ])
                      ]);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ]),
                createElementVNode("div", _hoisted_18, [
                  _cache[14] || (_cache[14] = createElementVNode(
                    "span",
                    { class: "theme-pick__label" },
                    "主题",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode("div", _hoisted_19, [
                    createElementVNode(
                      "button",
                      {
                        class: normalizeClass({ "is-on": unref(settings).theme === "auto" }),
                        onClick: _cache[2] || (_cache[2] = ($event) => unref(patchSettings)({ theme: "auto" }, true))
                      },
                      "跟随",
                      2
                      /* CLASS */
                    ),
                    createElementVNode(
                      "button",
                      {
                        class: normalizeClass({ "is-on": unref(settings).theme === "dark" }),
                        onClick: _cache[3] || (_cache[3] = ($event) => unref(patchSettings)({ theme: "dark" }, true))
                      },
                      "深色",
                      2
                      /* CLASS */
                    ),
                    createElementVNode(
                      "button",
                      {
                        class: normalizeClass({ "is-on": unref(settings).theme === "light" }),
                        onClick: _cache[4] || (_cache[4] = ($event) => unref(patchSettings)({ theme: "light" }, true))
                      },
                      "浅色",
                      2
                      /* CLASS */
                    )
                  ])
                ]),
                createElementVNode("button", {
                  class: "onb__next btn-primary",
                  disabled: finishing.value,
                  onClick: finish
                }, [
                  finishing.value ? (openBlock(), createBlock(Icon, {
                    key: 0,
                    name: "loader",
                    size: 14,
                    class: "spin"
                  })) : (openBlock(), createElementBlock("span", _hoisted_21, "开始刷"))
                ], 8, _hoisted_20),
                createElementVNode("button", {
                  class: "onb__skip",
                  onClick: finish
                }, "直接进入")
              ]))
            ]),
            _: 1
            /* STABLE */
          })
        ])
      ]);
    };
  }
});
const OnboardSheet = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-c7f3b5bd"]]);
const _hoisted_1$1 = { class: "toasts" };
const _hoisted_2$1 = { class: "toast__icon" };
const _hoisted_3$1 = { class: "toast__body" };
const _hoisted_4 = { key: 0 };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ToastHost",
  setup(__props) {
    function iconOf(kind) {
      if (kind === "ok") return "check";
      if (kind === "error") return "alert";
      return "info";
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Teleport, { to: "body" }, [
        createElementVNode("div", _hoisted_1$1, [
          createVNode(TransitionGroup, { name: "toast" }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(toasts), (toast2) => {
                  return openBlock(), createElementBlock(
                    "div",
                    {
                      key: toast2.id,
                      class: normalizeClass(["toast glass", "toast--".concat(toast2.kind)])
                    },
                    [
                      createElementVNode("span", _hoisted_2$1, [
                        createVNode(Icon, {
                          name: iconOf(toast2.kind),
                          size: 13
                        }, null, 8, ["name"])
                      ]),
                      createElementVNode("div", _hoisted_3$1, [
                        createElementVNode(
                          "strong",
                          null,
                          toDisplayString(toast2.text),
                          1
                          /* TEXT */
                        ),
                        toast2.hint ? (openBlock(), createElementBlock(
                          "span",
                          _hoisted_4,
                          toDisplayString(toast2.hint),
                          1
                          /* TEXT */
                        )) : createCommentVNode("v-if", true)
                      ])
                    ],
                    2
                    /* CLASS */
                  );
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ]),
            _: 1
            /* STABLE */
          })
        ])
      ]);
    };
  }
});
const ToastHost = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-cc42d520"]]);
const _hoisted_1 = {
  key: 5,
  class: "booterr"
};
const _hoisted_2 = { class: "booterr__text" };
const _hoisted_3 = { class: "help" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const AiHud = defineAsyncComponent(() => __vitePreload(() => import("./AiHud-fNTUfZaB.js"), true ? __vite__mapDeps([0,1,2,3,4]) : void 0, import.meta.url));
    const hudRef = ref(null);
    const help = [
      {
        title: "快捷键（外接键盘）",
        lines: ["空格 播放/暂停", "↑ ↓ 切换视频", "← → 快退/快进", "M 静音 · D 弹幕", "L 点赞 · C 评论 · S 设置 · O 悬浮窗"]
      },
      {
        title: "关于数据来源",
        lines: [
          "B 站：官方 Web 接口，热门 / 排行榜 / 搜索 / 评论 / 弹幕均可直连。",
          "抖音、快手：信息流接口需要 a_bogus / __NS_sig3 签名，插件改为「分享链接解析」，稳定且不需要登录。",
          "所有 Cookie 存在宿主 Keystore，插件进程只在请求时读取。"
        ]
      },
      {
        title: "播放不了怎么办",
        lines: [
          "直链有时效（约 25 分钟），在「更多 → 刷新取流」重新获取。",
          "提示 412 / 403 时先在「登录」里补齐 Cookie。",
          "网络诊断里能看到每个请求的状态码与耗时。"
        ]
      }
    ];
    let stopPoll = null;
    let stopStream = null;
    let stopEvents = null;
    let removeBack = null;
    let hideTimer = null;
    let tickTimer = null;
    function resetChrome() {
      ui.showChrome = true;
      if (hideTimer) window.clearTimeout(hideTimer);
      if (!settings.autoHideChrome) return;
      if (!flow.playing) return;
      hideTimer = window.setTimeout(() => {
        if (!ui.aiExpanded && !ui.sheet) ui.showChrome = false;
      }, settings.chromeDelay * 1e3);
    }
    function openLogin() {
      ui.loginPlatform = flow.platform;
      ui.sheet = "login";
    }
    async function saveVideo() {
      const item = currentItem.value;
      if (!item) return;
      pushToast("开始下载…", "info");
      try {
        const result = await rpc("tools.saveVideo", { platform: item.platform, id: item.id });
        pushToast("已保存到 ".concat(result.path), "ok");
      } catch (error) {
        pushError(error);
      }
    }
    function bootTheme() {
      applyTheme(window.__sfHostTheme || "dark");
    }
    let booting = false;
    function withTimeout(promise, ms) {
      return new Promise((resolve) => {
        let done = false;
        const timer = window.setTimeout(() => {
          if (done) return;
          done = true;
          resolve(null);
        }, ms);
        promise.then(
          (value) => {
            if (done) return;
            done = true;
            window.clearTimeout(timer);
            resolve(value);
          },
          () => {
            if (done) return;
            done = true;
            window.clearTimeout(timer);
            resolve(null);
          }
        );
      });
    }
    async function boot() {
      var _a;
      if (booting) return;
      booting = true;
      flow.booting = true;
      flow.bootError = "";
      bootTheme();
      try {
        const context = await withTimeout(window.aicode.context(), 2500);
        if (context && "theme" in context) {
          window.__sfHostTheme = context.theme || "dark";
          bootTheme();
        }
      } catch (e) {
      }
      const data = await withTimeout(
        rpc("state.load"),
        7e3
      );
      if (!data) {
        flow.booting = false;
        flow.bootError = "插件运行时没有响应";
        booting = false;
        return;
      }
      try {
        if (data.state && data.state.settings) Object.assign(settings, data.state.settings);
        if (data.statuses) flow.statuses = data.statuses;
        flow.platform = settings.lastPlatform || "bilibili";
        flow.muted = settings.muted;
        flow.rate = settings.playbackRate;
        bootTheme();
        document.documentElement.dataset.stream = settings.aiStreamSpeed;
        const meta = await withTimeout(rpc("feed.channels"), 4e3);
        if (meta && meta.channels) {
          flow.channels = __spreadValues({
            bilibili: [],
            douyin: [],
            kuaishou: []
          }, meta.channels);
        }
        const list = flow.channels[flow.platform] || [];
        flow.channel = settings.channelByPlatform[flow.platform] || ((_a = list[0]) == null ? void 0 : _a.id) || "popular";
        flow.booting = false;
        if (!settings.onboarded) {
          ui.sheet = "onboard";
          booting = false;
          return;
        }
        await loadFeed(true);
        await restoreResume(data.state ? data.state.resume : null);
      } catch (error) {
        pushError(error, "初始化失败");
        flow.bootError = normalizeError(error).message || "初始化失败";
      } finally {
        flow.booting = false;
        booting = false;
      }
    }
    async function retryBoot() {
      flow.bootError = "";
      await boot();
    }
    async function restoreResume(resume) {
      if (!resume || settings.resumeMode === "off") return;
      try {
        if (resume.platform !== flow.platform) {
          flow.platform = resume.platform;
          flow.channel = resume.channel || flow.channel;
          await loadFeed(true);
        }
        const found = flow.items.findIndex(
          (item) => item.id === resume.item.id && item.platform === resume.platform
        );
        if (found >= 0) {
          if (found === 0) {
            await selectIndex(0, { keepPosition: resume.position });
          } else {
            await selectIndex(found, { keepPosition: resume.position });
          }
        } else {
          flow.items = [resume.item, ...flow.items];
          await selectIndex(0, { keepPosition: resume.position });
        }
        flow.resumeHint = "已续播 · 上次看到 ".concat(fmtTime(resume.position));
        window.setTimeout(() => flow.resumeHint = "", 4600);
      } catch (e) {
      }
    }
    function onKey(event) {
      const target = event.target;
      if (target && /INPUT|TEXTAREA/.test(target.tagName)) return;
      const key = event.key.toLowerCase();
      if (key === " " || key === "spacebar") {
        event.preventDefault();
        void togglePlay();
        return;
      }
      if (key === "arrowdown" || key === "j") {
        event.preventDefault();
        nextVideo();
      } else if (key === "arrowup" || key === "k") {
        event.preventDefault();
        prevVideo();
      } else if (key === "arrowleft") {
        seekBy(-settings.seekStep);
      } else if (key === "arrowright") {
        seekBy(settings.seekStep);
      } else if (key === "m") {
        flow.muted = !flow.muted;
        patchSettings({ muted: flow.muted }, true);
      } else if (key === "d") {
        toggleDanmaku();
      } else if (key === "l") {
        void toggleLike();
      } else if (key === "c") {
        ui.sheet = "comments";
      } else if (key === "s") {
        ui.sheet = "settings";
      } else if (key === "o") {
        void rpc("overlay.open", { width: 216, height: 168 }).catch(() => pushToast("悬浮窗打不开，检查浮层权限", "error"));
      } else if (key === "f") {
        ui.immersive = !ui.immersive;
      } else if (key === "?") {
        ui.sheet = "info";
      } else if (key === "escape") {
        if (ui.sheet) ui.sheet = "";
        else if (ui.immersive) ui.immersive = false;
      }
    }
    function onVisibility() {
      var _a;
      if (document.hidden) {
        (_a = videoEl.value) == null ? void 0 : _a.pause();
        void flushProgress();
      } else {
        void saveProgress(200);
      }
    }
    onMounted(async () => {
      await boot();
      if (new URLSearchParams(location.search).has("debug")) {
        window.__sf = { ui, flow, settings, ai: null };
      }
      stopStream = startStreaming();
      stopPoll = startPolling();
      stopEvents = bindAiEvents();
      setPollInterval(settings.aiPollMs);
      void refreshAi(true);
      void refreshAuth();
      resetChrome();
      window.addEventListener("keydown", onKey);
      document.addEventListener("visibilitychange", onVisibility);
      document.addEventListener("pointerdown", resetChrome, { passive: true });
      tickTimer = window.setInterval(() => {
        if (flow.playing) flow.watchedSeconds += 0;
      }, 1e3);
      try {
        removeBack = await window.aicode.ui.onBack(() => {
          if (ui.sheet) {
            ui.sheet = "";
            return true;
          }
          if (ui.immersive) {
            ui.immersive = false;
            return true;
          }
          return false;
        });
      } catch (e) {
      }
      try {
        window.aicode.events.on((event) => {
          var _a;
          if (event.name === "ui.lifecycle") {
            const payload = event.payload;
            if (payload && payload.visible === false) {
              (_a = videoEl.value) == null ? void 0 : _a.pause();
              void flushProgress();
            }
          }
        });
      } catch (e) {
      }
    });
    onBeforeUnmount(() => {
      stopPoll == null ? void 0 : stopPoll();
      stopStream == null ? void 0 : stopStream();
      stopEvents == null ? void 0 : stopEvents();
      removeBack == null ? void 0 : removeBack();
      if (hideTimer) window.clearTimeout(hideTimer);
      if (tickTimer) window.clearInterval(tickTimer);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
      void flushProgress();
    });
    watch(
      () => settings.aiStreamSpeed,
      (value) => document.documentElement.dataset.stream = value
    );
    watch(
      () => settings.aiPollMs,
      (value) => setPollInterval(value)
    );
    watch(
      () => flow.playing,
      (value) => {
        if (value) resetChrome();
        else ui.showChrome = true;
      }
    );
    watch(
      () => ui.sheet,
      (value) => {
        if (value) ui.showChrome = true;
      }
    );
    watch(
      () => ui.aiExpanded,
      (value) => {
        if (!value && hudRef.value) hudRef.value.collapse();
      }
    );
    watch(
      () => settings.muted,
      (value) => {
        flow.muted = value;
      }
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["app", { "app--compact": unref(settings).compact, "has-booterr": Boolean(unref(flow).bootError) }])
        },
        [
          createVNode(StageView, {
            onPaste: _cache[0] || (_cache[0] = ($event) => unref(ui).sheet = "search")
          }),
          unref(flow).booted && !unref(ui).immersive ? (openBlock(), createBlock(TopBar, {
            key: 0,
            onSettings: _cache[1] || (_cache[1] = ($event) => unref(ui).sheet = "settings"),
            onLogin: openLogin,
            onSearch: _cache[2] || (_cache[2] = ($event) => unref(ui).sheet = "search")
          })) : createCommentVNode("v-if", true),
          unref(flow).booted && unref(settings).aiHud && !unref(ui).immersive ? (openBlock(), createBlock(
            unref(AiHud),
            {
              key: 1,
              ref_key: "hudRef",
              ref: hudRef
            },
            null,
            512
            /* NEED_PATCH */
          )) : createCommentVNode("v-if", true),
          unref(flow).booted ? (openBlock(), createBlock(SideRail, {
            key: 2,
            onMore: _cache[3] || (_cache[3] = ($event) => unref(ui).sheet = "quick")
          })) : createCommentVNode("v-if", true),
          unref(flow).booted && !unref(ui).immersive ? (openBlock(), createBlock(BottomInfo, {
            key: 3,
            onMore: _cache[4] || (_cache[4] = ($event) => unref(ui).sheet = "quick"),
            onQuality: _cache[5] || (_cache[5] = ($event) => unref(ui).sheet = "settings"),
            onNote: _cache[6] || (_cache[6] = ($event) => unref(ui).sheet = "note"),
            onSave: saveVideo
          })) : createCommentVNode("v-if", true),
          unref(ui).immersive ? (openBlock(), createElementBlock("button", {
            key: 4,
            class: "exit-immersive glass",
            onClick: _cache[7] || (_cache[7] = ($event) => unref(ui).immersive = false)
          }, [
            createVNode(Icon, {
              name: "minimize",
              size: 16
            })
          ])) : createCommentVNode("v-if", true),
          unref(flow).bootError ? (openBlock(), createElementBlock("div", _hoisted_1, [
            createVNode(Icon, {
              name: "alert",
              size: 14
            }),
            createElementVNode("div", _hoisted_2, [
              createElementVNode(
                "strong",
                null,
                toDisplayString(unref(flow).bootError),
                1
                /* TEXT */
              ),
              _cache[9] || (_cache[9] = createElementVNode(
                "span",
                null,
                "视频列表没加载出来，可用功能不受影响。",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("button", {
              class: "booterr__retry",
              onClick: retryBoot
            }, "重试")
          ])) : createCommentVNode("v-if", true),
          unref(ui).sheet === "comments" ? (openBlock(), createBlock(CommentSheet, { key: 6 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "settings" ? (openBlock(), createBlock(SettingsSheet, { key: 7 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "login" ? (openBlock(), createBlock(LoginSheet, { key: 8 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "search" ? (openBlock(), createBlock(SearchSheet, { key: 9 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "quick" ? (openBlock(), createBlock(QuickSheet, { key: 10 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "history" ? (openBlock(), createBlock(HistorySheet, { key: 11 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "diag" ? (openBlock(), createBlock(DiagSheet, { key: 12 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "note" ? (openBlock(), createBlock(NoteSheet, { key: 13 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "onboard" ? (openBlock(), createBlock(OnboardSheet, { key: 14 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "info" ? (openBlock(), createBlock(SheetShell, {
            key: 15,
            title: "说明",
            icon: "info",
            "max-height": "80vh",
            onClose: _cache[8] || (_cache[8] = ($event) => unref(ui).sheet = "")
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_3, [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(help, (section) => {
                    return createElementVNode("section", {
                      key: section.title,
                      class: "help__section"
                    }, [
                      createElementVNode(
                        "h3",
                        null,
                        toDisplayString(section.title),
                        1
                        /* TEXT */
                      ),
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(section.lines, (line) => {
                          return openBlock(), createElementBlock(
                            "p",
                            { key: line },
                            toDisplayString(line),
                            1
                            /* TEXT */
                          );
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ]);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])
            ]),
            _: 1
            /* STABLE */
          })) : createCommentVNode("v-if", true),
          createVNode(ToastHost)
        ],
        2
        /* CLASS */
      );
    };
  }
});
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3dc644bd"]]);
function showFatal(error) {
  const text = error instanceof Error ? error.stack || error.message : String(error);
  const box = document.getElementById("boot-error");
  if (!box) {
    const panel = document.createElement("div");
    panel.setAttribute("id", "sf-fatal");
    panel.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;background:#0a0b11;color:#fca5a5;font:11px/1.6 ui-monospace,monospace;padding:18px;overflow:auto;white-space:pre-wrap;word-break:break-all";
    panel.textContent = "流光启动失败\n\n" + text + "\n\n把这段信息发给开发者即可定位。";
    document.body.appendChild(panel);
    const boot = document.getElementById("boot");
    if (boot) boot.remove();
    return;
  }
  box.style.display = "block";
  box.textContent += "✕ " + text + "\n";
  const hint = document.getElementById("boot-hint");
  if (hint) hint.textContent = "页面脚本执行出错。把上面的信息发给开发者即可定位。";
}
try {
  const app = createApp(App);
  app.config.errorHandler = (error) => {
    console.error(error);
    showFatal(error);
  };
  if (window.AicodeUI) {
    try {
      app.use(window.AicodeUI);
    } catch (e) {
    }
  }
  app.mount("#app");
  requestAnimationFrame(() => {
    const root = document.getElementById("app");
    const boot = document.getElementById("boot");
    if (root && root.childElementCount > 0 && boot) boot.remove();
  });
} catch (error) {
  showFatal(error);
}
export {
  ai as a,
  sendToAi as b,
  pushToast as c,
  focusSession as f,
  markdown as m,
  patchSettings as p,
  resolveApproval as r,
  settings as s,
  ui as u
};
