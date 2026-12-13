import { d as defineComponent, a as ref, o as onMounted, b as openBlock, x as createBlock, u as unref, v as withCtx, e as createElementVNode, c as createElementBlock, h as createVNode, q as createCommentVNode, F as Fragment, i as renderList, j as normalizeClass, t as toDisplayString, g as createTextVNode } from "./_aicode-vue-global-Dh-2zMaD.js";
import { S as SheetShell, u as ui, j as rpc } from "./index-Ca31X1Vv.js";
import { I as Icon, _ as _export_sfc } from "./defaults-AJb0l3Y9.js";
const _hoisted_1 = { class: "diag" };
const _hoisted_2 = {
  key: 0,
  class: "empty"
};
const _hoisted_3 = { class: "entry__head" };
const _hoisted_4 = { class: "entry__method" };
const _hoisted_5 = { class: "entry__ms num" };
const _hoisted_6 = { class: "entry__size num" };
const _hoisted_7 = { class: "entry__url" };
const _hoisted_8 = {
  key: 0,
  class: "entry__err"
};
const _hoisted_9 = { class: "entry__foot" };
const _hoisted_10 = { class: "entry__plat" };
const _hoisted_11 = { class: "entry__time" };
const _sfc_main = /* @__PURE__ */ defineComponent({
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
          createElementVNode("div", _hoisted_1, [
            !entries.value.length ? (openBlock(), createElementBlock("div", _hoisted_2, [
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
                  createElementVNode("div", _hoisted_3, [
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
                      _hoisted_4,
                      toDisplayString(entry.method),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_5,
                      toDisplayString(entry.ms) + "ms",
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_6,
                      toDisplayString(formatBytes(entry.bytes)),
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode(
                    "p",
                    _hoisted_7,
                    toDisplayString(shortUrl(entry.url)),
                    1
                    /* TEXT */
                  ),
                  entry.error ? (openBlock(), createElementBlock(
                    "p",
                    _hoisted_8,
                    toDisplayString(entry.error),
                    1
                    /* TEXT */
                  )) : createCommentVNode("v-if", true),
                  createElementVNode("div", _hoisted_9, [
                    createElementVNode(
                      "span",
                      _hoisted_10,
                      toDisplayString(entry.platform),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_11,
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
const DiagSheet = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f9eaf4e5"]]);
export {
  DiagSheet as default
};
