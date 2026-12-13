import { d as defineComponent, l as computed, b as openBlock, c as createElementBlock, F as Fragment, i as renderList } from "./_aicode-vue-global-qgpVyiNr.js";
const ICONS = {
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
const _hoisted_1 = ["width", "height", "fill", "stroke", "stroke-width"];
const _hoisted_2 = ["d"];
const _hoisted_3 = ["cx", "cy", "r", "fill"];
const _sfc_main = /* @__PURE__ */ defineComponent({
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
            }, null, 8, _hoisted_2);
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
            }, null, 8, _hoisted_3);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ], 8, _hoisted_1);
    };
  }
});
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const Icon = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5224ff57"]]);
const DEFAULT_SETTINGS = {
  theme: "auto",
  accent: "flow",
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
  autoHideChrome: true,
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
  diagEnabled: true,
  historyLimit: 200,
  commentPageSize: 20,
  commentSort: "hot",
  onboarded: false,
  lastPlatform: "bilibili",
  channelByPlatform: { bilibili: "popular", douyin: "hot", kuaishou: "hot" }
};
export {
  DEFAULT_SETTINGS as D,
  Icon as I,
  _export_sfc as _
};
