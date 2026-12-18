var __defProp = Object.defineProperty;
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
import { d as defineComponent, h as computed, a as openBlock, c as createElementBlock, F as Fragment, i as renderList, _ as _export_sfc, s as reactive, G as shallowRef, f as createElementVNode, b as createVNode, t as toDisplayString, j as createCommentVNode, n as normalizeClass, u as unref, q as normalizeStyle, g as createBlock, l as createTextVNode } from "./_plugin-vue_export-helper-B_Li4dLD.js";
const ICONS = {
  home: { paths: ["M4 11.2L12 4.6l8 6.6v7.4a1.4 1.4 0 0 1-1.4 1.4h-3.8v-6H9.2v6H5.4A1.4 1.4 0 0 1 4 18.6z"] },
  thumbUp: { paths: ["M7.2 11.2v8.6H4.4v-8.6z", "M7.2 11.2L11 4.6a1.9 1.9 0 0 1 1.9 1.9v3.3h4.6a1.9 1.9 0 0 1 1.9 2.2l-1.1 5.7a2 2 0 0 1-2 1.6H7.2"] },
  thumbDown: { paths: ["M7.2 12.8V4.2H4.4v8.6z", "M7.2 12.8l3.8 6.6a1.9 1.9 0 0 0 1.9-1.9v-3.3h4.6a1.9 1.9 0 0 0 1.9-2.2l-1.1-5.7a2 2 0 0 0-2-1.6H7.2"] },
  moreVertical: { paths: [], dots: [[12, 6], [12, 12], [12, 18]] },
  playCircle: { paths: ["M12 4.2a7.8 7.8 0 1 0 0 15.6 7.8 7.8 0 0 0 0-15.6z", "M10.2 8.8l4.8 3.2-4.8 3.2z"] },
  tv: { paths: ["M4.4 6.6h15.2v10.8H4.4z", "M8 20.4h8M12 17.4v3"] },
  bookmark: { paths: ["M7 4.4h10v15.2L12 16l-5 3.6z"] },
  smile: { paths: ["M12 4.2a7.8 7.8 0 1 0 0 15.6 7.8 7.8 0 0 0 0-15.6z", "M8.8 14.2a4 4 0 0 0 6.4 0"], dots: [[9.2, 10], [14.8, 10]] },
  image: { paths: ["M4.5 5.5h15v13h-15z", "M4.8 15.6l4.1-4 3.4 3.2 2.6-2.4 4.4 4", "M15.8 9.2a1.1 1.1 0 1 1 0 .1"] },
  sort: { paths: ["M8 5.5v13M5.2 8.3L8 5.5l2.8 2.8", "M16 18.5v-13M13.2 15.7L16 18.5l2.8-2.8"] },
  pin: { paths: ["M9.2 4.8h5.6l-.8 5 3 2.8v1.6H7v-1.6l3-2.8z", "M12 14.2v5.2"] },
  reply: { paths: ["M9.2 8.2L4.8 12l4.4 3.8", "M5.2 12h8.2a5 5 0 0 1 5 5v1"] },
  dislike: { paths: ["M16.8 11.2V2.6h2.8v8.6z", "M16.8 11.2L13 4.6a1.9 1.9 0 0 0-1.9 1.9v3.3H6.5a1.9 1.9 0 0 0-1.9 2.2l1.1 5.7a2 2 0 0 0 2 1.6h9.1"] },
  play: { paths: ["M8.5 5.4v13.2L19 12z"], fill: true },
  pause: { paths: ["M9.2 5.5v13M14.8 5.5v13"] },
  replay: { paths: ["M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4 4.5V9h4.5", "M12 8.5v4l2.6 1.5"] },
  heart: { paths: ["M12 20.2S4.8 15.7 4.8 10.6A3.95 3.95 0 0 1 12 7.4a3.95 3.95 0 0 1 7.2 3.2c0 5.1-7.2 9.6-7.2 9.6z"] },
  heartFill: { paths: ["M12 20.4S4.6 15.8 4.6 10.6A4 4 0 0 1 12 7.3a4 4 0 0 1 7.4 3.3c0 5.2-7.4 9.8-7.4 9.8z"], fill: true },
  star: { paths: ["M12 4.2l2.35 4.8 5.3.78-3.83 3.72.9 5.28L12 16.28l-4.72 2.5.9-5.28L4.35 9.78l5.3-.78z"] },
  starFill: { paths: ["M12 4.2l2.35 4.8 5.3.78-3.83 3.72.9 5.28L12 16.28l-4.72 2.5.9-5.28L4.35 9.78l5.3-.78z"], fill: true },
  comment: { paths: ["M20.3 11.8a8.1 8.1 0 0 1-11.7 7.2L4 20.2l1.2-4.5A8.1 8.1 0 1 1 20.3 11.8z"] },
  share: { paths: ["M14.5 5.2l4.3 4.1-4.3 4.1", "M18.8 9.3H9.6a4.6 4.6 0 0 0-4.6 4.6V19"] },
  coin: { paths: ["M12 4.4a7.6 7.6 0 1 0 0 15.2 7.6 7.6 0 0 0 0-15.2z", "M12 9.2v5.6M10 12h4"] },
  more: { paths: [], dots: [[6, 12], [12, 12], [18, 12]] },
  search: { paths: ["M10.8 4.2a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 0 1 0-13.2z", "M15.6 15.6L20 20"] },
  settings: { paths: ["M4 7.5h9M18 7.5h2M4 16.5h3M12 16.5h8"], dots: [[15.5, 7.5], [9.5, 16.5]] },
  sliders: { paths: ["M4 8h4M12 8h8M4 16h8M16 16h4"], dots: [[10, 8], [14, 16]] },
  chevronUp: { paths: ["M6 14.5l6-6 6 6"] },
  chevronDown: { paths: ["M6 9.5l6 6 6-6"] },
  chevronLeft: { paths: ["M14.5 6l-6 6 6 6"] },
  chevronRight: { paths: ["M9.5 6l6 6-6 6"] },
  close: { paths: ["M6.5 6.5l11 11M17.5 6.5l-11 11"] },
  check: { paths: ["M5.2 12.8l4.3 4.2 9.3-9.6"] },
  plus: { paths: ["M12 5.2v13.6M5.2 12h13.6"] },
  minus: { paths: ["M5.2 12h13.6"] },
  volumeOn: { paths: ["M4.8 9.6h2.9L11.6 6.4v11.2L7.7 14.4H4.8z", "M15.2 9a4.4 4.4 0 0 1 0 6", "M17.8 6.6a8 8 0 0 1 0 10.8"] },
  volumeOff: { paths: ["M4.8 9.6h2.9L11.6 6.4v11.2L7.7 14.4H4.8z", "M15.6 9.4l4.8 5.2M20.4 9.4l-4.8 5.2"] },
  speed: { paths: ["M4.4 16.8a8.6 8.6 0 1 1 15.2 0", "M12 13.2l3.4-3.6"], dots: [[12, 16.6]] },
  quality: { paths: ["M12 4.4l7.6 3.8-7.6 3.8-7.6-3.8z", "M4.4 12.2l7.6 3.8 7.6-3.8", "M4.4 16l7.6 3.8 7.6-3.8"] },
  fullscreen: { paths: ["M4.5 9.2V4.5h4.7M19.5 9.2V4.5h-4.7M4.5 14.8v4.7h4.7M19.5 14.8v4.7h-4.7"] },
  minimize: { paths: ["M9.2 4.5v4.7H4.5M14.8 4.5v4.7h4.7M9.2 19.5v-4.7H4.5M14.8 19.5v-4.7h4.7"] },
  sparkles: { paths: ["M11.4 4.2l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z", "M17.6 14.4l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"] },
  brain: { paths: ["M9.6 5.2a3.2 3.2 0 0 0-3.2 3.2v.6a3 3 0 0 0 0 5.8v.4a3.2 3.2 0 0 0 6.4 0V5.2z", "M14.4 5.2a3.2 3.2 0 0 1 3.2 3.2v.6a3 3 0 0 1 0 5.8v.4a3.2 3.2 0 0 1-6.4 0"] },
  todo: { paths: ["M4 7.4l1.6 1.6L8.4 5.8M4 16.4l1.6 1.6L8.4 14.8", "M11.4 7h8.4M11.4 16h8.4M11.4 11.5h5.4"] },
  send: { paths: ["M4.6 12.3L20 5.2l-6 15-3.1-6.2z", "M10.9 14l3.4-3.5"] },
  stop: { paths: ["M7.4 7.4h9.2v9.2H7.4z"], fill: true },
  refresh: { paths: ["M19.6 12a7.6 7.6 0 1 1-2.2-5.4", "M19.8 4.4v4.2h-4.2"] },
  loader: { paths: ["M12 3.6a8.4 8.4 0 0 1 8.4 8.4"] },
  link: { paths: ["M9.6 14.4l4.8-4.8", "M8.2 11.2l-1.8 1.8a3.7 3.7 0 0 0 5.2 5.2l1.8-1.8", "M15.8 12.8l1.8-1.8a3.7 3.7 0 0 0-5.2-5.2l-1.8 1.8"] },
  qr: { paths: ["M4.2 4.2h6v6h-6zM13.8 4.2h6v6h-6zM4.2 13.8h6v6h-6z", "M13.8 13.8h2.2v2.2h-2.2zM17.6 13.8h2.2v2.2h-2.2zM13.8 17.6h2.2v2.2h-2.2zM17.6 17.6h2.2v2.2h-2.2z"], fill: false },
  cookie: { paths: ["M12 4.2a7.8 7.8 0 1 0 7.8 7.8 3 3 0 0 1-3.9-3.9A4.1 4.1 0 0 1 12 4.2z"], dots: [[9.4, 10.6], [13.2, 14.4], [9.8, 15.2]] },
  user: { paths: ["M12 11.8a3.9 3.9 0 1 0 0-7.8 3.9 3.9 0 0 0 0 7.8z", "M4.8 20a7.2 7.2 0 0 1 14.4 0"] },
  clock: { paths: ["M12 4.4a7.6 7.6 0 1 0 0 15.2 7.6 7.6 0 0 0 0-15.2z", "M12 8.2v4.1l2.8 1.7"] },
  trash: { paths: ["M4.6 7.2h14.8", "M9.4 7.2V4.6h5.2v2.6", "M6.4 7.2l.9 12.2h9.4l.9-12.2"] },
  download: { paths: ["M12 4.4v9.8", "M8.4 10.8l3.6 3.6 3.6-3.6", "M5 19.6h14"] },
  copy: { paths: ["M9.2 9.2h10v10h-10z", "M5 14.8V5h9.8"] },
  external: { paths: ["M14 4.4h5.6V10", "M19.6 4.4L11.4 12.6", "M17.4 14v5.6a1.4 1.4 0 0 1-1.4 1.4H5a1.4 1.4 0 0 1-1.4-1.4V8.4A1.4 1.4 0 0 1 5 7h5.4"] },
  info: { paths: ["M12 4.4a7.6 7.6 0 1 0 0 15.2 7.6 7.6 0 0 0 0-15.2z", "M12 11v5.2"], dots: [[12, 8.2]] },
  alert: { paths: ["M12 4.6l8.4 15H3.6z", "M12 9.8v4.2"], dots: [[12, 17]] },
  eye: { paths: ["M3.4 12S6.4 6.4 12 6.4 20.6 12 20.6 12 17.6 17.6 12 17.6 3.4 12 3.4 12z", "M12 9.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8z"] },
  eyeOff: { paths: ["M4 4l16 16", "M9.9 5.1A8.6 8.6 0 0 1 12 4.9c5.6 0 8.6 7.1 8.6 7.1a15 15 0 0 1-2.3 3.3", "M6.2 6.6A15.4 15.4 0 0 0 3.4 12s3 7.1 8.6 7.1a8.4 8.4 0 0 0 3.6-.8"] },
  lock: { paths: ["M6.2 10.8h11.6v8.8H6.2z", "M9 10.8V8a3 3 0 0 1 6 0v2.8"] },
  arrowUp: { paths: ["M12 19.6V5.2", "M6.4 10.6L12 5l5.6 5.6"] },
  arrowDown: { paths: ["M12 4.4v14.4", "M6.4 13.4L12 19l5.6-5.6"] },
  grip: { paths: [], dots: [[9, 7.5], [15, 7.5], [9, 12], [15, 12], [9, 16.5], [15, 16.5]] },
  flame: { paths: ["M12 3.6c2.8 3.6 4.8 5.2 4.8 8.6a4.8 4.8 0 0 1-9.6 0c0-1.9 1-2.9 1.9-3.7 0 1.9 1 2.8 1.9 2.8 0-2.9-.9-4.8 1-7.7z"] },
  compass: { paths: ["M12 4.4a7.6 7.6 0 1 0 0 15.2 7.6 7.6 0 0 0 0-15.2z", "M15.1 8.9l-1.9 4.3-4.3 1.9 1.9-4.3z"] },
  film: { paths: ["M4.4 5.2h15.2v13.6H4.4z", "M8.4 5.2v13.6M15.6 5.2v13.6", "M4.4 9.6h4M15.6 9.6h4M4.4 14.4h4M15.6 14.4h4"] },
  chart: { paths: ["M5 19.2V9.4M10.2 19.2V4.8M15.4 19.2v-6.6M20.2 19.2v-4"] },
  filter: { paths: ["M4.2 6.4h15.6M7 12h10M10 17.6h4"] },
  sun: { paths: ["M12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z", "M12 3.6V5M12 19v1.4M3.6 12H5M19 12h1.4M6 6l1 1M17 17l1 1M18 6l-1 1M7 17l-1 1"] },
  moon: { paths: ["M20 14.2A8.2 8.2 0 1 1 9.8 4a6.4 6.4 0 0 0 10.2 10.2z"] },
  pip: { paths: ["M4.4 6.2h15.2v11.6H4.4z", "M12.4 12.4h5.2v3.6h-5.2z"] },
  layers: { paths: ["M12 4.4l7.6 3.8L12 12 4.4 8.2z", "M4.4 12.2L12 16l7.6-3.8", "M4.4 16l7.6 3.8L19.6 16"] },
  grid: { paths: ["M4.4 4.4h6v6h-6zM13.6 4.4h6v6h-6zM4.4 13.6h6v6h-6zM13.6 13.6h6v6h-6z"] },
  terminal: { paths: ["M5 7.2l4.4 4.4L5 16M12.4 16.4h6.4"] },
  wifiOff: { paths: ["M4 4l16 16", "M8.2 15.2a5.4 5.4 0 0 1 6.2-.6", "M5.2 11.6a10.4 10.4 0 0 1 3-1.6", "M14.6 10.6a10.4 10.4 0 0 1 2.6 1.5", "M2.6 8.2a14.8 14.8 0 0 1 4.2-2.2M12 6.4c3.4 0 6.4 1.2 9.4 3.4", "M12 18.4h.01"] },
  fingerprint: { paths: ["M12 4.4c-2.2 0-4.2.9-5.6 2.4", "M4.8 12a7.2 7.2 0 0 1 2-4.4", "M12 19.6a7.6 7.6 0 0 0 6.6-4", "M9 12a3 3 0 0 1 6 0v3.6", "M6.6 12a5.4 5.4 0 0 1 9.2-3.8", "M12 15.6v1.2"] },
  crown: { paths: ["M4.4 8.4l3.4 3 4.2-5.4 4.2 5.4 3.4-3-1.4 9.2H5.8z"] },
  bolt: { paths: ["M13.4 3.6L5.6 13.4h5.2l-.4 7 8-9.8h-5.4z"] },
  pulse: { paths: ["M3.6 12.4h3.2l2-4.8 3 9.2 2.4-6 1.6 2.4h4.6"] },
  question: { paths: ["M12 4.4a7.6 7.6 0 1 0 0 15.2 7.6 7.6 0 0 0 0-15.2z", "M9.8 9.6a2.2 2.2 0 1 1 3.1 2c-.6.4-.9.8-.9 1.6"], dots: [[12, 16.2]] }
};
const _hoisted_1$1 = ["width", "height", "fill", "stroke", "stroke-width"];
const _hoisted_2$1 = ["d"];
const _hoisted_3$1 = ["cx", "cy", "r", "fill"];
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "Icon",
  props: {
    name: {},
    size: { default: 20 },
    stroke: { default: 1.75 }
  },
  setup(__props) {
    const props = __props;
    const def = computed(() => ICONS[props.name] || null);
    return (_ctx, _cache) => {
      var _a, _b, _c, _d;
      return openBlock(), createElementBlock("svg", {
        width: __props.size,
        height: __props.size,
        viewBox: "0 0 24 24",
        fill: ((_a = def.value) == null ? void 0 : _a.fill) ? "currentColor" : "none",
        stroke: ((_b = def.value) == null ? void 0 : _b.fill) ? "none" : "currentColor",
        "stroke-width": __props.stroke,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
        class: "sf-icon"
      }, [
        (openBlock(true), createElementBlock(
          Fragment,
          null,
          renderList(((_c = def.value) == null ? void 0 : _c.paths) || [], (d, i) => {
            return openBlock(), createElementBlock("path", {
              key: i,
              d
            }, null, 8, _hoisted_2$1);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        (openBlock(true), createElementBlock(
          Fragment,
          null,
          renderList(((_d = def.value) == null ? void 0 : _d.dots) || [], (dot, i) => {
            var _a2, _b2;
            return openBlock(), createElementBlock("circle", {
              key: "d".concat(i),
              cx: dot[0],
              cy: dot[1],
              r: ((_a2 = def.value) == null ? void 0 : _a2.fill) ? 1.4 : 1.15,
              fill: ((_b2 = def.value) == null ? void 0 : _b2.fill) ? "none" : "currentColor",
              stroke: "none"
            }, null, 8, _hoisted_3$1);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ], 8, _hoisted_1$1);
    };
  }
});
const Icon = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-5224ff57"]]);
const DEFAULT_SETTINGS = {
  theme: "auto",
  topOpacity: 0.72,
  aiOpacity: 0.8,
  feedColumns: 2,
  accent: "bili",
  ambientGlow: true,
  coverBlur: true,
  radiusScale: 1,
  fontScale: 1,
  reduceMotion: false,
  compact: false,
  quality: "auto",
  muted: true,
  autoplay: true,
  loop: false,
  preloadNext: true,
  dataSaver: false,
  playbackRate: 1,
  autoNext: true,
  resumeMode: "always",
  keepAwake: true,
  gestureSwipe: true,
  gestureDoubleTapLike: true,
  gestureLongPressSpeed: true,
  gestureSideSeek: true,
  seekStep: 10,
  swipeThreshold: 56,
  showProgress: true,
  showStats: true,
  showClock: false,
  showIndex: true,
  captionLines: 3,
  captionSize: 14,
  autoHideChrome: false,
  chromeDelay: 4,
  railStyle: "pill",
  aiHud: true,
  aiPanelHeight: 0.42,
  aiPanelOpacity: 0.94,
  aiPanelBlur: true,
  aiPosition: "top",
  aiShowTodo: true,
  aiShowApprovals: true,
  aiShowReasoning: true,
  aiStreamSpeed: "normal",
  aiPollMs: 1800,
  aiAutoFocus: true,
  aiNotifyDone: false,
  aiDockCollapsed: false,
  aiCollapsed: true,
  diagEnabled: true,
  historyLimit: 200,
  commentPageSize: 20,
  commentSort: "hot",
  onboarded: false,
  lastChannel: "popular"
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
function fmtFullDate(ts) {
  if (!ts) return "";
  const date = new Date(ts);
  const pad = (n) => String(n).padStart(2, "0");
  return "".concat(date.getFullYear(), "年").concat(date.getMonth() + 1, "月").concat(date.getDate(), "日 ").concat(pad(date.getHours()), ":").concat(pad(date.getMinutes()));
}
const settings = reactive(__spreadValues({}, DEFAULT_SETTINGS));
const ui = reactive({
  view: "home",
  pages: [],
  loginReason: "",
  aiOpen: false,
  booting: true,
  bootError: ""
});
const flow = reactive({
  channel: "popular",
  guest: true,
  status: null,
  overlayOpen: false,
  resume: null,
  feed: {
    items: [],
    loading: false,
    loadingMore: false,
    error: "",
    notes: [],
    next: null,
    loaded: false
  },
  hot: {
    items: [],
    loading: false,
    error: "",
    loaded: false
  },
  search: {
    keyword: "",
    loading: false,
    results: [],
    error: "",
    next: null,
    history: [],
    hotWords: [],
    hotLoaded: false
  },
  stats: {
    watched: 0,
    seconds: 0,
    likes: 0,
    favs: 0,
    comments: 0,
    opened: 0
  },
  historyList: [],
  notes: [],
  player: {
    from: "home",
    items: [],
    index: 0,
    play: null,
    playLoading: false,
    playError: "",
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
    danmaku: [],
    danmakuNote: "",
    showChrome: true,
    expandedTitle: false,
    gestureFlash: ""
  },
  diag: { entries: [] }
});
const toasts = reactive([]);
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
const currentItem = computed(
  () => flow.player.items[flow.player.index] || null
);
const authed = computed(() => {
  var _a;
  return Boolean((_a = flow.status) == null ? void 0 : _a.loggedIn);
});
computed(() => {
  var _a;
  const total = flow.player.duration || ((_a = currentItem.value) == null ? void 0 : _a.duration) || 0;
  return total > 0 ? Math.min(1, flow.player.currentTime / total) : 0;
});
computed(() => ui.pages[ui.pages.length - 1] || null);
function applyTheme(hostTheme) {
  const root = document.documentElement;
  const host = hostTheme || root.dataset.hostTheme || "dark";
  if (hostTheme) root.dataset.hostTheme = hostTheme;
  const mode = settings.theme === "auto" ? host : settings.theme;
  root.dataset.mode = mode === "light" ? "light" : "dark";
  root.dataset.accent = settings.accent;
  root.dataset.motion = settings.reduceMotion ? "off" : "on";
  root.style.setProperty("--sf-rs", String(settings.radiusScale));
  root.style.setProperty("--sf-fs", String(settings.fontScale));
  root.style.setProperty("--sf-top-o", String(settings.topOpacity));
  root.style.setProperty("--sf-ai-o", String(settings.aiOpacity));
}
let saveTimer = null;
function patchSettings(patch, immediate = false) {
  Object.assign(settings, patch);
  applyTheme();
  if (saveTimer) window.clearTimeout(saveTimer);
  const run = () => {
    saveTimer = null;
    void rpc("state.patch", { settings: __spreadValues({}, settings) }).catch(() => void 0);
  };
  if (immediate) run();
  else saveTimer = window.setTimeout(run, 420);
}
function setView(next) {
  ui.pages.splice(0, ui.pages.length);
  if (ui.view === next) return;
  ui.view = next;
  if (next === "hot" && !flow.hot.loaded) void loadHot();
  if (next === "me") void loadUserData();
  if (next === "search" && !flow.search.hotLoaded) void loadHotWords();
}
let routeSeq = 0;
function openPage(name, extra = {}) {
  const top = ui.pages[ui.pages.length - 1];
  if (top && top.name === name && (name === "login" || name === "diag" || name === "more")) return;
  if (name === "login") ui.loginReason = extra.reason || "";
  ui.pages.push(__spreadValues({ key: "".concat(name, "-").concat(++routeSeq), name }, extra));
}
function backPage() {
  if (!ui.pages.length) return false;
  const removed = ui.pages.pop();
  if (removed && removed.name === "player") {
    const video = videoEl.value;
    if (video) video.pause();
    flow.player.playing = false;
    void flushProgress();
  }
  return true;
}
function openDetail(item, startAt = 0) {
  if (!item || !item.id) return;
  openPage("detail", { item, startAt });
}
function requireLogin(reason) {
  if (authed.value) return true;
  openPage("login", { reason });
  return false;
}
async function loadFeed(reset = false) {
  if (flow.feed.loading) return;
  flow.feed.loading = true;
  if (reset) {
    flow.feed.error = "";
    flow.feed.notes = [];
  }
  try {
    const page = await rpc("feed.list", {
      platform: "bilibili",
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
async function loadMoreFeed() {
  if (!flow.feed.next || flow.feed.loadingMore || flow.feed.loading) return;
  flow.feed.loadingMore = true;
  try {
    await loadFeed(false);
  } finally {
    flow.feed.loadingMore = false;
  }
}
async function switchChannel(channel) {
  if (flow.channel === channel) return;
  flow.channel = channel;
  flow.feed.items = [];
  flow.feed.next = null;
  flow.feed.loaded = false;
  await loadFeed(true);
  patchSettings({ lastChannel: channel });
}
async function loadHot() {
  if (flow.hot.loading) return;
  flow.hot.loading = true;
  flow.hot.error = "";
  try {
    const page = await rpc("feed.list", {
      platform: "bilibili",
      channel: "ranking",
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
async function loadHotWords() {
  try {
    const result = await rpc("feed.hotwords");
    flow.search.hotWords = result.words || [];
  } catch (e) {
    flow.search.hotWords = [];
  } finally {
    flow.search.hotLoaded = true;
  }
}
async function doSearch(keyword) {
  const text = (keyword != null ? keyword : flow.search.keyword).trim();
  if (!text) return;
  flow.search.keyword = text;
  flow.search.loading = true;
  flow.search.error = "";
  try {
    const page = await rpc("feed.search", { keyword: text, page: 1 });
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
function openPlayer(items, index, from = "home", startAt = 0) {
  if (!items.length) return;
  flow.player.from = from;
  flow.player.items = items.slice();
  flow.player.index = Math.max(0, Math.min(index, items.length - 1));
  flow.player.expandedTitle = false;
  flow.player.showChrome = true;
  openPage("player");
  void startCurrent(startAt);
}
async function closePlayer() {
  const video = videoEl.value;
  if (video) video.pause();
  await flushProgress();
  flow.player.playing = false;
  if (ui.pages.length && ui.pages[ui.pages.length - 1].name === "player") ui.pages.pop();
}
async function startCurrent(seekTo2 = 0) {
  const item = currentItem.value;
  if (!item) return;
  const p = flow.player;
  p.playLoading = true;
  p.playError = "";
  p.liked = false;
  p.faved = false;
  p.coined = false;
  p.followed = false;
  p.danmakuOn = false;
  p.danmaku = [];
  p.danmakuNote = "";
  p.currentTime = seekTo2;
  p.duration = item.duration || 0;
  p.buffered = 0;
  try {
    const result = await rpc("feed.play", {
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
async function selectPlayerIndex(target, seekTo2 = 0) {
  if (target < 0 || target >= flow.player.items.length) return;
  await flushProgress();
  flow.player.index = target;
  flow.player.expandedTitle = false;
  await startCurrent(seekTo2);
}
function nextVideo() {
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
    pushToast("已经是最后一个了", "info");
  }
}
function prevVideo() {
  if (flow.player.index <= 0) {
    pushToast("已经是第一个了", "info");
    return;
  }
  void selectPlayerIndex(flow.player.index - 1);
}
let progressTimer = null;
async function flushProgress() {
  const item = currentItem.value;
  if (!item) return;
  if (progressTimer) {
    window.clearTimeout(progressTimer);
    progressTimer = null;
  }
  await rpc("feed.progress", {
    item,
    index: flow.player.index,
    position: flow.player.currentTime,
    channel: flow.channel
  }).catch(() => void 0);
  if (flow.player.currentTime > 3) {
    flow.resume = { item, position: flow.player.currentTime, index: flow.player.index, channel: flow.channel };
  }
}
function saveProgress(delay = 900) {
  if (!currentItem.value) return;
  if (progressTimer) window.clearTimeout(progressTimer);
  progressTimer = window.setTimeout(() => {
    progressTimer = null;
    void flushProgress();
  }, delay);
}
async function saveItemProgress(item, position, index = 0) {
  await rpc("feed.progress", { item, index, position, channel: flow.channel }).catch(() => void 0);
  if (position > 3) {
    flow.resume = { item, position, index, channel: flow.channel };
  }
}
async function togglePlay() {
  const video = videoEl.value;
  if (!video) return;
  if (video.paused) await video.play().catch(() => void 0);
  else video.pause();
}
async function seekTo(seconds) {
  const video = videoEl.value;
  if (!video) return;
  const total = flow.player.duration || video.duration || 0;
  const value = Math.max(0, Math.min(total || seconds, seconds));
  try {
    video.currentTime = value;
  } catch (e) {
  }
  flow.player.currentTime = value;
}
function seekBy(delta) {
  const video = videoEl.value;
  if (!video) return;
  void seekTo((video.currentTime || 0) + delta);
  flash(delta > 0 ? "seek-f" : "seek-b");
}
function flash(kind) {
  flow.player.gestureFlash = kind;
  window.setTimeout(() => {
    if (flow.player.gestureFlash === kind) flow.player.gestureFlash = "";
  }, 520);
}
async function refreshAuth(force = true) {
  var _a;
  try {
    const result = await rpc("auth.status", { platform: "bilibili", force });
    if (result.status) flow.status = result.status;
    flow.guest = !((_a = result.status) == null ? void 0 : _a.loggedIn);
  } catch (e) {
  }
}
async function refreshAccount() {
  await refreshAuth(true);
  await loadUserData();
}
async function loadUserData() {
  var _a;
  try {
    const data = await rpc("state.load");
    const stats = ((_a = data.state.stats) == null ? void 0 : _a.bilibili) || {};
    flow.stats = __spreadValues({}, stats);
    flow.historyList = data.state.history || [];
    flow.notes = data.state.notes || [];
    flow.resume = data.state.resume ? {
      item: data.state.resume.item,
      position: data.state.resume.position,
      index: data.state.resume.index,
      channel: data.state.resume.channel
    } : null;
  } catch (e) {
  }
}
async function logout() {
  await rpc("auth.logout", { platform: "bilibili" }).catch(() => void 0);
  await refreshAuth(true);
  pushToast("已退出登录", "ok");
}
async function actLike(item, value) {
  const result = await rpc("feed.action", { item, action: "like", value });
  item.stats.like = Math.max(0, (item.stats.like || 0) + (value ? 1 : -1));
  flow.stats.likes = Math.max(0, (flow.stats.likes || 0) + (value ? 1 : -1));
  return result.message || (value ? "已点赞" : "已取消点赞");
}
async function actFav(item) {
  const result = await rpc("feed.action", { item, action: "fav" });
  item.stats.fav = (item.stats.fav || 0) + 1;
  flow.stats.favs = (flow.stats.favs || 0) + 1;
  return result.message || "已收藏";
}
async function actCoin(item) {
  const result = await rpc("feed.action", { item, action: "coin" });
  item.stats.coin = (item.stats.coin || 0) + 1;
  return result.message || "投币成功";
}
async function actFollow(item, value) {
  const result = await rpc("feed.action", { item, action: "follow", value });
  return result.message || (value ? "已关注" : "已取消关注");
}
async function actShare(item) {
  await rpc("feed.share", { item });
  return "链接已复制";
}
async function actCommentAdd(item, text, root = "", parent = "") {
  const result = await rpc("feed.comment.add", { item, text, root, parent });
  flow.stats.comments = (flow.stats.comments || 0) + 1;
  return result.message || "评论已发送";
}
async function toggleLike() {
  if (!requireLogin("点赞")) return;
  const item = currentItem.value;
  if (!item) return;
  const next = !flow.player.liked;
  flow.player.liked = next;
  flash("like");
  try {
    const message = await actLike(item, next);
    pushToast(message, "ok");
  } catch (error) {
    flow.player.liked = !next;
    pushError(error);
  }
}
async function toggleFav() {
  if (!requireLogin("收藏")) return;
  const item = currentItem.value;
  if (!item) return;
  if (flow.player.faved) {
    pushToast("已经收藏过了", "info");
    return;
  }
  try {
    const message = await actFav(item);
    flow.player.faved = true;
    pushToast(message, "ok");
  } catch (error) {
    pushError(error);
  }
}
async function giveCoin() {
  if (!requireLogin("投币")) return;
  const item = currentItem.value;
  if (!item) return;
  if (flow.player.coined) {
    pushToast("已经投过币了", "info");
    return;
  }
  try {
    const message = await actCoin(item);
    flow.player.coined = true;
    pushToast(message, "ok");
  } catch (error) {
    pushError(error);
  }
}
async function toggleFollow() {
  if (!requireLogin("关注")) return;
  const item = currentItem.value;
  if (!item || !item.authorId) return;
  const next = !flow.player.followed;
  try {
    const message = await actFollow(item, next);
    flow.player.followed = next;
    pushToast(message, "ok");
  } catch (error) {
    pushError(error);
  }
}
async function shareCurrent() {
  const item = currentItem.value;
  if (!item) return;
  try {
    await actShare(item);
    pushToast("链接已复制", "ok");
  } catch (error) {
    pushError(error);
  }
}
async function loadDanmakuFor(item) {
  const result = await rpc(
    "feed.danmaku",
    { item }
  );
  return { items: result.items || [], note: result.note || "" };
}
async function loadDanmaku() {
  const item = currentItem.value;
  if (!item) return;
  try {
    const result = await loadDanmakuFor(item);
    flow.player.danmaku = result.items;
    flow.player.danmakuNote = result.note || "";
  } catch (error) {
    flow.player.danmakuNote = normalizeError(error).message;
  }
}
function toggleDanmaku() {
  flow.player.danmakuOn = !flow.player.danmakuOn;
  if (flow.player.danmakuOn) {
    if (!flow.player.danmaku.length) void loadDanmaku();
    pushToast("弹幕已开启", "ok");
  } else {
    pushToast("弹幕已关闭", "info");
  }
}
async function syncOverlayQueue(items, index) {
  const list = items || flow.player.items;
  const at = index == null ? flow.player.index : index;
  if (!list.length) return;
  await rpc("feed.queue.sync", {
    items: list.slice(0, 40),
    index: at,
    platform: "bilibili",
    channel: flow.channel
  }).catch(() => void 0);
}
async function refreshOverlayStatus() {
  try {
    const result = await rpc("overlay.status");
    flow.overlayOpen = Boolean(result.open);
  } catch (e) {
  }
}
async function openOverlay() {
  try {
    await rpc("overlay.open", { width: 216, height: 168 });
    flow.overlayOpen = true;
    pushToast("悬浮窗已打开，可拖动顶部横条移动", "ok");
  } catch (error) {
    const err = normalizeError(error);
    pushToast(err.message, "error", err.hint);
  }
}
async function closeOverlay() {
  try {
    await rpc("overlay.close", {});
    flow.overlayOpen = false;
    pushToast("悬浮窗已关闭", "ok");
  } catch (error) {
    pushError(error, "关闭悬浮窗失败");
  }
}
async function toggleOverlay() {
  if (flow.overlayOpen) await closeOverlay();
  else await openOverlay();
}
async function saveCurrentVideo(item) {
  const target = item || currentItem.value;
  if (!target) return;
  pushToast("开始下载，完成后会提示", "info");
  try {
    const result = await rpc("tools.saveVideo", { platform: "bilibili", id: target.id });
    pushToast("已保存到 ".concat(result.path), "ok");
  } catch (error) {
    pushError(error);
  }
}
async function loadDiag() {
  try {
    const result = await rpc("diag.list");
    flow.diag.entries = result.entries || [];
  } catch (e) {
    flow.diag.entries = [];
  }
}
async function clearHistory() {
  await rpc("state.history.clear").catch(() => void 0);
  flow.historyList = [];
  flow.resume = null;
  pushToast("观看记录已清空", "ok");
}
async function submitNote(text, item, position) {
  try {
    const args = { text };
    if (item) args.item = item;
    if (position != null) args.position = position;
    await rpc("feed.note.add", args);
    pushToast("笔记已保存", "ok");
    await loadUserData();
    return true;
  } catch (error) {
    pushError(error);
    return false;
  }
}
function setQuality(quality) {
  patchSettings({ quality }, true);
  void startCurrent(flow.player.currentTime);
}
const _hoisted_1 = { class: "settings" };
const _hoisted_2 = { class: "settings__scroll" };
const _hoisted_3 = ["onClick"];
const _hoisted_4 = { class: "group__icon" };
const _hoisted_5 = { class: "group__title" };
const _hoisted_6 = {
  key: 0,
  class: "group__body"
};
const _hoisted_7 = {
  key: 0,
  class: "row"
};
const _hoisted_8 = { class: "row__text" };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  key: 1,
  class: "row row--stack"
};
const _hoisted_12 = { class: "row__text" };
const _hoisted_13 = { key: 0 };
const _hoisted_14 = { class: "seg" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = {
  key: 2,
  class: "row row--stack"
};
const _hoisted_17 = { class: "row__label" };
const _hoisted_18 = { class: "row__value num" };
const _hoisted_19 = ["min", "max", "step", "value", "onInput"];
const _hoisted_20 = {
  key: 3,
  class: "row row--stack"
};
const _hoisted_21 = { class: "row__text" };
const _hoisted_22 = { class: "swatches" };
const _hoisted_23 = ["onClick"];
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "row__text" };
const _hoisted_26 = { key: 0 };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SettingsTab",
  props: {
    standalone: { type: Boolean }
  },
  setup(__props) {
    const groups = [
      {
        id: "look",
        title: "外观",
        desc: "主题、主色、透明度",
        icon: "sun",
        rows: [
          {
            type: "segment",
            key: "theme",
            label: "主题",
            desc: "跟随宿主时随系统深浅色切换",
            options: [
              { label: "跟随", value: "auto" },
              { label: "深色", value: "dark" },
              { label: "浅色", value: "light" }
            ]
          },
          { type: "color", key: "accent", label: "主色", desc: "用于按钮、进度条与选中态" },
          { type: "range", key: "topOpacity", label: "顶部栏透明度", desc: "播放页顶部信息的不透明度", min: 0.35, max: 1, step: 0.05 },
          { type: "range", key: "aiOpacity", label: "AI 条透明度", desc: "AI 进度条的不透明度，越低越不挡画面", min: 0.3, max: 1, step: 0.05 },
          { type: "range", key: "aiPanelHeight", label: "AI 面板高度", desc: "展开后最多占屏幕的比例，越低越不挡画面", min: 0.25, max: 0.62, step: 0.02 },
          { type: "range", key: "radiusScale", label: "圆角", min: 0.6, max: 1.4, step: 0.05, unit: "×" },
          { type: "range", key: "fontScale", label: "字号", min: 0.85, max: 1.25, step: 0.05, unit: "×" },
          { type: "switch", key: "reduceMotion", label: "减少动效" },
          { type: "switch", key: "ambientGlow", label: "封面氛围背景" }
        ]
      },
      {
        id: "play",
        title: "播放",
        desc: "画质、静音、续播",
        icon: "play",
        rows: [
          {
            type: "segment",
            key: "quality",
            label: "画质",
            desc: "游客最高 480P，登录后 720P",
            options: [
              { label: "自动", value: "auto" },
              { label: "省流", value: "low" },
              { label: "标准", value: "std" },
              { label: "高清", value: "high" }
            ]
          },
          { type: "switch", key: "autoplay", label: "自动播放", desc: "进入播放页自动起播" },
          { type: "switch", key: "muted", label: "默认静音" },
          { type: "switch", key: "loop", label: "单个循环" },
          { type: "switch", key: "autoNext", label: "播完自动下一个" },
          { type: "switch", key: "preloadNext", label: "预加载下一个" },
          {
            type: "segment",
            key: "playbackRate",
            label: "默认倍速",
            options: [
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
        desc: "滑动、双击、长按",
        icon: "fingerprint",
        rows: [
          { type: "switch", key: "gestureSwipe", label: "上下滑动切换视频" },
          { type: "switch", key: "gestureDoubleTapLike", label: "双击点赞" },
          { type: "switch", key: "gestureLongPressSpeed", label: "长按 2× 快进" },
          { type: "switch", key: "gestureSideSeek", label: "两侧点击快进/快退" },
          { type: "range", key: "seekStep", label: "快进步长", min: 3, max: 30, step: 1, unit: " 秒" },
          { type: "range", key: "swipeThreshold", label: "滑动触发距离", min: 30, max: 120, step: 2, unit: " px" }
        ]
      },
      {
        id: "danmaku",
        title: "弹幕与评论",
        desc: "字号、排序、分页",
        icon: "comment",
        rows: [
          { type: "range", key: "captionSize", label: "弹幕字号", min: 12, max: 20, step: 1, unit: " px" },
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
          { type: "switch", key: "aiShowTodo", label: "AI 面板显示任务清单" },
          { type: "switch", key: "aiShowReasoning", label: "AI 面板显示思考过程" }
        ]
      },
      {
        id: "data",
        title: "数据与诊断",
        desc: "记录、导出、网络诊断",
        icon: "chart",
        rows: [
          { type: "switch", key: "diagEnabled", label: "记录网络诊断" },
          { type: "action", label: "网络诊断", desc: "查看每次请求的状态码与耗时", action: "diag" },
          { type: "action", label: "复制当前配置", desc: "以 JSON 复制到剪贴板", action: "copy" },
          { type: "action", label: "清空观看记录", desc: "不会删除登录 Cookie", action: "clear", danger: true }
        ]
      }
    ];
    const open = reactive({ look: true, play: true, gesture: false, danmaku: false, data: false });
    const accents = [
      { id: "bili", css: "linear-gradient(135deg,#FB7299,#FF9EBB)" },
      { id: "blue", css: "linear-gradient(135deg,#6E7BFF,#A78BFA)" },
      { id: "cyan", css: "linear-gradient(135deg,#1FB6D8,#38BDF8)" },
      { id: "orange", css: "linear-gradient(135deg,#FF7A2F,#FFB03A)" }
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
      if (row.key === "topOpacity" || row.key === "aiOpacity" || row.key === "aiPanelHeight") return "".concat(Math.round(value * 100), "%");
      if (row.key === "radiusScale" || row.key === "fontScale") return "".concat(value.toFixed(2), "×");
      return "".concat(value).concat(row.unit || "");
    }
    async function runAction(action) {
      if (action === "diag") {
        openPage("diag");
      } else if (action === "copy") {
        await window.aicode.clipboard.write(JSON.stringify(settings, null, 2)).catch(() => void 0);
        pushToast("配置已复制", "ok");
      } else if (action === "clear") {
        await rpc("state.history.clear").catch(() => void 0);
        pushToast("观看记录已清空", "ok");
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[2] || (_cache[2] = createElementVNode(
          "header",
          { class: "settings__head" },
          [
            createElementVNode("h1", null, "设置"),
            createElementVNode("span", null, "改动即时生效并自动保存")
          ],
          -1
          /* CACHED */
        )),
        createElementVNode("div", _hoisted_2, [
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
                  createElementVNode("span", _hoisted_4, [
                    createVNode(Icon, {
                      name: group.icon,
                      size: 14
                    }, null, 8, ["name"])
                  ]),
                  createElementVNode("span", _hoisted_5, [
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
                ], 8, _hoisted_3),
                open[group.id] ? (openBlock(), createElementBlock("div", _hoisted_6, [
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
                          row.type === "switch" ? (openBlock(), createElementBlock("div", _hoisted_7, [
                            createElementVNode("div", _hoisted_8, [
                              createElementVNode(
                                "strong",
                                null,
                                toDisplayString(row.label),
                                1
                                /* TEXT */
                              ),
                              row.desc ? (openBlock(), createElementBlock(
                                "span",
                                _hoisted_9,
                                toDisplayString(row.desc),
                                1
                                /* TEXT */
                              )) : createCommentVNode("v-if", true)
                            ]),
                            createElementVNode("button", {
                              class: normalizeClass(["switch", { "is-on": Boolean(unref(settings)[row.key]) }]),
                              onClick: ($event) => toggleSwitch(row.key)
                            }, [..._cache[0] || (_cache[0] = [
                              createElementVNode(
                                "i",
                                null,
                                null,
                                -1
                                /* CACHED */
                              )
                            ])], 10, _hoisted_10)
                          ])) : row.type === "segment" ? (openBlock(), createElementBlock("div", _hoisted_11, [
                            createElementVNode("div", _hoisted_12, [
                              createElementVNode(
                                "strong",
                                null,
                                toDisplayString(row.label),
                                1
                                /* TEXT */
                              ),
                              row.desc ? (openBlock(), createElementBlock(
                                "span",
                                _hoisted_13,
                                toDisplayString(row.desc),
                                1
                                /* TEXT */
                              )) : createCommentVNode("v-if", true)
                            ]),
                            createElementVNode("div", _hoisted_14, [
                              (openBlock(true), createElementBlock(
                                Fragment,
                                null,
                                renderList(row.options, (opt) => {
                                  return openBlock(), createElementBlock("button", {
                                    key: String(opt.value),
                                    class: normalizeClass({ "is-on": unref(settings)[row.key] === opt.value }),
                                    onClick: ($event) => set(row.key, opt.value)
                                  }, toDisplayString(opt.label), 11, _hoisted_15);
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ])
                          ])) : row.type === "range" ? (openBlock(), createElementBlock("div", _hoisted_16, [
                            createElementVNode("div", _hoisted_17, [
                              createElementVNode(
                                "strong",
                                null,
                                toDisplayString(row.label),
                                1
                                /* TEXT */
                              ),
                              createElementVNode(
                                "span",
                                _hoisted_18,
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
                            }, null, 40, _hoisted_19)
                          ])) : row.type === "color" ? (openBlock(), createElementBlock("div", _hoisted_20, [
                            createElementVNode("div", _hoisted_21, [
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
                            createElementVNode("div", _hoisted_22, [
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
                                  ], 14, _hoisted_23);
                                }),
                                64
                                /* STABLE_FRAGMENT */
                              ))
                            ])
                          ])) : row.type === "action" ? (openBlock(), createElementBlock("button", {
                            key: 4,
                            class: "row row--action",
                            onClick: ($event) => runAction(row.action)
                          }, [
                            createElementVNode("div", _hoisted_25, [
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
                                _hoisted_26,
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
                          ], 8, _hoisted_24)) : createCommentVNode("v-if", true)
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
          _cache[1] || (_cache[1] = createElementVNode(
            "p",
            { class: "about" },
            [
              createTextVNode(" 流光 ShortFlow "),
              createElementVNode("span", { class: "num" }, "v3.0.0"),
              createTextVNode(" · 为 AiCode 打造"),
              createElementVNode("br"),
              createTextVNode(" 视频与数据来自 B 站公开接口 · Cookie 存在本机 Keystore ")
            ],
            -1
            /* CACHED */
          ))
        ])
      ]);
    };
  }
});
const SettingsTab = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ef9be11c"]]);
export {
  saveProgress as $,
  requireLogin as A,
  actCommentAdd as B,
  saveItemProgress as C,
  backPage as D,
  fmtFullDate as E,
  syncOverlayQueue as F,
  openPlayer as G,
  loadDanmakuFor as H,
  Icon as I,
  actLike as J,
  actCoin as K,
  actFav as L,
  actFollow as M,
  actShare as N,
  videoEl as O,
  refreshOverlayStatus as P,
  flushProgress as Q,
  nextVideo as R,
  SettingsTab as S,
  closePlayer as T,
  toggleLike as U,
  giveCoin as V,
  toggleFav as W,
  shareCurrent as X,
  toggleFollow as Y,
  toggleDanmaku as Z,
  toggleOverlay as _,
  applyTheme as a,
  startCurrent as a0,
  prevVideo as a1,
  seekTo as a2,
  togglePlay as a3,
  seekBy as a4,
  flash as a5,
  refreshAccount as a6,
  submitNote as a7,
  loadDiag as a8,
  setQuality as a9,
  saveCurrentVideo as aa,
  toasts as ab,
  refreshAuth as ac,
  setView as b,
  switchChannel as c,
  fmtTime as d,
  fmtCount as e,
  flow as f,
  loadMoreFeed as g,
  pushToast as h,
  pushError as i,
  loadHot as j,
  loadHotWords as k,
  loadFeed as l,
  doSearch as m,
  loadUserData as n,
  openDetail as o,
  patchSettings as p,
  authed as q,
  rpc as r,
  settings as s,
  timeAgo as t,
  ui as u,
  openPage as v,
  currentItem as w,
  logout as x,
  clearHistory as y,
  normalizeError as z
};
