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
import { d as defineComponent, a as ref, o as onMounted, l as onBeforeUnmount, b as openBlock, c as createElementBlock, j as normalizeClass, e as createElementVNode, t as toDisplayString, q as createCommentVNode, p as withModifiers, k as createApp } from "./_aicode-vue-global-CU8ROXQu.js";
const _hoisted_1 = ["src", "muted"];
const _hoisted_2 = {
  key: 0,
  class: "mini__title"
};
const _hoisted_3 = { class: "mini__index num" };
const _hoisted_4 = { class: "mini__text" };
const _hoisted_5 = { class: "mini__controls" };
const _hoisted_6 = ["title"];
const _hoisted_7 = {
  key: 0,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round"
};
const _hoisted_8 = {
  key: 1,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round"
};
const _hoisted_9 = {
  key: 1,
  class: "mini__state"
};
const _hoisted_10 = {
  key: 2,
  class: "mini__state mini__state--err"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "mini",
  setup(__props) {
    const url = ref("");
    const title = ref("");
    const index = ref(0);
    const total = ref(0);
    const error = ref("");
    const muted = ref(true);
    const videoRef = ref(null);
    let pollTimer = null;
    let offMessage = null;
    function ask(type, extra = {}) {
      void window.aicode.overlay.postMessage(__spreadValues({ type }, extra)).catch(() => void 0);
    }
    function apply(state) {
      var _a;
      if (!state) return;
      if (!state.item) {
        error.value = state.error || "主页面还没有播放队列";
        return;
      }
      error.value = state.error || "";
      title.value = state.item.title;
      index.value = state.index;
      total.value = state.total;
      if (((_a = state.play) == null ? void 0 : _a.url) && state.play.url !== url.value) {
        url.value = state.play.url;
        window.setTimeout(() => {
          var _a2;
          return void ((_a2 = videoRef.value) == null ? void 0 : _a2.play().catch(() => void 0));
        }, 120);
      }
    }
    function requestState() {
      ask("state.request");
    }
    function toggleMute() {
      muted.value = !muted.value;
      const video = videoRef.value;
      if (video) video.muted = muted.value;
    }
    function send(action) {
      if (action === "close") {
        ask("action", { action: "close" });
        window.setTimeout(() => {
          void window.aicode.overlay.close().catch(() => void 0);
        }, 120);
        return;
      }
      ask("action", { action });
    }
    function onError() {
      const video = videoRef.value;
      if (video && (video.readyState >= 2 || video.currentTime > 0)) return;
      error.value = "视频加载失败";
    }
    function onLoaded() {
      var _a;
      error.value = "";
      void ((_a = videoRef.value) == null ? void 0 : _a.play().catch(() => void 0));
    }
    onMounted(async () => {
      try {
        const width = Math.max(120, window.innerWidth || 216);
        await window.aicode.overlay.setDragRegion({ left: 0, top: 0, width, height: 26 });
      } catch (e) {
      }
      try {
        offMessage = window.aicode.overlay.onMessage((message) => {
          const payload = message;
          if ((payload == null ? void 0 : payload.type) === "overlay:item" && payload.state) apply(payload.state);
          else if ((payload == null ? void 0 : payload.type) === "state" && payload.state) apply(payload.state);
        });
      } catch (e) {
      }
      requestState();
      pollTimer = window.setInterval(requestState, 3200);
    });
    onBeforeUnmount(() => {
      if (pollTimer) window.clearInterval(pollTimer);
      offMessage == null ? void 0 : offMessage();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["mini", { "mini--ready": Boolean(url.value) }])
        },
        [
          createElementVNode("video", {
            ref_key: "videoRef",
            ref: videoRef,
            class: "mini__video",
            src: url.value,
            muted: muted.value,
            loop: "",
            autoplay: "",
            playsinline: "",
            preload: "auto",
            onError,
            onLoadeddata: onLoaded
          }, null, 40, _hoisted_1),
          _cache[10] || (_cache[10] = createElementVNode(
            "div",
            { class: "mini__grad" },
            null,
            -1
            /* CACHED */
          )),
          _cache[11] || (_cache[11] = createElementVNode(
            "div",
            { class: "mini__drag" },
            null,
            -1
            /* CACHED */
          )),
          title.value ? (openBlock(), createElementBlock("div", _hoisted_2, [
            createElementVNode(
              "span",
              _hoisted_3,
              toDisplayString(index.value + 1) + "/" + toDisplayString(total.value),
              1
              /* TEXT */
            ),
            createElementVNode(
              "span",
              _hoisted_4,
              toDisplayString(title.value),
              1
              /* TEXT */
            )
          ])) : createCommentVNode("v-if", true),
          createElementVNode("div", _hoisted_5, [
            createElementVNode("button", {
              class: "mini__btn",
              title: "上一个",
              onClick: _cache[0] || (_cache[0] = withModifiers(($event) => send("prev"), ["stop"]))
            }, [..._cache[4] || (_cache[4] = [
              createElementVNode(
                "svg",
                {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round"
                },
                [
                  createElementVNode("path", { d: "M6 14.5l6-6 6 6" })
                ],
                -1
                /* CACHED */
              )
            ])]),
            createElementVNode("button", {
              class: "mini__btn",
              title: muted.value ? "打开声音" : "静音",
              onClick: withModifiers(toggleMute, ["stop"])
            }, [
              muted.value ? (openBlock(), createElementBlock("svg", _hoisted_7, [..._cache[5] || (_cache[5] = [
                createElementVNode(
                  "path",
                  { d: "M4 9.5h3.5L13 5v14L7.5 14.5H4z" },
                  null,
                  -1
                  /* CACHED */
                ),
                createElementVNode(
                  "path",
                  { d: "M16.5 9.5l5 5M21.5 9.5l-5 5" },
                  null,
                  -1
                  /* CACHED */
                )
              ])])) : (openBlock(), createElementBlock("svg", _hoisted_8, [..._cache[6] || (_cache[6] = [
                createElementVNode(
                  "path",
                  { d: "M4 9.5h3.5L13 5v14L7.5 14.5H4z" },
                  null,
                  -1
                  /* CACHED */
                ),
                createElementVNode(
                  "path",
                  { d: "M16.5 8.5a5 5 0 0 1 0 7" },
                  null,
                  -1
                  /* CACHED */
                )
              ])]))
            ], 8, _hoisted_6),
            createElementVNode("button", {
              class: "mini__btn mini__btn--refresh",
              title: "刷新",
              onClick: _cache[1] || (_cache[1] = withModifiers(($event) => send("refresh"), ["stop"]))
            }, [..._cache[7] || (_cache[7] = [
              createElementVNode(
                "svg",
                {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                },
                [
                  createElementVNode("path", { d: "M19.6 12a7.6 7.6 0 1 1-2.2-5.4" }),
                  createElementVNode("path", { d: "M19.8 4.4v4.2h-4.2" })
                ],
                -1
                /* CACHED */
              )
            ])]),
            createElementVNode("button", {
              class: "mini__btn",
              title: "下一个",
              onClick: _cache[2] || (_cache[2] = withModifiers(($event) => send("next"), ["stop"]))
            }, [..._cache[8] || (_cache[8] = [
              createElementVNode(
                "svg",
                {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round"
                },
                [
                  createElementVNode("path", { d: "M6 9.5l6 6 6-6" })
                ],
                -1
                /* CACHED */
              )
            ])])
          ]),
          createElementVNode("button", {
            class: "mini__close",
            title: "关闭",
            onClick: _cache[3] || (_cache[3] = withModifiers(($event) => send("close"), ["stop"]))
          }, [..._cache[9] || (_cache[9] = [
            createElementVNode(
              "svg",
              {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2.2",
                "stroke-linecap": "round"
              },
              [
                createElementVNode("path", { d: "M7 7l10 10M17 7L7 17" })
              ],
              -1
              /* CACHED */
            )
          ])]),
          !url.value && !error.value ? (openBlock(), createElementBlock("div", _hoisted_9, "取流中…")) : error.value ? (openBlock(), createElementBlock(
            "div",
            _hoisted_10,
            toDisplayString(error.value),
            1
            /* TEXT */
          )) : createCommentVNode("v-if", true)
        ],
        2
        /* CLASS */
      );
    };
  }
});
createApp(_sfc_main).mount("#app");
