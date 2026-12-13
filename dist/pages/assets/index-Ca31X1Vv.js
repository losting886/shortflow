const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./AiHud-BxbKvwIh.js","./_aicode-vue-global-Dh-2zMaD.js","./defaults-AJb0l3Y9.js","./defaults-DFQPOfay.css","./AiHud-Cj9rMoyG.css","./CommentSheet-Ltj4KgmX.js","./CommentSheet-v39qudoG.css","./SettingsSheet-D2P1Ev4r.js","./SettingsSheet-C4-WTePm.css","./LoginSheet-C12VS5KL.js","./LoginSheet-C_r44inl.css","./SearchSheet-e567mh4D.js","./SearchSheet-BgB8Zqr7.css","./QuickSheet-CxlHDN84.js","./QuickSheet-CSdGQ3R_.css","./HistorySheet-RY4jAg2Z.js","./HistorySheet-CX7kWLOQ.css","./DiagSheet-BhjgpjwX.js","./DiagSheet-BaEe-hur.css","./NoteSheet-OTSp1DY9.js","./NoteSheet-BFkuR4DH.css","./OnboardSheet-B8Vq7Fr8.js","./OnboardSheet-CVwAdVVu.css"])))=>i.map(i=>d[i]);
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
import { r as reactive, s as shallowRef, l as computed, d as defineComponent, a as ref, o as onMounted, m as onBeforeUnmount, b as openBlock, c as createElementBlock, F as Fragment, i as renderList, n as normalizeStyle, u as unref, t as toDisplayString, w as watch, p as withModifiers, q as createCommentVNode, e as createElementVNode, h as createVNode, T as Transition, v as withCtx, j as normalizeClass, x as createBlock, f as createStaticVNode, g as createTextVNode, y as Teleport, z as renderSlot, A as TransitionGroup, B as defineAsyncComponent, k as createApp } from "./_aicode-vue-global-Dh-2zMaD.js";
import { D as DEFAULT_SETTINGS, _ as _export_sfc, I as Icon } from "./defaults-AJb0l3Y9.js";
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
    const result = await rpc("feed.play", {
      item,
      quality: settings.quality
    });
    flow.play = result.play;
    flow.guest = result.guest;
    flow.duration = item.duration;
    if (flow.danmakuOn) void loadDanmaku();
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
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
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
const DanmakuLayer = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-2b6f54dc"]]);
const _hoisted_1$6 = ["src"];
const _hoisted_2$6 = {
  key: 1,
  class: "poster-veil"
};
const _hoisted_3$6 = ["poster", "muted", "loop", "src"];
const _hoisted_4$5 = {
  key: 2,
  class: "poster-hint"
};
const _hoisted_5$4 = { class: "poster-hint__play" };
const _hoisted_6$4 = { class: "poster-hint__text" };
const _hoisted_7$4 = { class: "flash__disc" };
const _hoisted_8$4 = {
  key: 0,
  class: "flash__text"
};
const _hoisted_9$3 = {
  key: 1,
  class: "flash__text"
};
const _hoisted_10$2 = {
  key: 2,
  class: "center-state"
};
const _hoisted_11$2 = { class: "center-state__sub" };
const _hoisted_12$2 = {
  key: 3,
  class: "center-state center-state--card"
};
const _hoisted_13$2 = { class: "err-badge" };
const _hoisted_14$2 = { class: "center-state__text" };
const _hoisted_15$2 = {
  key: 4,
  class: "center-state center-state--card"
};
const _hoisted_16$2 = { class: "err-badge" };
const _hoisted_17$2 = { class: "center-state__text" };
const _hoisted_18$1 = { class: "center-state__actions" };
const _hoisted_19$1 = {
  key: 0,
  class: "resume-pill glass"
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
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
                    }, null, 40, _hoisted_1$6)) : createCommentVNode("v-if", true),
                    ((_b2 = unref(item)) == null ? void 0 : _b2.cover) ? (openBlock(), createElementBlock("div", _hoisted_2$6)) : createCommentVNode("v-if", true),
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
                    }, null, 42, _hoisted_3$6),
                    !unref(flow).playing && !unref(flow).playLoading && !unref(flow).playError ? (openBlock(), createElementBlock("div", _hoisted_4$5, [
                      createElementVNode("span", _hoisted_5$4, [
                        createVNode(Icon, {
                          name: "play",
                          size: 26
                        })
                      ]),
                      createElementVNode(
                        "span",
                        _hoisted_6$4,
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
                  createElementVNode("div", _hoisted_7$4, [
                    createVNode(Icon, {
                      name: flashIcon.value,
                      size: 34
                    }, null, 8, ["name"]),
                    unref(ui).gestureFlash === "speed" ? (openBlock(), createElementBlock("span", _hoisted_8$4, "2× 快进中")) : unref(ui).gestureFlash === "like" ? (openBlock(), createElementBlock("span", _hoisted_9$3, "已点赞")) : createCommentVNode("v-if", true)
                  ])
                ],
                2
                /* CLASS */
              )) : createCommentVNode("v-if", true)
            ]),
            _: 1
            /* STABLE */
          }),
          unref(flow).playLoading ? (openBlock(), createElementBlock("div", _hoisted_10$2, [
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
              _hoisted_11$2,
              toDisplayString((_b = unref(item)) == null ? void 0 : _b.title),
              1
              /* TEXT */
            )
          ])) : unref(flow).playError ? (openBlock(), createElementBlock("div", _hoisted_12$2, [
            createElementVNode("div", _hoisted_13$2, [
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
              _hoisted_14$2,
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
          ])) : !unref(flow).items.length && !unref(flow).loading ? (openBlock(), createElementBlock("div", _hoisted_15$2, [
            createElementVNode("div", _hoisted_16$2, [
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
              _hoisted_17$2,
              toDisplayString(unref(flow).notes[0] || unref(flow).error || "换一个频道，或粘贴一个视频链接。"),
              1
              /* TEXT */
            ),
            createElementVNode("div", _hoisted_18$1, [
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
              unref(flow).resumeHint ? (openBlock(), createElementBlock("div", _hoisted_19$1, [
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
const StageView = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-11919788"]]);
const _hoisted_1$5 = { class: "top__left glass" };
const _hoisted_2$5 = { class: "source__plat" };
const _hoisted_3$5 = { class: "source__channel" };
const _hoisted_4$4 = { class: "top__right glass" };
const _hoisted_5$3 = ["src"];
const _hoisted_6$3 = { key: 1 };
const _hoisted_7$3 = {
  key: 2,
  class: "avatar__badge"
};
const _hoisted_8$3 = {
  key: 0,
  class: "menu"
};
const _hoisted_9$2 = { class: "menu__panel glass" };
const _hoisted_10$1 = { class: "menu__segment" };
const _hoisted_11$1 = ["onClick"];
const _hoisted_12$1 = { class: "menu__title" };
const _hoisted_13$1 = ["onClick"];
const _hoisted_14$1 = { class: "menu__row-main" };
const _hoisted_15$1 = { class: "menu__row-name" };
const _hoisted_16$1 = { class: "menu__row-hint" };
const _hoisted_17$1 = { class: "menu__foot" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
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
          createElementVNode("div", _hoisted_1$5, [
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
                _hoisted_2$5,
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
                _hoisted_3$5,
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
          createElementVNode("div", _hoisted_4$4, [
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
                }, null, 8, _hoisted_5$3)) : (openBlock(), createElementBlock(
                  "span",
                  _hoisted_6$3,
                  toDisplayString(avatarText.value),
                  1
                  /* TEXT */
                )),
                ((_e = unref(flow).statuses[unref(flow).platform]) == null ? void 0 : _e.loggedIn) ? (openBlock(), createElementBlock("i", _hoisted_7$3)) : createCommentVNode("v-if", true)
              ],
              2
              /* CLASS */
            )
          ]),
          createVNode(Transition, { name: "drop" }, {
            default: withCtx(() => [
              menu.value ? (openBlock(), createElementBlock("div", _hoisted_8$3, [
                createElementVNode("button", {
                  class: "menu__backdrop",
                  "aria-label": "关闭",
                  onClick: _cache[4] || (_cache[4] = ($event) => menu.value = false)
                }),
                createElementVNode("div", _hoisted_9$2, [
                  createElementVNode("div", _hoisted_10$1, [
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
                        ], 10, _hoisted_11$1);
                      }),
                      64
                      /* STABLE_FRAGMENT */
                    ))
                  ]),
                  createElementVNode(
                    "p",
                    _hoisted_12$1,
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
                        createElementVNode("span", _hoisted_14$1, [
                          createElementVNode(
                            "span",
                            _hoisted_15$1,
                            toDisplayString(channel.name),
                            1
                            /* TEXT */
                          ),
                          createElementVNode(
                            "span",
                            _hoisted_16$1,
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
                      ], 10, _hoisted_13$1);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  )),
                  createElementVNode("div", _hoisted_17$1, [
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
const TopBar = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-23d90627"]]);
const _hoisted_1$4 = { class: "rail__count num" };
const _hoisted_2$4 = { class: "rail__count num" };
const _hoisted_3$4 = { class: "rail__disc" };
const _hoisted_4$3 = { class: "rail__count num" };
const _hoisted_5$2 = { class: "rail__disc" };
const _hoisted_6$2 = { class: "rail__count num" };
const _hoisted_7$2 = { class: "rail__disc" };
const _hoisted_8$2 = { class: "rail__disc" };
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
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
                _hoisted_1$4,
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
                _hoisted_2$4,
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
              createElementVNode("span", _hoisted_3$4, [
                createVNode(Icon, {
                  name: "coin",
                  size: 21
                })
              ]),
              createElementVNode(
                "span",
                _hoisted_4$3,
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
            createElementVNode("span", _hoisted_5$2, [
              createVNode(Icon, {
                name: "comment",
                size: 21
              })
            ]),
            createElementVNode(
              "span",
              _hoisted_6$2,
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
            createElementVNode("span", _hoisted_7$2, [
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
            createElementVNode("span", _hoisted_8$2, [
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
const SideRail = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-a607ae83"]]);
const _hoisted_1$3 = { class: "scrub__track" };
const _hoisted_2$3 = { class: "scrub__time" };
const _hoisted_3$3 = { class: "num" };
const _hoisted_4$2 = { class: "num dim" };
const _hoisted_5$1 = { class: "author" };
const _hoisted_6$1 = { class: "author__avatar" };
const _hoisted_7$1 = ["src"];
const _hoisted_8$1 = { key: 1 };
const _hoisted_9$1 = { class: "author__meta" };
const _hoisted_10 = { class: "author__name" };
const _hoisted_11 = {
  key: 0,
  class: "author__badge"
};
const _hoisted_12 = { class: "author__sub" };
const _hoisted_13 = {
  key: 0,
  class: "dot-sep"
};
const _hoisted_14 = {
  key: 1,
  class: "num"
};
const _hoisted_15 = { class: "author__tools" };
const _hoisted_16 = { class: "num" };
const _hoisted_17 = {
  key: 0,
  class: "title__more"
};
const _hoisted_18 = {
  key: 1,
  class: "desc"
};
const _hoisted_19 = { class: "tags" };
const _hoisted_20 = {
  key: 1,
  class: "tag tag--soft"
};
const _hoisted_21 = {
  key: 2,
  class: "tag tag--index num"
};
const _hoisted_22 = { class: "actions" };
const _hoisted_23 = {
  key: 2,
  class: "notes"
};
const _hoisted_24 = { class: "ellipsis" };
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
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
              createElementVNode("div", _hoisted_1$3, [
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
              createElementVNode("div", _hoisted_2$3, [
                createElementVNode(
                  "span",
                  _hoisted_3$3,
                  toDisplayString(unref(fmtTime)(unref(flow).currentTime)),
                  1
                  /* TEXT */
                ),
                createElementVNode(
                  "span",
                  _hoisted_4$2,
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
          createElementVNode("div", _hoisted_5$1, [
            createElementVNode("div", _hoisted_6$1, [
              ((_b = unref(item)) == null ? void 0 : _b.avatar) ? (openBlock(), createElementBlock("img", {
                key: 0,
                src: unref(item).avatar,
                alt: "",
                onError: hideAvatar
              }, null, 40, _hoisted_7$1)) : (openBlock(), createElementBlock(
                "span",
                _hoisted_8$1,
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
            createElementVNode("div", _hoisted_9$1, [
              createElementVNode("div", _hoisted_10, [
                createElementVNode(
                  "strong",
                  null,
                  toDisplayString(((_d = unref(item)) == null ? void 0 : _d.author) || "未知作者"),
                  1
                  /* TEXT */
                ),
                ((_e = unref(item)) == null ? void 0 : _e.platform) === "bilibili" ? (openBlock(), createElementBlock("span", _hoisted_11, [
                  createVNode(Icon, {
                    name: "check",
                    size: 9
                  })
                ])) : createCommentVNode("v-if", true)
              ]),
              createElementVNode("div", _hoisted_12, [
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(unref(item) ? unref(timeAgo)(unref(item).publishedAt || 0) : ""),
                  1
                  /* TEXT */
                ),
                unref(settings).showStats && unref(item) ? (openBlock(), createElementBlock("span", _hoisted_13, "·")) : createCommentVNode("v-if", true),
                unref(settings).showStats && unref(item) ? (openBlock(), createElementBlock(
                  "span",
                  _hoisted_14,
                  toDisplayString(unref(fmtCount)(unref(item).stats.view)) + " 播放",
                  1
                  /* TEXT */
                )) : createCommentVNode("v-if", true)
              ])
            ]),
            createElementVNode("div", _hoisted_15, [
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
                  _hoisted_16,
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
                _hoisted_17,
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
            _hoisted_18,
            toDisplayString(unref(item).desc),
            1
            /* TEXT */
          )) : createCommentVNode("v-if", true),
          createCommentVNode(" 标签与操作 "),
          createElementVNode("div", _hoisted_19, [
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
              _hoisted_20,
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
              _hoisted_21,
              toDisplayString(unref(flow).index + 1) + " / " + toDisplayString(unref(flow).items.length) + toDisplayString(unref(flow).next ? "+" : ""),
              1
              /* TEXT */
            )) : createCommentVNode("v-if", true)
          ]),
          createElementVNode("div", _hoisted_22, [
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
          unref(flow).notes.length ? (openBlock(), createElementBlock("div", _hoisted_23, [
            createVNode(Icon, {
              name: "info",
              size: 11
            }),
            createElementVNode(
              "span",
              _hoisted_24,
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
const BottomInfo = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-1c99e9e3"]]);
const _hoisted_1$2 = { class: "sheet-root" };
const _hoisted_2$2 = { class: "sheet__head" };
const _hoisted_3$2 = { class: "sheet__title" };
const _hoisted_4$1 = {
  key: 0,
  class: "sheet__icon"
};
const _hoisted_5 = { class: "sheet__title-text" };
const _hoisted_6 = { key: 0 };
const _hoisted_7 = { class: "sheet__actions" };
const _hoisted_8 = { class: "sheet__body hide-scroll" };
const _hoisted_9 = {
  key: 0,
  class: "sheet__foot"
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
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
        createElementVNode("div", _hoisted_1$2, [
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
              createElementVNode("header", _hoisted_2$2, [
                createElementVNode("div", _hoisted_3$2, [
                  __props.icon ? (openBlock(), createElementBlock("span", _hoisted_4$1, [
                    createVNode(Icon, {
                      name: __props.icon,
                      size: 16
                    }, null, 8, ["name"])
                  ])) : createCommentVNode("v-if", true),
                  createElementVNode("div", _hoisted_5, [
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(__props.title),
                      1
                      /* TEXT */
                    ),
                    __props.subtitle ? (openBlock(), createElementBlock(
                      "span",
                      _hoisted_6,
                      toDisplayString(__props.subtitle),
                      1
                      /* TEXT */
                    )) : createCommentVNode("v-if", true)
                  ])
                ]),
                createElementVNode("div", _hoisted_7, [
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
              createElementVNode("div", _hoisted_8, [
                renderSlot(_ctx.$slots, "default", {}, void 0, true)
              ]),
              _ctx.$slots.footer ? (openBlock(), createElementBlock("footer", _hoisted_9, [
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
const SheetShell = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-41bca5b5"]]);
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
const _hoisted_1 = {
  key: 5,
  class: "booterr"
};
const _hoisted_2 = { class: "booterr__text" };
const _hoisted_3 = { class: "help" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const AiHud = defineAsyncComponent(() => __vitePreload(() => import("./AiHud-BxbKvwIh.js"), true ? __vite__mapDeps([0,1,2,3,4]) : void 0, import.meta.url));
    const CommentSheet = defineAsyncComponent(() => __vitePreload(() => import("./CommentSheet-Ltj4KgmX.js"), true ? __vite__mapDeps([5,1,2,3,6]) : void 0, import.meta.url));
    const SettingsSheet = defineAsyncComponent(() => __vitePreload(() => import("./SettingsSheet-D2P1Ev4r.js"), true ? __vite__mapDeps([7,1,2,3,8]) : void 0, import.meta.url));
    const LoginSheet = defineAsyncComponent(() => __vitePreload(() => import("./LoginSheet-C12VS5KL.js"), true ? __vite__mapDeps([9,1,2,3,10]) : void 0, import.meta.url));
    const SearchSheet = defineAsyncComponent(() => __vitePreload(() => import("./SearchSheet-e567mh4D.js"), true ? __vite__mapDeps([11,1,2,3,12]) : void 0, import.meta.url));
    const QuickSheet = defineAsyncComponent(() => __vitePreload(() => import("./QuickSheet-CxlHDN84.js"), true ? __vite__mapDeps([13,1,2,3,14]) : void 0, import.meta.url));
    const HistorySheet = defineAsyncComponent(() => __vitePreload(() => import("./HistorySheet-RY4jAg2Z.js"), true ? __vite__mapDeps([15,1,2,3,16]) : void 0, import.meta.url));
    const DiagSheet = defineAsyncComponent(() => __vitePreload(() => import("./DiagSheet-BhjgpjwX.js"), true ? __vite__mapDeps([17,1,2,3,18]) : void 0, import.meta.url));
    const NoteSheet = defineAsyncComponent(() => __vitePreload(() => import("./NoteSheet-OTSp1DY9.js"), true ? __vite__mapDeps([19,1,2,3,20]) : void 0, import.meta.url));
    const OnboardSheet = defineAsyncComponent(() => __vitePreload(() => import("./OnboardSheet-B8Vq7Fr8.js"), true ? __vite__mapDeps([21,1,2,3,22]) : void 0, import.meta.url));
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
          unref(ui).sheet === "comments" ? (openBlock(), createBlock(unref(CommentSheet), { key: 6 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "settings" ? (openBlock(), createBlock(unref(SettingsSheet), { key: 7 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "login" ? (openBlock(), createBlock(unref(LoginSheet), { key: 8 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "search" ? (openBlock(), createBlock(unref(SearchSheet), { key: 9 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "quick" ? (openBlock(), createBlock(unref(QuickSheet), { key: 10 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "history" ? (openBlock(), createBlock(unref(HistorySheet), { key: 11 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "diag" ? (openBlock(), createBlock(unref(DiagSheet), { key: 12 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "note" ? (openBlock(), createBlock(unref(NoteSheet), { key: 13 })) : createCommentVNode("v-if", true),
          unref(ui).sheet === "onboard" ? (openBlock(), createBlock(unref(OnboardSheet), { key: 14 })) : createCommentVNode("v-if", true),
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
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-56af49dc"]]);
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
  runSearch as A,
  playSearchItem as B,
  currentItem as C,
  setQuality as D,
  toggleDanmaku as E,
  openOverlay as F,
  shareCurrent as G,
  toggleFav as H,
  playCurrent as I,
  loadHistory as J,
  nextVideo as K,
  refreshAi as L,
  saveProgress as M,
  historyState as N,
  clearHistory as O,
  switchPlatform as P,
  loadFeed as Q,
  SheetShell as S,
  ai as a,
  sendToAi as b,
  pushToast as c,
  commentsState as d,
  flow as e,
  focusSession as f,
  fmtCount as g,
  authed as h,
  sendComment as i,
  rpc as j,
  pushError as k,
  loadComments as l,
  markdown as m,
  refreshAuth as n,
  normalizeError as o,
  patchSettings as p,
  submitCookie as q,
  resolveApproval as r,
  settings as s,
  timeAgo as t,
  ui as u,
  readCookieFromClipboard as v,
  logout as w,
  searchState as x,
  fmtTime as y,
  resolveAndPlay as z
};
