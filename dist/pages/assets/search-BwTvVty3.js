import { d as defineComponent, a as ref, m as computed, o as onMounted, b as openBlock, c as createElementBlock, e as createElementVNode, h as createVNode, g as createTextVNode, z as withDirectives, A as withKeys, B as vModelText, q as createCommentVNode, u as unref, F as Fragment, i as renderList, t as toDisplayString, k as createApp } from "./_aicode-vue-global-CU8ROXQu.js";
import { I as Icon, _ as _export_sfc } from "./defaults-CZ_1IBGt.js";
import { O as searchState, f as flow, w as fmtTime, i as fmtCount, P as resolveAndPlay, Q as runSearch, H as pushToast, I as pushError, R as playSearchItem } from "./state-C4N70wH9.js";
const _hoisted_1 = { class: "sf-page" };
const _hoisted_2 = { class: "sf-page__bar" };
const _hoisted_3 = { class: "search" };
const _hoisted_4 = { class: "search" };
const _hoisted_5 = { class: "field" };
const _hoisted_6 = ["placeholder"];
const _hoisted_7 = { class: "row quick-row" };
const _hoisted_8 = {
  key: 0,
  class: "history"
};
const _hoisted_9 = { class: "history__chips" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = {
  key: 1,
  class: "skeleton"
};
const _hoisted_12 = {
  key: 2,
  class: "err"
};
const _hoisted_13 = {
  key: 3,
  class: "results"
};
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "result__cover" };
const _hoisted_16 = ["src"];
const _hoisted_17 = { class: "result__dur num" };
const _hoisted_18 = { class: "result__body" };
const _hoisted_19 = { class: "result__title" };
const _hoisted_20 = { class: "result__author" };
const _hoisted_21 = { class: "result__stats" };
const _hoisted_22 = { class: "num" };
const _hoisted_23 = { class: "num" };
const _hoisted_24 = {
  key: 4,
  class: "empty"
};
const _hoisted_25 = { class: "empty__icon" };
const _hoisted_26 = { class: "empty__title" };
const _hoisted_27 = { class: "empty__text" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "search",
  setup(__props) {
    function goBack() {
      try {
        void window.aicode.ui.close();
      } catch (e) {
        window.history.back();
      }
    }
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
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createElementVNode("header", _hoisted_2, [
          createElementVNode("button", {
            class: "sf-page__back",
            title: "返回",
            onClick: goBack
          }, [
            createVNode(Icon, {
              name: "chevronLeft",
              size: 18
            })
          ]),
          _cache[5] || (_cache[5] = createElementVNode(
            "div",
            { class: "sf-page__title" },
            [
              createElementVNode("strong", null, "搜索"),
              createElementVNode("span", null, "B 站全站视频搜索")
            ],
            -1
            /* CACHED */
          )),
          createElementVNode("button", {
            class: "sf-page__close",
            title: "关闭",
            onClick: goBack
          }, [
            createVNode(Icon, {
              name: "close",
              size: 16
            })
          ])
        ]),
        createElementVNode("div", _hoisted_3, [
          _cache[9] || (_cache[9] = createTextVNode(
            " '\"> ",
            -1
            /* CACHED */
          )),
          createElementVNode("div", _hoisted_4, [
            createElementVNode("div", _hoisted_5, [
              createVNode(Icon, {
                name: "search",
                size: 16
              }),
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => keyword.value = $event),
                placeholder: isLinkMode.value ? "粘贴分享链接或文案" : "搜视频、UP 主、关键词",
                onKeydown: withKeys(submit, ["enter"])
              }, null, 40, _hoisted_6), [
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
            createElementVNode("div", _hoisted_7, [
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
            unref(searchState).history.length && !unref(searchState).items.length ? (openBlock(), createElementBlock("div", _hoisted_8, [
              _cache[7] || (_cache[7] = createElementVNode(
                "span",
                { class: "history__label" },
                "最近搜索",
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_9, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(searchState).history, (word) => {
                    return openBlock(), createElementBlock("button", {
                      key: word,
                      class: "chip",
                      onClick: ($event) => quick(word)
                    }, toDisplayString(word), 9, _hoisted_10);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ])) : createCommentVNode("v-if", true),
            unref(searchState).loading ? (openBlock(), createElementBlock("div", _hoisted_11, [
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
            ])) : unref(searchState).error ? (openBlock(), createElementBlock("div", _hoisted_12, [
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
            ])) : unref(searchState).items.length ? (openBlock(), createElementBlock("ul", _hoisted_13, [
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
                      createElementVNode("div", _hoisted_15, [
                        createElementVNode("img", {
                          src: item.cover,
                          alt: "",
                          loading: "lazy",
                          onError: hideImg
                        }, null, 40, _hoisted_16),
                        createElementVNode(
                          "span",
                          _hoisted_17,
                          toDisplayString(unref(fmtTime)(item.duration)),
                          1
                          /* TEXT */
                        )
                      ]),
                      createElementVNode("div", _hoisted_18, [
                        createElementVNode(
                          "p",
                          _hoisted_19,
                          toDisplayString(item.title),
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "span",
                          _hoisted_20,
                          toDisplayString(item.author),
                          1
                          /* TEXT */
                        ),
                        createElementVNode("div", _hoisted_21, [
                          createElementVNode("span", _hoisted_22, [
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
                          createElementVNode("span", _hoisted_23, [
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
                    ], 8, _hoisted_14)
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])) : (openBlock(), createElementBlock("div", _hoisted_24, [
              createElementVNode("div", _hoisted_25, [
                createVNode(Icon, {
                  name: "compass",
                  size: 22
                })
              ]),
              createElementVNode(
                "p",
                _hoisted_26,
                toDisplayString(isLinkMode.value ? "粘贴链接直接播" : "搜点什么"),
                1
                /* TEXT */
              ),
              createElementVNode(
                "p",
                _hoisted_27,
                toDisplayString(isLinkMode.value ? "在抖音/快手点「分享 → 复制链接」，回来粘贴即可。插件会在容器里跟随跳转并解析直链。" : "B 站搜索不需要登录，输入关键词回车即可。"),
                1
                /* TEXT */
              )
            ]))
          ])
        ])
      ]);
    };
  }
});
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b2a8b71d"]]);
createApp(App).mount("#app");
