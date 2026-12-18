import { d as defineComponent, r as ref, o as onMounted, A as nextTick, y as onBeforeUnmount, a as openBlock, c as createElementBlock, n as normalizeClass, j as createCommentVNode, f as createElementVNode, t as toDisplayString, w as withModifiers, _ as _export_sfc, e as createApp } from "./_plugin-vue_export-helper-B_Li4dLD.js";
const _hoisted_1 = ["src"];
const _hoisted_2 = ["src", "muted"];
const _hoisted_3 = { class: "mini__dragbar" };
const _hoisted_4 = {
  key: 0,
  class: "mini__idx num"
};
const _hoisted_5 = { class: "mini__controls" };
const _hoisted_6 = ["disabled"];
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
const _hoisted_9 = ["disabled"];
const _hoisted_10 = ["disabled"];
const _hoisted_11 = {
  key: 1,
  class: "mini__title"
};
const _hoisted_12 = { class: "mini__text" };
const _hoisted_13 = {
  key: 2,
  class: "mini__state"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "mini",
  setup(__props) {
    const url = ref("");
    const cover = ref("");
    const title = ref("");
    const index = ref(0);
    const total = ref(0);
    const error = ref("");
    const muted = ref(true);
    const busy = ref(false);
    const dragging = ref(false);
    const videoRef = ref(null);
    let stateTimer = null;
    let busyTimer = null;
    let closing = false;
    let removeMessage = null;
    let dragActive = false;
    let lastX = 0;
    let lastY = 0;
    let accX = 0;
    let accY = 0;
    let dragRaf = 0;
    function startDrag(event) {
      const target = event.target;
      if (target && target.closest && target.closest("button")) return;
      dragActive = true;
      lastX = event.clientX;
      lastY = event.clientY;
      accX = 0;
      accY = 0;
      const el = event.currentTarget;
      if (el && el.setPointerCapture) {
        try {
          el.setPointerCapture(event.pointerId);
        } catch (e) {
        }
      }
    }
    function moveDrag(event) {
      if (!dragActive) return;
      accX += event.clientX - lastX;
      accY += event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      if (!dragRaf) {
        dragRaf = window.requestAnimationFrame(() => {
          dragRaf = 0;
          const api = overlayApi();
          if (!api || !accX && !accY) return;
          const dx = accX;
          const dy = accY;
          accX = 0;
          accY = 0;
          void api.moveBy(dx, dy).catch(() => void 0);
        });
      }
    }
    function endDrag() {
      dragActive = false;
      accX = 0;
      accY = 0;
    }
    function clearTimers() {
      if (stateTimer) window.clearInterval(stateTimer);
      if (busyTimer) window.clearTimeout(busyTimer);
      stateTimer = null;
      busyTimer = null;
    }
    function overlayApi() {
      return window.aicode && window.aicode.overlay || null;
    }
    function apply(next) {
      if (!next) return;
      if (next.type && next.type !== "state") {
        if (next.type === "dragStart") dragging.value = true;
        else if (next.type === "dragEnd") dragging.value = false;
        return;
      }
      if (!next.item) {
        error.value = next.error || "主页面还没有播放队列";
        title.value = "";
        cover.value = "";
        url.value = "";
        return;
      }
      title.value = next.item.title || "";
      cover.value = next.item.cover || "";
      index.value = Number(next.index) || 0;
      total.value = Number(next.total) || 0;
      const nextUrl = next.play && next.play.url ? next.play.url : "";
      const nextError = next.error || "";
      if (nextUrl) {
        error.value = "";
        if (nextUrl !== url.value) {
          url.value = nextUrl;
          window.setTimeout(() => void tryPlay(), 60);
        }
      } else if (nextError) {
        error.value = nextError;
        url.value = "";
      }
    }
    async function tryPlay() {
      const video = videoRef.value;
      if (!video) return;
      video.muted = muted.value;
      try {
        await video.play();
      } catch (e) {
        if (!muted.value) {
          muted.value = true;
          video.muted = true;
          try {
            await video.play();
          } catch (e2) {
          }
        }
      }
    }
    async function toggleSound() {
      const video = videoRef.value;
      muted.value = !muted.value;
      if (video) {
        video.muted = muted.value;
        if (!muted.value) {
          try {
            await video.play();
          } catch (e) {
            muted.value = true;
            video.muted = true;
          }
        }
      }
    }
    function markBusy() {
      busy.value = true;
      if (busyTimer) window.clearTimeout(busyTimer);
      busyTimer = window.setTimeout(() => {
        busy.value = false;
      }, 520);
    }
    function send(action) {
      if (closing) return;
      const api = overlayApi();
      if (!api) return;
      if (action !== "state" && action !== "ready") markBusy();
      void api.postMessage({ action }).catch(() => {
        busy.value = false;
      });
    }
    async function closeOverlay() {
      if (closing) return;
      closing = true;
      clearTimers();
      const video = videoRef.value;
      if (video) video.pause();
      const api = overlayApi();
      if (!api) return;
      try {
        void api.postMessage({ action: "closed" }).catch(() => void 0);
      } catch (e) {
      }
      try {
        await api.close();
      } catch (e) {
      }
    }
    function onError() {
      error.value = "视频加载失败";
    }
    function onLoaded() {
      error.value = "";
      void tryPlay();
    }
    function onEnded() {
      send("next");
    }
    async function syncDragRegion() {
      const api = overlayApi();
      if (!api) return;
      const width = Math.max(48, window.innerWidth - 36);
      const height = 26;
      try {
        await api.setDragRegion({ left: 0, top: 0, width, height });
      } catch (e) {
      }
      try {
        const info = await api.self();
      } catch (e) {
      }
    }
    onMounted(async () => {
      const api = overlayApi();
      if (api && typeof api.onMessage === "function") {
        removeMessage = api.onMessage((message) => apply(message));
      }
      await nextTick();
      window.setTimeout(() => void syncDragRegion(), 80);
      send("ready");
      stateTimer = window.setInterval(() => send("state"), 4e3);
      window.addEventListener("resize", syncDragRegion);
    });
    onBeforeUnmount(() => {
      clearTimers();
      window.removeEventListener("resize", syncDragRegion);
      removeMessage == null ? void 0 : removeMessage();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["mini", { "mini--ready": Boolean(url.value), "mini--drag": dragging.value }]),
          onPointerdown: startDrag,
          onPointermove: moveDrag,
          onPointerup: endDrag,
          onPointercancel: endDrag
        },
        [
          cover.value && !url.value ? (openBlock(), createElementBlock("img", {
            key: 0,
            class: "mini__cover",
            src: cover.value,
            alt: ""
          }, null, 8, _hoisted_1)) : createCommentVNode("v-if", true),
          createElementVNode("video", {
            ref_key: "videoRef",
            ref: videoRef,
            class: "mini__video",
            src: url.value || void 0,
            muted: muted.value,
            autoplay: "",
            playsinline: "",
            "webkit-playsinline": "",
            preload: "auto",
            onError,
            onLoadeddata: onLoaded,
            onEnded
          }, null, 40, _hoisted_2),
          _cache[13] || (_cache[13] = createElementVNode(
            "div",
            { class: "mini__grad" },
            null,
            -1
            /* CACHED */
          )),
          createCommentVNode(" 顶部拖拽条：宿主原生拖动层覆盖在这里，右侧留出关闭按钮 "),
          createElementVNode("div", _hoisted_3, [
            _cache[4] || (_cache[4] = createElementVNode(
              "span",
              { class: "mini__grip" },
              [
                createElementVNode("i"),
                createElementVNode("i"),
                createElementVNode("i"),
                createElementVNode("i"),
                createElementVNode("i"),
                createElementVNode("i")
              ],
              -1
              /* CACHED */
            )),
            total.value ? (openBlock(), createElementBlock(
              "span",
              _hoisted_4,
              toDisplayString(index.value + 1) + "/" + toDisplayString(total.value),
              1
              /* TEXT */
            )) : createCommentVNode("v-if", true)
          ]),
          createElementVNode("button", {
            class: "mini__close",
            "aria-label": "关闭悬浮窗",
            onClick: withModifiers(closeOverlay, ["stop"])
          }, [..._cache[5] || (_cache[5] = [
            createElementVNode(
              "svg",
              {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2.5",
                "stroke-linecap": "round"
              },
              [
                createElementVNode("path", { d: "M7 7l10 10M17 7L7 17" })
              ],
              -1
              /* CACHED */
            )
          ])]),
          createElementVNode("div", _hoisted_5, [
            createElementVNode("button", {
              class: "mini__btn",
              disabled: busy.value,
              "aria-label": "上一个",
              onClick: _cache[0] || (_cache[0] = withModifiers(($event) => send("prev"), ["stop"]))
            }, [..._cache[6] || (_cache[6] = [
              createElementVNode(
                "svg",
                {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2.4",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                },
                [
                  createElementVNode("path", { d: "M6 14.5l6-6 6 6" })
                ],
                -1
                /* CACHED */
              )
            ])], 8, _hoisted_6),
            createElementVNode(
              "button",
              {
                class: normalizeClass(["mini__btn", { "is-on": !muted.value }]),
                "aria-label": "声音",
                onClick: withModifiers(toggleSound, ["stop"])
              },
              [
                muted.value ? (openBlock(), createElementBlock("svg", _hoisted_7, [..._cache[7] || (_cache[7] = [
                  createElementVNode(
                    "path",
                    { d: "M4.8 9.6h2.9L11.6 6.4v11.2L7.7 14.4H4.8z" },
                    null,
                    -1
                    /* CACHED */
                  ),
                  createElementVNode(
                    "path",
                    { d: "M15.6 9.4l4.8 5.2M20.4 9.4l-4.8 5.2" },
                    null,
                    -1
                    /* CACHED */
                  )
                ])])) : (openBlock(), createElementBlock("svg", _hoisted_8, [..._cache[8] || (_cache[8] = [
                  createElementVNode(
                    "path",
                    { d: "M4.8 9.6h2.9L11.6 6.4v11.2L7.7 14.4H4.8z" },
                    null,
                    -1
                    /* CACHED */
                  ),
                  createElementVNode(
                    "path",
                    { d: "M15.2 9a4.4 4.4 0 0 1 0 6" },
                    null,
                    -1
                    /* CACHED */
                  ),
                  createElementVNode(
                    "path",
                    { d: "M17.8 6.6a8 8 0 0 1 0 10.8" },
                    null,
                    -1
                    /* CACHED */
                  )
                ])]))
              ],
              2
              /* CLASS */
            ),
            createElementVNode("button", {
              class: "mini__btn",
              disabled: busy.value,
              "aria-label": "刷新",
              onClick: _cache[1] || (_cache[1] = withModifiers(($event) => send("refresh"), ["stop"]))
            }, [..._cache[9] || (_cache[9] = [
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
            ])], 8, _hoisted_9),
            createElementVNode("button", {
              class: "mini__btn",
              disabled: busy.value,
              "aria-label": "下一个",
              onClick: _cache[2] || (_cache[2] = withModifiers(($event) => send("next"), ["stop"]))
            }, [..._cache[10] || (_cache[10] = [
              createElementVNode(
                "svg",
                {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2.4",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                },
                [
                  createElementVNode("path", { d: "M6 9.5l6 6 6-6" })
                ],
                -1
                /* CACHED */
              )
            ])], 8, _hoisted_10)
          ]),
          title.value ? (openBlock(), createElementBlock("div", _hoisted_11, [
            createElementVNode(
              "span",
              _hoisted_12,
              toDisplayString(title.value),
              1
              /* TEXT */
            )
          ])) : createCommentVNode("v-if", true),
          !url.value && !error.value ? (openBlock(), createElementBlock("div", _hoisted_13, [..._cache[11] || (_cache[11] = [
            createElementVNode(
              "span",
              { class: "mini__spinner" },
              null,
              -1
              /* CACHED */
            ),
            createElementVNode(
              "span",
              null,
              "取流中…",
              -1
              /* CACHED */
            )
          ])])) : error.value ? (openBlock(), createElementBlock("div", {
            key: 3,
            class: "mini__state mini__state--err",
            onClick: _cache[3] || (_cache[3] = withModifiers(($event) => send("refresh"), ["stop"]))
          }, [
            createElementVNode(
              "span",
              null,
              toDisplayString(error.value),
              1
              /* TEXT */
            ),
            _cache[12] || (_cache[12] = createElementVNode(
              "em",
              null,
              "点击重试",
              -1
              /* CACHED */
            ))
          ])) : createCommentVNode("v-if", true)
        ],
        34
        /* CLASS, NEED_HYDRATION */
      );
    };
  }
});
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c076025c"]]);
createApp(App).mount("#app");
