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
import { d as defineComponent, a as ref, l as computed, o as onMounted, b as openBlock, x as createBlock, u as unref, v as withCtx, e as createElementVNode, c as createElementBlock, F as Fragment, i as renderList, j as normalizeClass, h as createVNode, t as toDisplayString, n as normalizeStyle, g as createTextVNode, q as createCommentVNode } from "./_aicode-vue-global-Dh-2zMaD.js";
import { N as historyState, J as loadHistory, S as SheetShell, u as ui, y as fmtTime, t as timeAgo, O as clearHistory } from "./index-Ca31X1Vv.js";
import { I as Icon, _ as _export_sfc } from "./defaults-AJb0l3Y9.js";
const _hoisted_1 = { class: "tabs" };
const _hoisted_2 = ["onClick"];
const _hoisted_3 = { key: 0 };
const _hoisted_4 = {
  key: 0,
  class: "skel",
  style: { "height": "90px" }
};
const _hoisted_5 = {
  key: 1,
  class: "list"
};
const _hoisted_6 = { class: "row__cover" };
const _hoisted_7 = ["src"];
const _hoisted_8 = { class: "row__pos num" };
const _hoisted_9 = { class: "row__body" };
const _hoisted_10 = { class: "row__title" };
const _hoisted_11 = { class: "row__meta" };
const _hoisted_12 = { class: "row__progress" };
const _hoisted_13 = {
  key: 2,
  class: "empty"
};
const _hoisted_14 = {
  key: 1,
  class: "stats"
};
const _hoisted_15 = { class: "stat-card__head" };
const _hoisted_16 = { class: "stat-card__min num" };
const _hoisted_17 = { class: "stat-card__grid" };
const _hoisted_18 = { class: "num" };
const _hoisted_19 = { class: "num" };
const _hoisted_20 = { class: "num" };
const _hoisted_21 = { class: "num" };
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
const _sfc_main = /* @__PURE__ */ defineComponent({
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
          createElementVNode("div", _hoisted_1, [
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
                ], 10, _hoisted_2);
              }),
              64
              /* STABLE_FRAGMENT */
            ))
          ]),
          active.value === "history" ? (openBlock(), createElementBlock("div", _hoisted_3, [
            unref(historyState).loading ? (openBlock(), createElementBlock("div", _hoisted_4)) : unref(historyState).items.length ? (openBlock(), createElementBlock("ul", _hoisted_5, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(historyState).items, (row) => {
                  return openBlock(), createElementBlock("li", {
                    key: "".concat(row.platform, "-").concat(row.id),
                    class: "row"
                  }, [
                    createElementVNode("div", _hoisted_6, [
                      createElementVNode("img", {
                        src: row.cover,
                        alt: "",
                        loading: "lazy",
                        onError: hideImg
                      }, null, 40, _hoisted_7),
                      createElementVNode(
                        "span",
                        _hoisted_8,
                        toDisplayString(unref(fmtTime)(row.position)),
                        1
                        /* TEXT */
                      )
                    ]),
                    createElementVNode("div", _hoisted_9, [
                      createElementVNode(
                        "p",
                        _hoisted_10,
                        toDisplayString(row.title),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_11,
                        toDisplayString(row.author) + " · " + toDisplayString(unref(timeAgo)(row.at)),
                        1
                        /* TEXT */
                      ),
                      createElementVNode("div", _hoisted_12, [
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
            ])) : (openBlock(), createElementBlock("div", _hoisted_13, [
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
          ])) : active.value === "stats" ? (openBlock(), createElementBlock("div", _hoisted_14, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(platformStats.value, (platform) => {
                return openBlock(), createElementBlock("div", {
                  key: platform.id,
                  class: "stat-card"
                }, [
                  createElementVNode("div", _hoisted_15, [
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
                      _hoisted_16,
                      toDisplayString(Math.round(platform.seconds / 60)) + " 分钟",
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode("div", _hoisted_17, [
                    createElementVNode("div", null, [
                      createElementVNode(
                        "strong",
                        _hoisted_18,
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
                        _hoisted_19,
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
                        _hoisted_20,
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
                        _hoisted_21,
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
const HistorySheet = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-af520511"]]);
export {
  HistorySheet as default
};
