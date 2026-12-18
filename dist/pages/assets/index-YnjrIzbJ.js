import { d as defineComponent, a as openBlock, c as createElementBlock, f as createElementVNode, u as unref, n as normalizeClass, b as createVNode, g as createBlock, _ as _export_sfc, r as ref, h as computed, o as onMounted, t as toDisplayString, F as Fragment, i as renderList, j as createCommentVNode, w as withModifiers, T as Transition, k as withCtx, l as createTextVNode, m as withDirectives, p as withKeys, v as vModelText, q as normalizeStyle, s as reactive, x as watch, y as onBeforeUnmount, z as createStaticVNode, A as nextTick, B as renderSlot, C as Teleport, D as TransitionGroup, E as vShow, e as createApp } from "./_plugin-vue_export-helper-B_Li4dLD.js";
import { b as setView, u as ui, I as Icon, f as flow, s as settings, l as loadFeed, c as switchChannel, d as fmtTime, e as fmtCount, g as loadMoreFeed, p as patchSettings, o as openDetail, r as rpc, h as pushToast, i as pushError, j as loadHot, k as loadHotWords, m as doSearch, n as loadUserData, q as authed, t as timeAgo, v as openPage, w as currentItem, x as logout, y as clearHistory, z as normalizeError, A as requireLogin, B as actCommentAdd, C as saveItemProgress, D as backPage, E as fmtFullDate, F as syncOverlayQueue, G as openPlayer, H as loadDanmakuFor, J as actLike, K as actCoin, L as actFav, M as actFollow, N as actShare, O as videoEl, P as refreshOverlayStatus, Q as flushProgress, R as nextVideo, T as closePlayer, U as toggleLike, V as giveCoin, W as toggleFav, X as shareCurrent, Y as toggleFollow, Z as toggleDanmaku, _ as toggleOverlay, $ as saveProgress, a0 as startCurrent, a1 as prevVideo, a2 as seekTo, a3 as togglePlay, a4 as seekBy, a5 as flash, a6 as refreshAccount, a7 as submitNote, a8 as loadDiag, a9 as setQuality, aa as saveCurrentVideo, ab as toasts, ac as refreshAuth, S as SettingsTab, a as applyTheme } from "./base-BuX28dj9.js";
const _hoisted_1$j = {
  class: "nav",
  role: "tablist"
};
const _hoisted_2$j = ["src"];
const _sfc_main$k = /* @__PURE__ */ defineComponent({
  __name: "AppNav",
  setup(__props) {
    return (_ctx, _cache) => {
      var _a;
      return openBlock(), createElementBlock("nav", _hoisted_1$j, [
        createElementVNode(
          "button",
          {
            class: normalizeClass(["nav__item", { "is-on": unref(ui).view === "home" }]),
            onClick: _cache[0] || (_cache[0] = ($event) => unref(setView)("home"))
          },
          [
            createVNode(Icon, {
              name: "home",
              size: 21,
              stroke: unref(ui).view === "home" ? 2 : 1.7
            }, null, 8, ["stroke"]),
            _cache[5] || (_cache[5] = createElementVNode(
              "span",
              null,
              "首页",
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
            class: normalizeClass(["nav__item", { "is-on": unref(ui).view === "hot" }]),
            onClick: _cache[1] || (_cache[1] = ($event) => unref(setView)("hot"))
          },
          [
            createVNode(Icon, {
              name: "flame",
              size: 21,
              stroke: unref(ui).view === "hot" ? 2 : 1.7
            }, null, 8, ["stroke"]),
            _cache[6] || (_cache[6] = createElementVNode(
              "span",
              null,
              "热门",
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
            class: normalizeClass(["nav__mid", { "is-on": unref(ui).view === "search" }]),
            "aria-label": "搜索",
            onClick: _cache[2] || (_cache[2] = ($event) => unref(setView)("search"))
          },
          [
            createVNode(Icon, {
              name: "search",
              size: 22,
              stroke: 2
            })
          ],
          2
          /* CLASS */
        ),
        createElementVNode(
          "button",
          {
            class: normalizeClass(["nav__item", { "is-on": unref(ui).view === "me" }]),
            onClick: _cache[3] || (_cache[3] = ($event) => unref(setView)("me"))
          },
          [
            createElementVNode(
              "span",
              {
                class: normalizeClass(["nav__avatar", { "is-on": unref(ui).view === "me" }])
              },
              [
                ((_a = unref(flow).status) == null ? void 0 : _a.avatar) ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: unref(flow).status.avatar,
                  alt: ""
                }, null, 8, _hoisted_2$j)) : (openBlock(), createBlock(Icon, {
                  key: 1,
                  name: "user",
                  size: 19
                }))
              ],
              2
              /* CLASS */
            ),
            _cache[7] || (_cache[7] = createElementVNode(
              "span",
              null,
              "我的",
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
            class: normalizeClass(["nav__item", { "is-on": unref(ui).view === "settings" }]),
            onClick: _cache[4] || (_cache[4] = ($event) => unref(setView)("settings"))
          },
          [
            createVNode(Icon, {
              name: "settings",
              size: 21,
              stroke: unref(ui).view === "settings" ? 2 : 1.7
            }, null, 8, ["stroke"]),
            _cache[8] || (_cache[8] = createElementVNode(
              "span",
              null,
              "设置",
              -1
              /* CACHED */
            ))
          ],
          2
          /* CLASS */
        )
      ]);
    };
  }
});
const AppNav = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["__scopeId", "data-v-56a753c4"]]);
const _hoisted_1$i = { class: "home" };
const _hoisted_2$i = { class: "head" };
const _hoisted_3$i = ["src"];
const _hoisted_4$g = { class: "channels" };
const _hoisted_5$e = ["onClick"];
const _hoisted_6$e = ["title"];
const _hoisted_7$e = {
  key: 0,
  class: "notice"
};
const _hoisted_8$e = { class: "resume__cover" };
const _hoisted_9$e = ["src"];
const _hoisted_10$d = { class: "resume__play" };
const _hoisted_11$c = { class: "resume__text" };
const _hoisted_12$c = { class: "resume__meta" };
const _hoisted_13$c = {
  key: 3,
  class: "error"
};
const _hoisted_14$c = { class: "error__icon" };
const _hoisted_15$c = {
  key: 4,
  class: "error"
};
const _hoisted_16$c = { class: "error__icon" };
const _hoisted_17$b = ["onClick"];
const _hoisted_18$b = { class: "card__cover" };
const _hoisted_19$a = ["src"];
const _hoisted_20$a = { class: "card__dur num" };
const _hoisted_21$9 = {
  key: 0,
  class: "card__tag"
};
const _hoisted_22$9 = ["onClick"];
const _hoisted_23$7 = ["onClick"];
const _hoisted_24$6 = ["onClick"];
const _hoisted_25$6 = { class: "card__title" };
const _hoisted_26$6 = { class: "card__meta" };
const _hoisted_27$5 = { class: "card__up" };
const _hoisted_28$4 = { class: "card__stats num" };
const _hoisted_29$4 = { class: "foot" };
const _hoisted_30$4 = ["disabled"];
const _hoisted_31$4 = {
  key: 1,
  class: "dim"
};
const _sfc_main$j = /* @__PURE__ */ defineComponent({
  __name: "HomeTab",
  setup(__props) {
    const channels = [
      { id: "popular", name: "推荐" },
      { id: "ranking", name: "热门" },
      { id: "weekly", name: "每周必看" }
    ];
    const scrollRef = ref(null);
    const menuFor = ref("");
    const gridClass = computed(() => settings.feedColumns === 1 ? "grid--one" : "grid--two");
    function refresh() {
      void loadFeed(true);
    }
    function toggleCols() {
      patchSettings({ feedColumns: settings.feedColumns === 2 ? 1 : 2 }, true);
    }
    function onScroll() {
      const el = scrollRef.value;
      if (!el) return;
      if (el.scrollTop + el.clientHeight > el.scrollHeight - 420 && flow.feed.next && !flow.feed.loadingMore) {
        void loadMoreFeed();
      }
      if (menuFor.value && el.scrollTop > 0) menuFor.value = "";
    }
    function continueWatch() {
      const resume = flow.resume;
      if (!resume) return;
      openDetail(resume.item, resume.position);
    }
    function openItem(item) {
      openDetail(item);
    }
    async function act(item, action) {
      menuFor.value = "";
      if (action === "share") {
        try {
          await rpc("feed.share", { item });
          pushToast("链接已复制", "ok");
        } catch (error) {
          pushError(error);
        }
        return;
      }
      if (action === "hide") {
        flow.feed.items = flow.feed.items.filter((row) => row.id !== item.id);
        pushToast("已减少此类推荐", "info");
      }
    }
    function hideImg(event) {
      const img = event.target;
      img.style.opacity = "0";
    }
    onMounted(() => {
      if (!flow.feed.loaded && !flow.feed.loading) void loadFeed(true);
    });
    return (_ctx, _cache) => {
      var _a;
      return openBlock(), createElementBlock("div", _hoisted_1$i, [
        createElementVNode("header", _hoisted_2$i, [
          createElementVNode("button", {
            class: "searchbar",
            onClick: _cache[0] || (_cache[0] = ($event) => unref(setView)("search"))
          }, [
            createVNode(Icon, {
              name: "search",
              size: 16
            }),
            createElementVNode(
              "span",
              null,
              toDisplayString(unref(flow).search.keyword || "搜索视频、UP 主"),
              1
              /* TEXT */
            )
          ]),
          createElementVNode("button", {
            class: "head__btn",
            title: "刷新",
            onClick: refresh
          }, [
            createVNode(Icon, {
              name: "refresh",
              size: 18,
              class: normalizeClass({ spin: unref(flow).feed.loading })
            }, null, 8, ["class"])
          ]),
          createElementVNode("button", {
            class: "ava",
            onClick: _cache[1] || (_cache[1] = ($event) => unref(setView)("me"))
          }, [
            ((_a = unref(flow).status) == null ? void 0 : _a.avatar) ? (openBlock(), createElementBlock("img", {
              key: 0,
              src: unref(flow).status.avatar,
              alt: ""
            }, null, 8, _hoisted_3$i)) : (openBlock(), createBlock(Icon, {
              key: 1,
              name: "user",
              size: 17
            }))
          ])
        ]),
        createElementVNode("div", _hoisted_4$g, [
          (openBlock(), createElementBlock(
            Fragment,
            null,
            renderList(channels, (ch) => {
              return createElementVNode("button", {
                key: ch.id,
                class: normalizeClass(["channel", { "is-on": unref(flow).channel === ch.id }]),
                onClick: ($event) => unref(switchChannel)(ch.id)
              }, toDisplayString(ch.name), 11, _hoisted_5$e);
            }),
            64
            /* STABLE_FRAGMENT */
          )),
          _cache[4] || (_cache[4] = createElementVNode(
            "span",
            { class: "channels__spacer" },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode("button", {
            class: "channels__toggle",
            title: unref(settings).feedColumns === 2 ? "单列" : "双列",
            onClick: toggleCols
          }, [
            createVNode(Icon, {
              name: "grid",
              size: 15
            }),
            createElementVNode(
              "span",
              null,
              toDisplayString(unref(settings).feedColumns === 2 ? "双列" : "单列"),
              1
              /* TEXT */
            )
          ], 8, _hoisted_6$e)
        ]),
        createElementVNode(
          "div",
          {
            ref_key: "scrollRef",
            ref: scrollRef,
            class: "scroll",
            onScrollPassive: onScroll
          },
          [
            unref(flow).feed.notes.length && !unref(flow).feed.error ? (openBlock(), createElementBlock("div", _hoisted_7$e, [
              createVNode(Icon, {
                name: "info",
                size: 12
              }),
              createElementVNode(
                "span",
                null,
                toDisplayString(unref(flow).feed.notes[0]),
                1
                /* TEXT */
              )
            ])) : createCommentVNode("v-if", true),
            unref(flow).resume && unref(flow).feed.loaded ? (openBlock(), createElementBlock("button", {
              key: 1,
              class: "resume",
              onClick: continueWatch
            }, [
              createElementVNode("div", _hoisted_8$e, [
                createElementVNode("img", {
                  src: unref(flow).resume.item.cover,
                  alt: ""
                }, null, 8, _hoisted_9$e),
                createElementVNode("span", _hoisted_10$d, [
                  createVNode(Icon, {
                    name: "play",
                    size: 18
                  })
                ])
              ]),
              createElementVNode("div", _hoisted_11$c, [
                _cache[5] || (_cache[5] = createElementVNode(
                  "span",
                  { class: "resume__tag" },
                  "继续观看",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "strong",
                  null,
                  toDisplayString(unref(flow).resume.item.title),
                  1
                  /* TEXT */
                ),
                createElementVNode(
                  "span",
                  _hoisted_12$c,
                  "上次看到 " + toDisplayString(unref(fmtTime)(unref(flow).resume.position)),
                  1
                  /* TEXT */
                )
              ])
            ])) : createCommentVNode("v-if", true),
            unref(flow).feed.loading && !unref(flow).feed.items.length ? (openBlock(), createElementBlock(
              "div",
              {
                key: 2,
                class: normalizeClass(["grid", gridClass.value])
              },
              [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(8, (i) => {
                    return createElementVNode("div", {
                      key: i,
                      class: "skeleton"
                    }, [..._cache[6] || (_cache[6] = [
                      createElementVNode(
                        "div",
                        { class: "skel skeleton__cover" },
                        null,
                        -1
                        /* CACHED */
                      ),
                      createElementVNode(
                        "div",
                        {
                          class: "skel skeleton__line",
                          style: { "width": "88%" }
                        },
                        null,
                        -1
                        /* CACHED */
                      ),
                      createElementVNode(
                        "div",
                        {
                          class: "skel skeleton__line",
                          style: { "width": "52%" }
                        },
                        null,
                        -1
                        /* CACHED */
                      )
                    ])]);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                ))
              ],
              2
              /* CLASS */
            )) : unref(flow).feed.error && !unref(flow).feed.items.length ? (openBlock(), createElementBlock("div", _hoisted_13$c, [
              createElementVNode("span", _hoisted_14$c, [
                createVNode(Icon, {
                  name: "wifiOff",
                  size: 22
                })
              ]),
              _cache[7] || (_cache[7] = createElementVNode(
                "strong",
                null,
                "内容没加载出来",
                -1
                /* CACHED */
              )),
              createElementVNode(
                "p",
                null,
                toDisplayString(unref(flow).feed.error),
                1
                /* TEXT */
              ),
              createElementVNode("button", {
                class: "btn-primary",
                onClick: refresh
              }, "重新加载")
            ])) : !unref(flow).feed.items.length && unref(flow).feed.loaded ? (openBlock(), createElementBlock("div", _hoisted_15$c, [
              createElementVNode("span", _hoisted_16$c, [
                createVNode(Icon, {
                  name: "film",
                  size: 22
                })
              ]),
              _cache[8] || (_cache[8] = createElementVNode(
                "strong",
                null,
                "这个频道暂时没有内容",
                -1
                /* CACHED */
              )),
              _cache[9] || (_cache[9] = createElementVNode(
                "p",
                null,
                "换一个频道看看，或稍后再刷新。",
                -1
                /* CACHED */
              ))
            ])) : (openBlock(), createElementBlock(
              "div",
              {
                key: 5,
                class: normalizeClass(["grid", gridClass.value])
              },
              [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(flow).feed.items, (item, index) => {
                    return openBlock(), createElementBlock("article", {
                      key: item.id,
                      class: "card",
                      onClick: ($event) => openItem(item)
                    }, [
                      createElementVNode("div", _hoisted_18$b, [
                        createElementVNode("img", {
                          src: item.cover,
                          alt: "",
                          loading: "lazy",
                          onError: hideImg
                        }, null, 40, _hoisted_19$a),
                        createElementVNode(
                          "span",
                          _hoisted_20$a,
                          toDisplayString(unref(fmtTime)(item.duration)),
                          1
                          /* TEXT */
                        ),
                        item.tname ? (openBlock(), createElementBlock(
                          "span",
                          _hoisted_21$9,
                          toDisplayString(item.tname),
                          1
                          /* TEXT */
                        )) : createCommentVNode("v-if", true),
                        createElementVNode("button", {
                          class: "card__more",
                          onClick: withModifiers(($event) => menuFor.value = menuFor.value === item.id ? "" : item.id, ["stop"])
                        }, [
                          createVNode(Icon, {
                            name: "moreVertical",
                            size: 15
                          })
                        ], 8, _hoisted_22$9),
                        createVNode(
                          Transition,
                          { name: "fade" },
                          {
                            default: withCtx(() => [
                              menuFor.value === item.id ? (openBlock(), createElementBlock("div", {
                                key: 0,
                                class: "card__menu",
                                onClick: _cache[2] || (_cache[2] = withModifiers(() => {
                                }, ["stop"]))
                              }, [
                                createElementVNode("button", {
                                  onClick: ($event) => act(item, "share")
                                }, [
                                  createVNode(Icon, {
                                    name: "share",
                                    size: 13
                                  }),
                                  _cache[10] || (_cache[10] = createTextVNode(
                                    " 分享",
                                    -1
                                    /* CACHED */
                                  ))
                                ], 8, _hoisted_23$7),
                                createElementVNode("button", {
                                  onClick: ($event) => act(item, "hide")
                                }, [
                                  createVNode(Icon, {
                                    name: "eyeOff",
                                    size: 13
                                  }),
                                  _cache[11] || (_cache[11] = createTextVNode(
                                    " 不感兴趣",
                                    -1
                                    /* CACHED */
                                  ))
                                ], 8, _hoisted_24$6)
                              ])) : createCommentVNode("v-if", true)
                            ]),
                            _: 2
                            /* DYNAMIC */
                          },
                          1024
                          /* DYNAMIC_SLOTS */
                        )
                      ]),
                      createElementVNode(
                        "h3",
                        _hoisted_25$6,
                        toDisplayString(item.title),
                        1
                        /* TEXT */
                      ),
                      createElementVNode("div", _hoisted_26$6, [
                        createElementVNode(
                          "span",
                          _hoisted_27$5,
                          toDisplayString(item.author),
                          1
                          /* TEXT */
                        )
                      ]),
                      createElementVNode("div", _hoisted_28$4, [
                        createElementVNode("span", null, [
                          createVNode(Icon, {
                            name: "play",
                            size: 10
                          }),
                          createTextVNode(
                            " " + toDisplayString(unref(fmtCount)(item.stats.view)),
                            1
                            /* TEXT */
                          )
                        ]),
                        createElementVNode("span", null, [
                          createVNode(Icon, {
                            name: "comment",
                            size: 10
                          }),
                          createTextVNode(
                            " " + toDisplayString(unref(fmtCount)(item.stats.comment)),
                            1
                            /* TEXT */
                          )
                        ])
                      ])
                    ], 8, _hoisted_17$b);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ],
              2
              /* CLASS */
            )),
            createElementVNode("div", _hoisted_29$4, [
              unref(flow).feed.next ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "btn-ghost",
                disabled: unref(flow).feed.loadingMore,
                onClick: _cache[3] || (_cache[3] = //@ts-ignore
                (...args) => unref(loadMoreFeed) && unref(loadMoreFeed)(...args))
              }, [
                unref(flow).feed.loadingMore ? (openBlock(), createBlock(Icon, {
                  key: 0,
                  name: "loader",
                  size: 14,
                  class: "spin"
                })) : createCommentVNode("v-if", true),
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(unref(flow).feed.loadingMore ? "加载中…" : "加载更多"),
                  1
                  /* TEXT */
                )
              ], 8, _hoisted_30$4)) : unref(flow).feed.items.length ? (openBlock(), createElementBlock("span", _hoisted_31$4, "没有更多了")) : createCommentVNode("v-if", true)
            ])
          ],
          544
          /* NEED_HYDRATION, NEED_PATCH */
        )
      ]);
    };
  }
});
const HomeTab = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["__scopeId", "data-v-1effbb73"]]);
const _hoisted_1$h = { class: "hot" };
const _hoisted_2$h = { class: "hot__head" };
const _hoisted_3$h = { class: "hot__scroll" };
const _hoisted_4$f = {
  key: 0,
  class: "list"
};
const _hoisted_5$d = {
  key: 1,
  class: "state"
};
const _hoisted_6$d = { class: "state__icon" };
const _hoisted_7$d = {
  key: 2,
  class: "list"
};
const _hoisted_8$d = ["onClick"];
const _hoisted_9$d = { class: "row__cover" };
const _hoisted_10$c = ["src"];
const _hoisted_11$b = { class: "row__dur num" };
const _hoisted_12$b = { class: "row__body" };
const _hoisted_13$b = { class: "row__title" };
const _hoisted_14$b = { class: "row__up" };
const _hoisted_15$b = { class: "row__stats num" };
const _hoisted_16$b = {
  key: 0,
  class: "row__tag"
};
const _sfc_main$i = /* @__PURE__ */ defineComponent({
  __name: "HotTab",
  setup(__props) {
    function refresh() {
      void loadHot();
    }
    function open(item) {
      openDetail(item);
    }
    onMounted(() => {
      if (!flow.hot.loaded) void loadHot();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$h, [
        createElementVNode("header", _hoisted_2$h, [
          _cache[0] || (_cache[0] = createElementVNode(
            "div",
            null,
            [
              createElementVNode("h1", null, "热门"),
              createElementVNode("p", null, "全站排行榜 · 每小时更新")
            ],
            -1
            /* CACHED */
          )),
          createElementVNode("button", {
            class: "hot__refresh",
            onClick: refresh
          }, [
            createVNode(Icon, {
              name: "refresh",
              size: 17,
              class: normalizeClass({ spin: unref(flow).hot.loading })
            }, null, 8, ["class"])
          ])
        ]),
        createElementVNode("div", _hoisted_3$h, [
          unref(flow).hot.loading && !unref(flow).hot.items.length ? (openBlock(), createElementBlock("div", _hoisted_4$f, [
            (openBlock(), createElementBlock(
              Fragment,
              null,
              renderList(6, (i) => {
                return createElementVNode("div", {
                  key: i,
                  class: "sk-row"
                }, [..._cache[1] || (_cache[1] = [
                  createElementVNode(
                    "div",
                    { class: "skel sk-cover" },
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
                        style: { "width": "86%" }
                      }),
                      createElementVNode("div", {
                        class: "skel sk-line",
                        style: { "width": "44%" }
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
          ])) : unref(flow).hot.error && !unref(flow).hot.items.length ? (openBlock(), createElementBlock("div", _hoisted_5$d, [
            createElementVNode("span", _hoisted_6$d, [
              createVNode(Icon, {
                name: "wifiOff",
                size: 22
              })
            ]),
            _cache[2] || (_cache[2] = createElementVNode(
              "strong",
              null,
              "排行榜没加载出来",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "p",
              null,
              toDisplayString(unref(flow).hot.error),
              1
              /* TEXT */
            ),
            createElementVNode("button", {
              class: "btn-primary",
              onClick: refresh
            }, "重新加载")
          ])) : (openBlock(), createElementBlock("ul", _hoisted_7$d, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(flow).hot.items, (item, index) => {
                return openBlock(), createElementBlock("li", {
                  key: item.id,
                  class: "row",
                  onClick: ($event) => open(item)
                }, [
                  createElementVNode(
                    "span",
                    {
                      class: normalizeClass(["row__rank num", "is-".concat(index + 1)])
                    },
                    toDisplayString(index + 1),
                    3
                    /* TEXT, CLASS */
                  ),
                  createElementVNode("div", _hoisted_9$d, [
                    createElementVNode("img", {
                      src: item.cover,
                      alt: "",
                      loading: "lazy"
                    }, null, 8, _hoisted_10$c),
                    createElementVNode(
                      "span",
                      _hoisted_11$b,
                      toDisplayString(unref(fmtTime)(item.duration)),
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode("div", _hoisted_12$b, [
                    createElementVNode(
                      "h3",
                      _hoisted_13$b,
                      toDisplayString(item.title),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_14$b,
                      toDisplayString(item.author),
                      1
                      /* TEXT */
                    ),
                    createElementVNode("div", _hoisted_15$b, [
                      createElementVNode("span", null, [
                        createVNode(Icon, {
                          name: "play",
                          size: 10
                        }),
                        createTextVNode(
                          " " + toDisplayString(unref(fmtCount)(item.stats.view)),
                          1
                          /* TEXT */
                        )
                      ]),
                      createElementVNode("span", null, [
                        createVNode(Icon, {
                          name: "comment",
                          size: 10
                        }),
                        createTextVNode(
                          " " + toDisplayString(unref(fmtCount)(item.stats.comment)),
                          1
                          /* TEXT */
                        )
                      ]),
                      item.tags && item.tags[0] ? (openBlock(), createElementBlock(
                        "span",
                        _hoisted_16$b,
                        toDisplayString(item.tags[0]),
                        1
                        /* TEXT */
                      )) : createCommentVNode("v-if", true)
                    ])
                  ])
                ], 8, _hoisted_8$d);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]))
        ])
      ]);
    };
  }
});
const HotTab = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["__scopeId", "data-v-762126a3"]]);
const _hoisted_1$g = { class: "search" };
const _hoisted_2$g = { class: "search__head" };
const _hoisted_3$g = { class: "field" };
const _hoisted_4$e = ["disabled"];
const _hoisted_5$c = { class: "search__scroll" };
const _hoisted_6$c = {
  key: 0,
  class: "block"
};
const _hoisted_7$c = { class: "block__head" };
const _hoisted_8$c = { class: "chips" };
const _hoisted_9$c = ["onClick"];
const _hoisted_10$b = { class: "block" };
const _hoisted_11$a = { class: "chips" };
const _hoisted_12$a = ["onClick"];
const _hoisted_13$a = {
  key: 1,
  class: "list"
};
const _hoisted_14$a = {
  key: 2,
  class: "state"
};
const _hoisted_15$a = { class: "state__icon" };
const _hoisted_16$a = {
  key: 3,
  class: "list"
};
const _hoisted_17$a = ["onClick"];
const _hoisted_18$a = { class: "row__cover" };
const _hoisted_19$9 = ["src"];
const _hoisted_20$9 = { class: "row__dur num" };
const _hoisted_21$8 = { class: "row__body" };
const _hoisted_22$8 = { class: "row__title" };
const _hoisted_23$6 = { class: "row__up" };
const _hoisted_24$5 = { class: "row__stats num" };
const _hoisted_25$5 = {
  key: 4,
  class: "state"
};
const _hoisted_26$5 = { class: "state__icon" };
const _sfc_main$h = /* @__PURE__ */ defineComponent({
  __name: "SearchTab",
  setup(__props) {
    const fallbackWords = ["猫咪", "编程", "游戏", "科普", "音乐", "旅行", "美食", "手书"];
    const hotWords = computed(() => flow.search.hotWords.length ? flow.search.hotWords : fallbackWords);
    const searched = computed(() => Boolean(flow.search.keyword) && !flow.search.loading && !flow.search.error && flow.search.results.length === 0);
    function submit(word) {
      if (word) flow.search.keyword = word;
      void doSearch();
    }
    function open(item) {
      openDetail(item);
    }
    onMounted(() => {
      if (!flow.search.hotLoaded) void loadHotWords();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$g, [
        createElementVNode("header", _hoisted_2$g, [
          createElementVNode("div", _hoisted_3$g, [
            createVNode(Icon, {
              name: "search",
              size: 16
            }),
            withDirectives(createElementVNode(
              "input",
              {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(flow).search.keyword = $event),
                placeholder: "搜索视频、UP 主",
                enterkeyhint: "search",
                "confirm-type": "search",
                onKeydown: _cache[1] || (_cache[1] = withKeys(($event) => submit(), ["enter"]))
              },
              null,
              544
              /* NEED_HYDRATION, NEED_PATCH */
            ), [
              [vModelText, unref(flow).search.keyword]
            ]),
            unref(flow).search.keyword ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "field__clear",
              onClick: _cache[2] || (_cache[2] = ($event) => unref(flow).search.keyword = "")
            }, [
              createVNode(Icon, {
                name: "close",
                size: 13
              })
            ])) : createCommentVNode("v-if", true)
          ]),
          createElementVNode("button", {
            class: "search__btn",
            disabled: !unref(flow).search.keyword.trim(),
            onClick: _cache[3] || (_cache[3] = ($event) => submit())
          }, "搜索", 8, _hoisted_4$e)
        ]),
        createElementVNode("div", _hoisted_5$c, [
          !unref(flow).search.results.length && !unref(flow).search.loading && !unref(flow).search.error ? (openBlock(), createElementBlock(
            Fragment,
            { key: 0 },
            [
              unref(flow).search.history.length ? (openBlock(), createElementBlock("div", _hoisted_6$c, [
                createElementVNode("div", _hoisted_7$c, [
                  _cache[6] || (_cache[6] = createElementVNode(
                    "strong",
                    null,
                    "搜索历史",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode("button", {
                    onClick: _cache[4] || (_cache[4] = ($event) => unref(flow).search.history = [])
                  }, "清空")
                ]),
                createElementVNode("div", _hoisted_8$c, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(unref(flow).search.history, (word) => {
                      return openBlock(), createElementBlock("button", {
                        key: word,
                        class: "chip",
                        onClick: ($event) => submit(word)
                      }, toDisplayString(word), 9, _hoisted_9$c);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ])) : createCommentVNode("v-if", true),
              createElementVNode("div", _hoisted_10$b, [
                _cache[7] || (_cache[7] = createElementVNode(
                  "div",
                  { class: "block__head" },
                  [
                    createElementVNode("strong", null, "大家都在搜")
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_11$a, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(hotWords.value, (word) => {
                      return openBlock(), createElementBlock("button", {
                        key: word,
                        class: "chip chip--hot",
                        onClick: ($event) => submit(word)
                      }, [
                        createVNode(Icon, {
                          name: "flame",
                          size: 11
                        }),
                        createTextVNode(
                          " " + toDisplayString(word),
                          1
                          /* TEXT */
                        )
                      ], 8, _hoisted_12$a);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ])
            ],
            64
            /* STABLE_FRAGMENT */
          )) : createCommentVNode("v-if", true),
          unref(flow).search.loading ? (openBlock(), createElementBlock("div", _hoisted_13$a, [
            (openBlock(), createElementBlock(
              Fragment,
              null,
              renderList(5, (i) => {
                return createElementVNode("div", {
                  key: i,
                  class: "sk-row"
                }, [..._cache[8] || (_cache[8] = [
                  createElementVNode(
                    "div",
                    { class: "skel sk-cover" },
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
                        style: { "width": "42%" }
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
          ])) : unref(flow).search.error ? (openBlock(), createElementBlock("div", _hoisted_14$a, [
            createElementVNode("span", _hoisted_15$a, [
              createVNode(Icon, {
                name: "alert",
                size: 22
              })
            ]),
            _cache[9] || (_cache[9] = createElementVNode(
              "strong",
              null,
              "搜索失败",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "p",
              null,
              toDisplayString(unref(flow).search.error),
              1
              /* TEXT */
            ),
            createElementVNode("button", {
              class: "btn-primary",
              onClick: _cache[5] || (_cache[5] = ($event) => submit())
            }, "重试")
          ])) : unref(flow).search.results.length ? (openBlock(), createElementBlock("ul", _hoisted_16$a, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(flow).search.results, (item, index) => {
                return openBlock(), createElementBlock("li", {
                  key: item.id,
                  class: "row",
                  onClick: ($event) => open(item)
                }, [
                  createElementVNode("div", _hoisted_18$a, [
                    createElementVNode("img", {
                      src: item.cover,
                      alt: "",
                      loading: "lazy"
                    }, null, 8, _hoisted_19$9),
                    createElementVNode(
                      "span",
                      _hoisted_20$9,
                      toDisplayString(unref(fmtTime)(item.duration)),
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode("div", _hoisted_21$8, [
                    createElementVNode(
                      "h3",
                      _hoisted_22$8,
                      toDisplayString(item.title),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_23$6,
                      toDisplayString(item.author),
                      1
                      /* TEXT */
                    ),
                    createElementVNode("div", _hoisted_24$5, [
                      createElementVNode("span", null, [
                        createVNode(Icon, {
                          name: "play",
                          size: 10
                        }),
                        createTextVNode(
                          " " + toDisplayString(unref(fmtCount)(item.stats.view)),
                          1
                          /* TEXT */
                        )
                      ]),
                      createElementVNode("span", null, [
                        createVNode(Icon, {
                          name: "comment",
                          size: 10
                        }),
                        createTextVNode(
                          " " + toDisplayString(unref(fmtCount)(item.stats.comment)),
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ])
                ], 8, _hoisted_17$a);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])) : searched.value ? (openBlock(), createElementBlock("div", _hoisted_25$5, [
            createElementVNode("span", _hoisted_26$5, [
              createVNode(Icon, {
                name: "compass",
                size: 22
              })
            ]),
            _cache[10] || (_cache[10] = createElementVNode(
              "strong",
              null,
              "没有找到相关视频",
              -1
              /* CACHED */
            )),
            _cache[11] || (_cache[11] = createElementVNode(
              "p",
              null,
              "换个关键词试试。",
              -1
              /* CACHED */
            ))
          ])) : createCommentVNode("v-if", true)
        ])
      ]);
    };
  }
});
const SearchTab = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["__scopeId", "data-v-1a9434a6"]]);
const _hoisted_1$f = { class: "me" };
const _hoisted_2$f = { class: "me__scroll" };
const _hoisted_3$f = { class: "profile__avatar" };
const _hoisted_4$d = ["src"];
const _hoisted_5$b = { class: "profile__text" };
const _hoisted_6$b = { key: 0 };
const _hoisted_7$b = { key: 1 };
const _hoisted_8$b = { class: "stats" };
const _hoisted_9$b = { class: "stat" };
const _hoisted_10$a = { class: "num" };
const _hoisted_11$9 = { class: "stat" };
const _hoisted_12$9 = { class: "num" };
const _hoisted_13$9 = { class: "stat" };
const _hoisted_14$9 = { class: "num" };
const _hoisted_15$9 = { class: "stat" };
const _hoisted_16$9 = { class: "num" };
const _hoisted_17$9 = {
  key: 0,
  class: "card"
};
const _hoisted_18$9 = { class: "card__head" };
const _hoisted_19$8 = { class: "resume__cover" };
const _hoisted_20$8 = ["src"];
const _hoisted_21$7 = { class: "resume__text" };
const _hoisted_22$7 = { class: "card" };
const _hoisted_23$5 = { class: "card__head" };
const _hoisted_24$4 = {
  key: 0,
  class: "empty"
};
const _hoisted_25$4 = {
  key: 1,
  class: "list"
};
const _hoisted_26$4 = ["onClick"];
const _hoisted_27$4 = { class: "item__cover" };
const _hoisted_28$3 = ["src"];
const _hoisted_29$3 = { class: "item__pos num" };
const _hoisted_30$3 = { class: "item__text" };
const _hoisted_31$3 = { class: "card" };
const _hoisted_32$3 = { class: "card__head" };
const _hoisted_33$3 = {
  key: 0,
  class: "empty"
};
const _hoisted_34$3 = {
  key: 1,
  class: "notes"
};
const _hoisted_35$3 = { class: "note__head" };
const _hoisted_36$2 = { class: "num" };
const _hoisted_37$2 = { class: "note__time" };
const _hoisted_38$2 = { class: "card card--menu" };
const _sfc_main$g = /* @__PURE__ */ defineComponent({
  __name: "MeTab",
  setup(__props) {
    const resumePercent = computed(() => {
      const r = flow.resume;
      if (!r) return 0;
      const total = r.item.duration || 0;
      return total ? Math.min(100, r.position / total * 100) : 0;
    });
    function openLogin() {
      openPage("login");
    }
    function openNotes() {
      var _a, _b;
      const item = ((_a = flow.resume) == null ? void 0 : _a.item) || currentItem.value || null;
      openPage("note", { item: item || void 0, position: ((_b = flow.resume) == null ? void 0 : _b.position) || 0 });
    }
    async function doLogout() {
      await logout();
    }
    function continueWatch() {
      const r = flow.resume;
      if (!r) return;
      openDetail(r.item, r.position);
    }
    function openHistory(index) {
      const row = flow.historyList[index];
      if (!row) return;
      const item = {
        id: row.id,
        platform: "bilibili",
        title: row.title,
        author: row.author,
        cover: row.cover,
        duration: row.duration,
        stats: { view: 0, like: 0, comment: 0, share: 0 },
        pageUrl: "https://www.bilibili.com/video/".concat(row.id),
        desc: ""
      };
      openDetail(item, row.position);
    }
    async function clearAll() {
      await clearHistory();
      await loadUserData();
    }
    onMounted(() => void loadUserData());
    return (_ctx, _cache) => {
      var _a, _b, _c;
      return openBlock(), createElementBlock("div", _hoisted_1$f, [
        createElementVNode("div", _hoisted_2$f, [
          createElementVNode(
            "section",
            {
              class: normalizeClass(["profile", { "is-on": unref(authed) }])
            },
            [
              createElementVNode("div", _hoisted_3$f, [
                ((_a = unref(flow).status) == null ? void 0 : _a.avatar) ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: unref(flow).status.avatar,
                  alt: ""
                }, null, 8, _hoisted_4$d)) : (openBlock(), createBlock(Icon, {
                  key: 1,
                  name: "user",
                  size: 28
                }))
              ]),
              createElementVNode("div", _hoisted_5$b, [
                createElementVNode(
                  "strong",
                  null,
                  toDisplayString(unref(authed) ? (_b = unref(flow).status) == null ? void 0 : _b.name : "还没有登录"),
                  1
                  /* TEXT */
                ),
                unref(authed) ? (openBlock(), createElementBlock(
                  "span",
                  _hoisted_6$b,
                  "UID " + toDisplayString(((_c = unref(flow).status) == null ? void 0 : _c.mid) || "—") + " · 高清与互动已解锁",
                  1
                  /* TEXT */
                )) : (openBlock(), createElementBlock("span", _hoisted_7$b, "登录后解锁 720P、点赞、收藏、投币与评论"))
              ]),
              unref(authed) ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "profile__btn",
                onClick: doLogout
              }, "退出")) : (openBlock(), createElementBlock("button", {
                key: 1,
                class: "profile__btn profile__btn--primary",
                onClick: openLogin
              }, "登录"))
            ],
            2
            /* CLASS */
          ),
          createElementVNode("section", _hoisted_8$b, [
            createElementVNode("div", _hoisted_9$b, [
              createElementVNode(
                "strong",
                _hoisted_10$a,
                toDisplayString(unref(flow).stats.watched || 0),
                1
                /* TEXT */
              ),
              _cache[2] || (_cache[2] = createElementVNode(
                "span",
                null,
                "看过",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("div", _hoisted_11$9, [
              createElementVNode(
                "strong",
                _hoisted_12$9,
                toDisplayString(Math.round((unref(flow).stats.seconds || 0) / 60)),
                1
                /* TEXT */
              ),
              _cache[3] || (_cache[3] = createElementVNode(
                "span",
                null,
                "分钟",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("div", _hoisted_13$9, [
              createElementVNode(
                "strong",
                _hoisted_14$9,
                toDisplayString(unref(flow).stats.likes || 0),
                1
                /* TEXT */
              ),
              _cache[4] || (_cache[4] = createElementVNode(
                "span",
                null,
                "点赞",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("div", _hoisted_15$9, [
              createElementVNode(
                "strong",
                _hoisted_16$9,
                toDisplayString(unref(flow).stats.favs || 0),
                1
                /* TEXT */
              ),
              _cache[5] || (_cache[5] = createElementVNode(
                "span",
                null,
                "收藏",
                -1
                /* CACHED */
              ))
            ])
          ]),
          unref(flow).resume ? (openBlock(), createElementBlock("section", _hoisted_17$9, [
            createElementVNode("div", _hoisted_18$9, [
              createElementVNode("strong", null, [
                createVNode(Icon, {
                  name: "replay",
                  size: 13
                }),
                _cache[6] || (_cache[6] = createTextVNode(
                  " 继续观看",
                  -1
                  /* CACHED */
                ))
              ])
            ]),
            createElementVNode("button", {
              class: "resume",
              onClick: continueWatch
            }, [
              createElementVNode("div", _hoisted_19$8, [
                createElementVNode("img", {
                  src: unref(flow).resume.item.cover,
                  alt: ""
                }, null, 8, _hoisted_20$8),
                createElementVNode(
                  "span",
                  {
                    class: "resume__progress",
                    style: normalizeStyle({ width: "".concat(resumePercent.value, "%") })
                  },
                  null,
                  4
                  /* STYLE */
                )
              ]),
              createElementVNode("div", _hoisted_21$7, [
                createElementVNode(
                  "strong",
                  null,
                  toDisplayString(unref(flow).resume.item.title),
                  1
                  /* TEXT */
                ),
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(unref(flow).resume.item.author) + " · 看到 " + toDisplayString(unref(fmtTime)(unref(flow).resume.position)),
                  1
                  /* TEXT */
                )
              ])
            ])
          ])) : createCommentVNode("v-if", true),
          createElementVNode("section", _hoisted_22$7, [
            createElementVNode("div", _hoisted_23$5, [
              createElementVNode("strong", null, [
                createVNode(Icon, {
                  name: "clock",
                  size: 13
                }),
                _cache[7] || (_cache[7] = createTextVNode(
                  " 观看记录",
                  -1
                  /* CACHED */
                ))
              ]),
              unref(flow).historyList.length ? (openBlock(), createElementBlock("button", {
                key: 0,
                onClick: clearAll
              }, "清空")) : createCommentVNode("v-if", true)
            ]),
            !unref(flow).historyList.length ? (openBlock(), createElementBlock("div", _hoisted_24$4, [
              createVNode(Icon, {
                name: "clock",
                size: 20
              }),
              _cache[8] || (_cache[8] = createElementVNode(
                "span",
                null,
                "还没有观看记录",
                -1
                /* CACHED */
              ))
            ])) : (openBlock(), createElementBlock("ul", _hoisted_25$4, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(flow).historyList.slice(0, 12), (row, index) => {
                  return openBlock(), createElementBlock("li", {
                    key: "".concat(row.id, "-").concat(row.at),
                    class: "item",
                    onClick: ($event) => openHistory(index)
                  }, [
                    createElementVNode("div", _hoisted_27$4, [
                      createElementVNode("img", {
                        src: row.cover,
                        alt: "",
                        loading: "lazy"
                      }, null, 8, _hoisted_28$3),
                      createElementVNode(
                        "span",
                        _hoisted_29$3,
                        toDisplayString(unref(fmtTime)(row.position)),
                        1
                        /* TEXT */
                      )
                    ]),
                    createElementVNode("div", _hoisted_30$3, [
                      createElementVNode(
                        "strong",
                        null,
                        toDisplayString(row.title),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        null,
                        toDisplayString(row.author) + " · " + toDisplayString(unref(timeAgo)(row.at)),
                        1
                        /* TEXT */
                      )
                    ])
                  ], 8, _hoisted_26$4);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ]))
          ]),
          createElementVNode("section", _hoisted_31$3, [
            createElementVNode("div", _hoisted_32$3, [
              createElementVNode("strong", null, [
                createVNode(Icon, {
                  name: "todo",
                  size: 13
                }),
                _cache[9] || (_cache[9] = createTextVNode(
                  " 我的笔记",
                  -1
                  /* CACHED */
                ))
              ]),
              _cache[10] || (_cache[10] = createElementVNode(
                "span",
                { class: "grow" },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode("button", {
                class: "card__link",
                onClick: openNotes
              }, "写笔记")
            ]),
            !unref(flow).notes.length ? (openBlock(), createElementBlock("div", _hoisted_33$3, [
              createVNode(Icon, {
                name: "todo",
                size: 20
              }),
              _cache[11] || (_cache[11] = createElementVNode(
                "span",
                null,
                "播放时点「记笔记」会出现在这里",
                -1
                /* CACHED */
              ))
            ])) : (openBlock(), createElementBlock("ul", _hoisted_34$3, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(flow).notes.slice(0, 8), (note) => {
                  return openBlock(), createElementBlock("li", {
                    key: note.id,
                    class: "note"
                  }, [
                    createElementVNode("div", _hoisted_35$3, [
                      createElementVNode(
                        "span",
                        _hoisted_36$2,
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
                      null,
                      toDisplayString(note.text),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_37$2,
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
          createElementVNode("section", _hoisted_38$2, [
            createElementVNode("button", {
              class: "menu-item",
              onClick: _cache[0] || (_cache[0] = ($event) => unref(setView)("settings"))
            }, [
              createVNode(Icon, {
                name: "settings",
                size: 16
              }),
              _cache[12] || (_cache[12] = createElementVNode(
                "span",
                null,
                "设置",
                -1
                /* CACHED */
              )),
              createVNode(Icon, {
                name: "chevronRight",
                size: 15,
                class: "dim"
              })
            ]),
            createElementVNode("button", {
              class: "menu-item",
              onClick: _cache[1] || (_cache[1] = ($event) => unref(openPage)("diag"))
            }, [
              createVNode(Icon, {
                name: "terminal",
                size: 16
              }),
              _cache[13] || (_cache[13] = createElementVNode(
                "span",
                null,
                "网络诊断",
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
          _cache[14] || (_cache[14] = createElementVNode(
            "p",
            { class: "foot" },
            "流光 ShortFlow v3.0.0 · 数据只保存在本机",
            -1
            /* CACHED */
          ))
        ])
      ]);
    };
  }
});
const MeTab = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["__scopeId", "data-v-bc703f3d"]]);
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
const _hoisted_1$e = { class: "pill__text" };
const _hoisted_2$e = { class: "ellipsis" };
const _hoisted_3$e = { class: "panel__head" };
const _hoisted_4$c = { class: "panel__title" };
const _hoisted_5$a = {
  key: 0,
  class: "live"
};
const _hoisted_6$a = {
  key: 1,
  class: "idle"
};
const _hoisted_7$a = { class: "panel__tools" };
const _hoisted_8$a = {
  key: 0,
  class: "chips"
};
const _hoisted_9$a = ["onClick"];
const _hoisted_10$9 = { class: "chip__title" };
const _hoisted_11$8 = { class: "panel__body" };
const _hoisted_12$8 = { class: "status" };
const _hoisted_13$8 = {
  key: 0,
  class: "dots"
};
const _hoisted_14$8 = { class: "status__text" };
const _hoisted_15$8 = { class: "ring" };
const _hoisted_16$8 = { viewBox: "0 0 36 36" };
const _hoisted_17$8 = ["stroke-dasharray"];
const _hoisted_18$8 = { class: "num" };
const _hoisted_19$7 = { class: "todo__now" };
const _hoisted_20$7 = { class: "ellipsis" };
const _hoisted_21$6 = {
  key: 0,
  class: "todo__list"
};
const _hoisted_22$6 = { class: "mark" };
const _hoisted_23$4 = {
  key: 1,
  class: "spin-dot"
};
const _hoisted_24$3 = {
  key: 1,
  class: "stream"
};
const _hoisted_25$3 = { class: "stream__label" };
const _hoisted_26$3 = {
  key: 0,
  class: "stream__live"
};
const _hoisted_27$3 = ["innerHTML"];
const _hoisted_28$2 = {
  key: 1,
  class: "stream__ghost shimmer-text"
};
const _hoisted_29$2 = {
  key: 2,
  class: "think"
};
const _hoisted_30$2 = {
  key: 0,
  class: "think__body"
};
const _hoisted_31$2 = {
  key: 1,
  class: "empty"
};
const _hoisted_32$2 = { class: "composer" };
const _hoisted_33$2 = { class: "composer__field" };
const _hoisted_34$2 = ["onKeydown"];
const _hoisted_35$2 = ["disabled"];
const _sfc_main$f = /* @__PURE__ */ defineComponent({
  __name: "AiDock",
  setup(__props) {
    const open = ref(false);
    const todoOpen = ref(false);
    const showThink = ref(false);
    const panelHeight = ref(340);
    const panelMax = computed(() => Math.min(panelHeight.value, Math.round(window.innerHeight * 0.6)));
    const active = computed(() => ai.sessions.find((item) => item.id === ai.activeId) || ai.sessions[0] || null);
    const runningCount = computed(() => ai.sessions.filter((item) => item.running).length);
    const doneCount = computed(() => {
      var _a;
      return ((_a = active.value) == null ? void 0 : _a.todos.filter((todo) => todo.status === "completed").length) || 0;
    });
    const todoPercent = computed(() => {
      var _a;
      const total = ((_a = active.value) == null ? void 0 : _a.todos.length) || 0;
      return total ? Math.round(doneCount.value / total * 100) : 0;
    });
    const panelOpacity = computed(() => 0.84 + (settings.aiOpacity - 0.3) * 0.2);
    const currentTodo = computed(() => {
      var _a, _b;
      const list = ((_a = active.value) == null ? void 0 : _a.todos) || [];
      return ((_b = list.find((item) => item.status === "in_progress") || list.find((item) => item.status === "pending") || list[list.length - 1]) == null ? void 0 : _b.subject) || "";
    });
    function syncHeight() {
      panelHeight.value = Math.round(window.innerHeight * settings.aiPanelHeight);
    }
    function expand() {
      open.value = true;
      ui.aiOpen = true;
      syncHeight();
      patchSettings({ aiCollapsed: false }, true);
    }
    function collapse() {
      open.value = false;
      ui.aiOpen = false;
      patchSettings({ aiCollapsed: true }, true);
    }
    function focus(id) {
      focusSession(id);
      showThink.value = false;
    }
    function md(text) {
      return markdown(text);
    }
    function elapsed(since) {
      if (!since) return "刚刚";
      const s = Math.max(0, Math.floor((Date.now() - since) / 1e3));
      return s < 60 ? "".concat(s, "s") : "".concat(Math.floor(s / 60), "m ").concat(s % 60, "s");
    }
    async function send() {
      const text = ai.composer.trim();
      if (!text || ai.sending) return;
      const ok = await sendToAi(text);
      if (!ok) pushToast(ai.error || "发送失败", "error");
    }
    async function stop() {
      if (!active.value) return;
      try {
        await window.aicode.chat.stop(active.value.id);
        pushToast("已请求停止", "info");
      } catch (e) {
        pushToast("停止失败", "error");
      }
    }
    async function openChat() {
      if (!active.value) return;
      try {
        await window.aicode.chat.openSession(active.value.id);
      } catch (e) {
        pushToast("打开会话失败", "error");
      }
    }
    watch(
      () => ai.sessions.filter((item) => item.running).length,
      (count) => {
        if (count > 0 && !open.value && !settings.aiCollapsed) expand();
      }
    );
    onMounted(() => {
      syncHeight();
      window.addEventListener("resize", syncHeight);
      open.value = !settings.aiCollapsed && ai.sessions.length > 0;
    });
    onBeforeUnmount(() => window.removeEventListener("resize", syncHeight));
    return (_ctx, _cache) => {
      var _a, _b;
      return openBlock(), createElementBlock(
        "div",
        {
          class: "dock",
          style: normalizeStyle({ "--o": panelOpacity.value })
        },
        [
          createCommentVNode(" 折叠：一条半透明胶囊，尽量不挡画面 "),
          !open.value ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "pill",
            onClick: expand
          }, [
            createElementVNode(
              "span",
              {
                class: normalizeClass(["pulse", "is-".concat(((_a = active.value) == null ? void 0 : _a.status) || "idle")])
              },
              [..._cache[3] || (_cache[3] = [
                createElementVNode(
                  "i",
                  null,
                  null,
                  -1
                  /* CACHED */
                ),
                createElementVNode(
                  "i",
                  null,
                  null,
                  -1
                  /* CACHED */
                ),
                createElementVNode(
                  "i",
                  null,
                  null,
                  -1
                  /* CACHED */
                )
              ])],
              2
              /* CLASS */
            ),
            createElementVNode("span", _hoisted_1$e, [
              runningCount.value ? (openBlock(), createElementBlock(
                Fragment,
                { key: 0 },
                [
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(runningCount.value) + " 个会话在跑",
                    1
                    /* TEXT */
                  ),
                  _cache[4] || (_cache[4] = createElementVNode(
                    "em",
                    null,
                    "·",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(((_b = active.value) == null ? void 0 : _b.action) || "正在思考"),
                    1
                    /* TEXT */
                  )
                ],
                64
                /* STABLE_FRAGMENT */
              )) : active.value ? (openBlock(), createElementBlock(
                Fragment,
                { key: 1 },
                [
                  createElementVNode(
                    "strong",
                    _hoisted_2$e,
                    toDisplayString(active.value.title),
                    1
                    /* TEXT */
                  ),
                  _cache[5] || (_cache[5] = createElementVNode(
                    "em",
                    null,
                    "·",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(active.value.action),
                    1
                    /* TEXT */
                  )
                ],
                64
                /* STABLE_FRAGMENT */
              )) : (openBlock(), createElementBlock(
                Fragment,
                { key: 2 },
                [
                  createTextVNode("AI 工作台 · 暂无会话")
                ],
                64
                /* STABLE_FRAGMENT */
              ))
            ]),
            createVNode(Icon, {
              name: "chevronDown",
              size: 13
            })
          ])) : (openBlock(), createElementBlock(
            "section",
            {
              key: 1,
              class: "panel",
              style: normalizeStyle({ maxHeight: panelMax.value + "px" })
            },
            [
              createElementVNode("header", _hoisted_3$e, [
                createElementVNode("div", _hoisted_4$c, [
                  createVNode(Icon, {
                    name: "sparkles",
                    size: 14
                  }),
                  _cache[7] || (_cache[7] = createElementVNode(
                    "strong",
                    null,
                    "AI 工作台",
                    -1
                    /* CACHED */
                  )),
                  runningCount.value ? (openBlock(), createElementBlock("span", _hoisted_5$a, [
                    _cache[6] || (_cache[6] = createElementVNode(
                      "i",
                      null,
                      null,
                      -1
                      /* CACHED */
                    )),
                    createTextVNode(
                      toDisplayString(runningCount.value) + " 运行中",
                      1
                      /* TEXT */
                    )
                  ])) : (openBlock(), createElementBlock("span", _hoisted_6$a, "空闲"))
                ]),
                createElementVNode("div", _hoisted_7$a, [
                  active.value ? (openBlock(), createElementBlock("button", {
                    key: 0,
                    class: "tool-btn",
                    title: "打开会话",
                    onClick: openChat
                  }, [
                    createVNode(Icon, {
                      name: "external",
                      size: 15
                    })
                  ])) : createCommentVNode("v-if", true),
                  createElementVNode("button", {
                    class: "tool-btn",
                    title: "收起",
                    onClick: collapse
                  }, [
                    createVNode(Icon, {
                      name: "chevronUp",
                      size: 15
                    })
                  ])
                ])
              ]),
              unref(ai).sessions.length ? (openBlock(), createElementBlock("div", _hoisted_8$a, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(ai).sessions, (s) => {
                    return openBlock(), createElementBlock("button", {
                      key: s.id,
                      class: normalizeClass(["chip", { "is-on": s.id === unref(ai).activeId }]),
                      onClick: ($event) => focus(s.id)
                    }, [
                      createElementVNode(
                        "i",
                        {
                          class: normalizeClass(["chip__dot", "is-".concat(s.status)])
                        },
                        null,
                        2
                        /* CLASS */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_10$9,
                        toDisplayString(s.title),
                        1
                        /* TEXT */
                      )
                    ], 10, _hoisted_9$a);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])) : createCommentVNode("v-if", true),
              createElementVNode("div", _hoisted_11$8, [
                active.value ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 0 },
                  [
                    createElementVNode("div", _hoisted_12$8, [
                      createElementVNode(
                        "span",
                        {
                          class: normalizeClass(["status__badge", "is-".concat(active.value.status)])
                        },
                        [
                          active.value.status === "thinking" ? (openBlock(), createElementBlock("i", _hoisted_13$8, [..._cache[8] || (_cache[8] = [
                            createElementVNode(
                              "b",
                              null,
                              null,
                              -1
                              /* CACHED */
                            ),
                            createElementVNode(
                              "b",
                              null,
                              null,
                              -1
                              /* CACHED */
                            ),
                            createElementVNode(
                              "b",
                              null,
                              null,
                              -1
                              /* CACHED */
                            )
                          ])])) : active.value.status === "writing" ? (openBlock(), createBlock(Icon, {
                            key: 1,
                            name: "pulse",
                            size: 12
                          })) : active.value.status === "working" ? (openBlock(), createBlock(Icon, {
                            key: 2,
                            name: "terminal",
                            size: 12
                          })) : active.value.status === "done" ? (openBlock(), createBlock(Icon, {
                            key: 3,
                            name: "check",
                            size: 12
                          })) : active.value.status === "error" ? (openBlock(), createBlock(Icon, {
                            key: 4,
                            name: "alert",
                            size: 12
                          })) : (openBlock(), createBlock(Icon, {
                            key: 5,
                            name: "clock",
                            size: 12
                          }))
                        ],
                        2
                        /* CLASS */
                      ),
                      createElementVNode("div", _hoisted_14$8, [
                        createElementVNode(
                          "strong",
                          null,
                          toDisplayString(active.value.action),
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "span",
                          null,
                          toDisplayString(active.value.running ? "已运行 ".concat(elapsed(active.value.runSince)) : "".concat(active.value.messages, " 条消息")),
                          1
                          /* TEXT */
                        )
                      ]),
                      active.value.running ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        class: "stop",
                        onClick: stop
                      }, [
                        createVNode(Icon, {
                          name: "stop",
                          size: 10
                        }),
                        _cache[9] || (_cache[9] = createTextVNode(
                          " 停止 ",
                          -1
                          /* CACHED */
                        ))
                      ])) : createCommentVNode("v-if", true)
                    ]),
                    unref(settings).aiShowTodo && active.value.todos.length ? (openBlock(), createElementBlock(
                      "div",
                      {
                        key: 0,
                        class: normalizeClass(["todo", { "is-open": todoOpen.value }])
                      },
                      [
                        createElementVNode("button", {
                          class: "todo__bar",
                          onClick: _cache[0] || (_cache[0] = ($event) => todoOpen.value = !todoOpen.value)
                        }, [
                          createElementVNode("span", _hoisted_15$8, [
                            (openBlock(), createElementBlock("svg", _hoisted_16$8, [
                              _cache[10] || (_cache[10] = createElementVNode(
                                "circle",
                                {
                                  cx: "18",
                                  cy: "18",
                                  r: "15",
                                  fill: "none",
                                  stroke: "rgba(255,255,255,0.12)",
                                  "stroke-width": "4"
                                },
                                null,
                                -1
                                /* CACHED */
                              )),
                              createElementVNode("circle", {
                                cx: "18",
                                cy: "18",
                                r: "15",
                                fill: "none",
                                stroke: "var(--sf-flow-1)",
                                "stroke-width": "4",
                                "stroke-linecap": "round",
                                "stroke-dasharray": "".concat(todoPercent.value * 0.942, " 94.2"),
                                transform: "rotate(-90 18 18)"
                              }, null, 8, _hoisted_17$8)
                            ])),
                            createElementVNode(
                              "span",
                              _hoisted_18$8,
                              toDisplayString(doneCount.value) + "/" + toDisplayString(active.value.todos.length),
                              1
                              /* TEXT */
                            )
                          ]),
                          createElementVNode("span", _hoisted_19$7, [
                            _cache[11] || (_cache[11] = createElementVNode(
                              "strong",
                              null,
                              "任务清单",
                              -1
                              /* CACHED */
                            )),
                            createElementVNode(
                              "em",
                              _hoisted_20$7,
                              toDisplayString(currentTodo.value || "".concat(doneCount.value, " 项已完成")),
                              1
                              /* TEXT */
                            )
                          ]),
                          createVNode(Icon, {
                            name: todoOpen.value ? "chevronUp" : "chevronDown",
                            size: 12,
                            class: "dim"
                          }, null, 8, ["name"])
                        ]),
                        todoOpen.value ? (openBlock(), createElementBlock("ul", _hoisted_21$6, [
                          (openBlock(true), createElementBlock(
                            Fragment,
                            null,
                            renderList(active.value.todos.slice(0, 8), (t, i) => {
                              return openBlock(), createElementBlock(
                                "li",
                                {
                                  key: i,
                                  class: normalizeClass("is-".concat(t.status))
                                },
                                [
                                  createElementVNode("span", _hoisted_22$6, [
                                    t.status === "completed" ? (openBlock(), createBlock(Icon, {
                                      key: 0,
                                      name: "check",
                                      size: 10
                                    })) : t.status === "in_progress" ? (openBlock(), createElementBlock("span", _hoisted_23$4)) : createCommentVNode("v-if", true)
                                  ]),
                                  createElementVNode(
                                    "span",
                                    null,
                                    toDisplayString(t.subject),
                                    1
                                    /* TEXT */
                                  )
                                ],
                                2
                                /* CLASS */
                              );
                            }),
                            128
                            /* KEYED_FRAGMENT */
                          ))
                        ])) : createCommentVNode("v-if", true)
                      ],
                      2
                      /* CLASS */
                    )) : createCommentVNode("v-if", true),
                    active.value.stream || active.value.status === "thinking" ? (openBlock(), createElementBlock("div", _hoisted_24$3, [
                      createElementVNode("div", _hoisted_25$3, [
                        _cache[12] || (_cache[12] = createElementVNode(
                          "span",
                          null,
                          "正文",
                          -1
                          /* CACHED */
                        )),
                        active.value.status === "writing" ? (openBlock(), createElementBlock("span", _hoisted_26$3, "流式输出中")) : createCommentVNode("v-if", true)
                      ]),
                      active.value.stream ? (openBlock(), createElementBlock("div", {
                        key: 0,
                        class: normalizeClass(["stream__body", { "is-live": active.value.status === "writing" }]),
                        innerHTML: md(active.value.stream)
                      }, null, 10, _hoisted_27$3)) : (openBlock(), createElementBlock("div", _hoisted_28$2, "正在组织语言…"))
                    ])) : createCommentVNode("v-if", true),
                    unref(settings).aiShowReasoning && active.value.reasoning ? (openBlock(), createElementBlock("div", _hoisted_29$2, [
                      createElementVNode("button", {
                        class: "think__toggle",
                        onClick: _cache[1] || (_cache[1] = ($event) => showThink.value = !showThink.value)
                      }, [
                        createVNode(Icon, {
                          name: "brain",
                          size: 12
                        }),
                        _cache[13] || (_cache[13] = createTextVNode(
                          " 思考过程 ",
                          -1
                          /* CACHED */
                        )),
                        createVNode(Icon, {
                          name: showThink.value ? "chevronUp" : "chevronDown",
                          size: 11
                        }, null, 8, ["name"])
                      ]),
                      showThink.value ? (openBlock(), createElementBlock(
                        "p",
                        _hoisted_30$2,
                        toDisplayString(active.value.reasoning.slice(-1e3)),
                        1
                        /* TEXT */
                      )) : createCommentVNode("v-if", true)
                    ])) : createCommentVNode("v-if", true)
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : (openBlock(), createElementBlock("div", _hoisted_31$2, [
                  createVNode(Icon, {
                    name: "sparkles",
                    size: 20
                  }),
                  _cache[14] || (_cache[14] = createElementVNode(
                    "p",
                    null,
                    "还没有 AI 会话。去聊天页发第一条消息，这里会实时显示它在做什么。",
                    -1
                    /* CACHED */
                  ))
                ]))
              ]),
              createElementVNode("footer", _hoisted_32$2, [
                createElementVNode("div", _hoisted_33$2, [
                  withDirectives(createElementVNode("textarea", {
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(ai).composer = $event),
                    rows: "1",
                    placeholder: "追加要求，例如：先别改样式，只修数据",
                    onKeydown: withKeys(withModifiers(send, ["exact", "prevent"]), ["enter"])
                  }, null, 40, _hoisted_34$2), [
                    [vModelText, unref(ai).composer]
                  ]),
                  createElementVNode("button", {
                    class: "send",
                    disabled: !unref(ai).composer.trim() || unref(ai).sending || !active.value,
                    onClick: send
                  }, [
                    createVNode(Icon, {
                      name: "send",
                      size: 15
                    })
                  ], 8, _hoisted_35$2)
                ])
              ])
            ],
            4
            /* STYLE */
          ))
        ],
        4
        /* STYLE */
      );
    };
  }
});
const AiDock = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["__scopeId", "data-v-35c565ca"]]);
const MAX_ROWS = 22;
const LANES = 5;
const _sfc_main$e = /* @__PURE__ */ defineComponent({
  __name: "DanmakuLayer",
  props: {
    items: {},
    video: { default: null }
  },
  setup(__props) {
    const props = __props;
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
        top: 8 + lane * 13,
        born: performance.now(),
        duration: 7600 + Math.random() * 2800,
        width,
        el: null,
        x: (((_a = layerRef.value) == null ? void 0 : _a.clientWidth) || 360) + 20
      };
    }
    function sortedItems() {
      return props.items || [];
    }
    function tick() {
      const video = props.video;
      const layer = layerRef.value;
      const now = performance.now();
      const delta = lastFrame ? Math.min(64, now - lastFrame) : 16;
      lastFrame = now;
      if (video && layer && !video.paused) {
        const time = video.currentTime;
        const list = sortedItems();
        if (time < lastTime - 1.2 || time > lastTime + 3) {
          cursor = 0;
          while (cursor < list.length && list[cursor].t < time) cursor += 1;
          rows.value = [];
        }
        lastTime = time;
        let guard = 0;
        while (cursor < list.length && list[cursor].t <= time + 0.4 && guard < 5) {
          const item = list[cursor];
          if (item.text && !/^[0-9\s]+$/.test(item.text)) {
            rows.value.push(spawn(item.text, item.color, cursor));
          }
          cursor += 1;
          guard += 1;
        }
        if (rows.value.length > MAX_ROWS) rows.value.splice(0, rows.value.length - MAX_ROWS);
        const width = layer.clientWidth;
        for (const row of rows.value) {
          const progress = (now - row.born) / row.duration;
          row.x = width - (width + row.width) * progress;
          if (row.el) row.el.style.transform = "translate3d(".concat(Math.round(row.x), "px, 0, 0)");
        }
        rows.value = rows.value.filter((row) => row.x > -row.width - 40);
      } else {
        for (const row of rows.value) row.born += delta;
        lastFrame = now;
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
const DanmakuLayer = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["__scopeId", "data-v-3c856477"]]);
const _hoisted_1$d = { class: "cc" };
const _hoisted_2$d = ["src", "alt"];
const _hoisted_3$d = ["onClick"];
const _sfc_main$d = /* @__PURE__ */ defineComponent({
  __name: "CommentContent",
  props: {
    content: {},
    jumpUrl: {},
    emotes: {}
  },
  setup(__props) {
    const props = __props;
    const segments = computed(() => {
      const text = props.content || "";
      const jumps = props.jumpUrl || {};
      const emotes = props.emotes || {};
      const tokens = [];
      for (const [key, url] of Object.entries(jumps)) {
        if (key) tokens.push({ key, type: "jump", url });
      }
      for (const [key, emote] of Object.entries(emotes)) {
        if (key && emote.url) tokens.push({ key, type: "emote", url: emote.url });
      }
      tokens.sort((a, b) => b.key.length - a.key.length);
      const out = [];
      let rest = text;
      let guard = 0;
      while (rest && guard < 400) {
        guard += 1;
        let bestIndex = -1;
        let bestToken = null;
        for (const token of tokens) {
          const index = rest.indexOf(token.key);
          if (index < 0) continue;
          if (bestIndex < 0 || index < bestIndex || index === bestIndex && token.key.length > ((bestToken == null ? void 0 : bestToken.key.length) || 0)) {
            bestIndex = index;
            bestToken = token;
          }
        }
        if (!bestToken || bestIndex < 0) {
          out.push({ type: "text", text: rest });
          break;
        }
        if (bestIndex > 0) out.push({ type: "text", text: rest.slice(0, bestIndex) });
        out.push({ type: bestToken.type, text: bestToken.key, url: bestToken.url });
        rest = rest.slice(bestIndex + bestToken.key.length);
      }
      return out;
    });
    function openJump(url) {
      if (!url) return;
      void window.aicode.ui.openUrl(url).catch(() => void 0);
    }
    function hideImg(event) {
      event.target.style.display = "none";
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", _hoisted_1$d, [
        (openBlock(true), createElementBlock(
          Fragment,
          null,
          renderList(segments.value, (seg, i) => {
            return openBlock(), createElementBlock(
              Fragment,
              { key: i },
              [
                seg.type === "emote" ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  class: "cc__emote",
                  src: seg.url,
                  alt: seg.text,
                  loading: "lazy",
                  onError: hideImg
                }, null, 40, _hoisted_2$d)) : seg.type === "jump" ? (openBlock(), createElementBlock("a", {
                  key: 1,
                  class: "cc__jump",
                  href: "javascript:void(0)",
                  onClick: withModifiers(($event) => openJump(seg.url), ["prevent"])
                }, toDisplayString(seg.text), 9, _hoisted_3$d)) : (openBlock(), createElementBlock(
                  Fragment,
                  { key: 2 },
                  [
                    createTextVNode(
                      toDisplayString(seg.text),
                      1
                      /* TEXT */
                    )
                  ],
                  64
                  /* STABLE_FRAGMENT */
                ))
              ],
              64
              /* STABLE_FRAGMENT */
            );
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]);
    };
  }
});
const CommentContent = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["__scopeId", "data-v-2998e9d7"]]);
const _hoisted_1$c = { class: "ci__avatar" };
const _hoisted_2$c = ["src"];
const _hoisted_3$c = { key: 1 };
const _hoisted_4$b = { class: "ci__main" };
const _hoisted_5$9 = { class: "ci__name" };
const _hoisted_6$9 = {
  key: 1,
  class: "up"
};
const _hoisted_7$9 = {
  key: 2,
  class: "vip"
};
const _hoisted_8$9 = {
  key: 3,
  class: "pinned"
};
const _hoisted_9$9 = { class: "ci__content" };
const _hoisted_10$8 = {
  key: 0,
  class: "ci__pics"
};
const _hoisted_11$7 = ["src", "onClick"];
const _hoisted_12$7 = {
  key: 1,
  class: "ci__uplike"
};
const _hoisted_13$7 = { class: "ci__foot" };
const _hoisted_14$7 = { class: "ci__meta num" };
const _hoisted_15$7 = { class: "num" };
const _hoisted_16$7 = { class: "ci__more-wrap" };
const _hoisted_17$7 = { class: "rp__name" };
const _hoisted_18$7 = {
  key: 0,
  class: "up up--mini"
};
const _hoisted_19$6 = { class: "rp__like num" };
const _hoisted_20$6 = { class: "ci__replies-foot" };
const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "CommentItem",
  props: {
    comment: {},
    showReplies: { type: Boolean, default: true },
    compact: { type: Boolean, default: false }
  },
  emits: ["like", "dislike", "reply", "open-replies"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const menuOpen = ref(false);
    const lvClass = computed(() => {
      const level = props.comment.level || 0;
      if (level >= 6) return "lv--6";
      if (level >= 4) return "lv--4";
      return "lv--low";
    });
    const timeText = computed(() => props.comment.timeDesc || timeAgo(props.comment.time));
    const replyFooter = computed(() => {
      const c = props.comment;
      const preview = c.replyPreview || [];
      const total = c.replies || preview.length;
      const hasOwner = preview.some((row) => row.isOwner);
      if (hasOwner) return "UP主等人 共".concat(fmtCount(total), "条回复");
      return "共".concat(fmtCount(total), "条回复");
    });
    function hideImg(event) {
      event.target.style.display = "none";
    }
    function noop() {
    }
    function openPic(url) {
      void window.aicode.ui.openUrl(url).catch(() => void 0);
    }
    function replyFromMenu() {
      menuOpen.value = false;
      emit("reply", props.comment);
    }
    async function copyText() {
      menuOpen.value = false;
      try {
        await window.aicode.clipboard.write(props.comment.content);
        pushToast("评论已复制", "ok");
      } catch (e) {
        pushToast("复制失败", "error");
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "article",
        {
          class: normalizeClass(["ci", { "ci--compact": __props.compact }])
        },
        [
          createElementVNode("div", _hoisted_1$c, [
            __props.comment.avatar ? (openBlock(), createElementBlock("img", {
              key: 0,
              src: __props.comment.avatar,
              alt: "",
              loading: "lazy",
              onError: hideImg
            }, null, 40, _hoisted_2$c)) : (openBlock(), createElementBlock(
              "span",
              _hoisted_3$c,
              toDisplayString((__props.comment.user || "?").slice(0, 1)),
              1
              /* TEXT */
            ))
          ]),
          createElementVNode("div", _hoisted_4$b, [
            createElementVNode("div", _hoisted_5$9, [
              createElementVNode(
                "strong",
                null,
                toDisplayString(__props.comment.user),
                1
                /* TEXT */
              ),
              __props.comment.level ? (openBlock(), createElementBlock(
                "span",
                {
                  key: 0,
                  class: normalizeClass(["lv", lvClass.value])
                },
                "LV" + toDisplayString(__props.comment.level),
                3
                /* TEXT, CLASS */
              )) : createCommentVNode("v-if", true),
              __props.comment.isOwner ? (openBlock(), createElementBlock("span", _hoisted_6$9, "UP")) : createCommentVNode("v-if", true),
              __props.comment.vip ? (openBlock(), createElementBlock("span", _hoisted_7$9, "大会员")) : createCommentVNode("v-if", true),
              __props.comment.pinned ? (openBlock(), createElementBlock("span", _hoisted_8$9, [
                createVNode(Icon, {
                  name: "pin",
                  size: 9
                }),
                _cache[6] || (_cache[6] = createTextVNode(
                  "置顶",
                  -1
                  /* CACHED */
                ))
              ])) : createCommentVNode("v-if", true)
            ]),
            createElementVNode("div", _hoisted_9$9, [
              createVNode(CommentContent, {
                content: __props.comment.content,
                "jump-url": __props.comment.jumpUrl,
                emotes: __props.comment.emotes
              }, null, 8, ["content", "jump-url", "emotes"])
            ]),
            __props.comment.pictures && __props.comment.pictures.length ? (openBlock(), createElementBlock("div", _hoisted_10$8, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(__props.comment.pictures, (pic, i) => {
                  return openBlock(), createElementBlock("img", {
                    key: i,
                    src: pic,
                    alt: "",
                    loading: "lazy",
                    onError: hideImg,
                    onClick: ($event) => openPic(pic)
                  }, null, 40, _hoisted_11$7);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])) : createCommentVNode("v-if", true),
            __props.comment.isUp ? (openBlock(), createElementBlock("div", _hoisted_12$7, [
              createVNode(Icon, {
                name: "thumbUp",
                size: 11
              }),
              _cache[7] || (_cache[7] = createElementVNode(
                "span",
                null,
                "UP主觉得很赞",
                -1
                /* CACHED */
              ))
            ])) : createCommentVNode("v-if", true),
            createElementVNode("div", _hoisted_13$7, [
              __props.comment.location ? (openBlock(), createElementBlock(
                "button",
                {
                  key: 0,
                  class: "ci__meta",
                  onClick: noop
                },
                toDisplayString(__props.comment.location),
                1
                /* TEXT */
              )) : createCommentVNode("v-if", true),
              createElementVNode(
                "span",
                _hoisted_14$7,
                toDisplayString(timeText.value),
                1
                /* TEXT */
              ),
              createElementVNode("button", {
                class: "ci__reply",
                onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("reply", __props.comment))
              }, "回复"),
              _cache[10] || (_cache[10] = createElementVNode(
                "span",
                { class: "grow" },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode(
                "button",
                {
                  class: normalizeClass(["ci__act", { "is-on": __props.comment.liked }]),
                  onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("like", __props.comment))
                },
                [
                  createVNode(Icon, {
                    name: "thumbUp",
                    size: 14
                  }),
                  createElementVNode(
                    "span",
                    _hoisted_15$7,
                    toDisplayString(unref(fmtCount)(__props.comment.likes)),
                    1
                    /* TEXT */
                  )
                ],
                2
                /* CLASS */
              ),
              createElementVNode("button", {
                class: "ci__act",
                onClick: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("dislike", __props.comment))
              }, [
                createVNode(Icon, {
                  name: "thumbDown",
                  size: 14
                })
              ]),
              createElementVNode("div", _hoisted_16$7, [
                createElementVNode("button", {
                  class: "ci__act",
                  onClick: _cache[3] || (_cache[3] = ($event) => menuOpen.value = !menuOpen.value)
                }, [
                  createVNode(Icon, {
                    name: "moreVertical",
                    size: 14
                  })
                ]),
                menuOpen.value ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: "ci__menu",
                  onClick: _cache[4] || (_cache[4] = withModifiers(() => {
                  }, ["stop"]))
                }, [
                  createElementVNode("button", { onClick: replyFromMenu }, [
                    createVNode(Icon, {
                      name: "reply",
                      size: 12
                    }),
                    _cache[8] || (_cache[8] = createTextVNode(
                      " 回复",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("button", { onClick: copyText }, [
                    createVNode(Icon, {
                      name: "copy",
                      size: 12
                    }),
                    _cache[9] || (_cache[9] = createTextVNode(
                      " 复制",
                      -1
                      /* CACHED */
                    ))
                  ])
                ])) : createCommentVNode("v-if", true)
              ])
            ]),
            __props.showReplies && __props.comment.replyPreview && __props.comment.replyPreview.length ? (openBlock(), createElementBlock("div", {
              key: 2,
              class: "ci__replies",
              onClick: _cache[5] || (_cache[5] = ($event) => _ctx.$emit("open-replies", __props.comment))
            }, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(__props.comment.replyPreview, (row) => {
                  return openBlock(), createElementBlock("div", {
                    key: row.id,
                    class: "rp"
                  }, [
                    createElementVNode("span", _hoisted_17$7, [
                      createTextVNode(
                        toDisplayString(row.user),
                        1
                        /* TEXT */
                      ),
                      row.isOwner ? (openBlock(), createElementBlock("span", _hoisted_18$7, "UP")) : createCommentVNode("v-if", true)
                    ]),
                    _cache[11] || (_cache[11] = createElementVNode(
                      "span",
                      { class: "rp__colon" },
                      "：",
                      -1
                      /* CACHED */
                    )),
                    createVNode(CommentContent, {
                      class: "rp__text",
                      content: row.content,
                      "jump-url": row.jumpUrl,
                      emotes: row.emotes
                    }, null, 8, ["content", "jump-url", "emotes"]),
                    createElementVNode("span", _hoisted_19$6, [
                      createVNode(Icon, {
                        name: "thumbUp",
                        size: 10
                      }),
                      createTextVNode(
                        toDisplayString(unref(fmtCount)(row.likes)),
                        1
                        /* TEXT */
                      )
                    ])
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              )),
              createElementVNode("div", _hoisted_20$6, [
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(replyFooter.value),
                  1
                  /* TEXT */
                ),
                createVNode(Icon, {
                  name: "chevronRight",
                  size: 12
                })
              ])
            ])) : createCommentVNode("v-if", true)
          ])
        ],
        2
        /* CLASS */
      );
    };
  }
});
const CommentItem = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-17bdef46"]]);
const _hoisted_1$b = { class: "cp" };
const _hoisted_2$b = { class: "cp__head" };
const _hoisted_3$b = { class: "cp__title" };
const _hoisted_4$a = {
  key: 0,
  class: "num"
};
const _hoisted_5$8 = {
  key: 0,
  class: "cp__note"
};
const _hoisted_6$8 = {
  key: 1,
  class: "cp__skeleton"
};
const _hoisted_7$8 = {
  key: 2,
  class: "cp__state"
};
const _hoisted_8$8 = { class: "cp__state-icon" };
const _hoisted_9$8 = {
  key: 3,
  class: "cp__state"
};
const _hoisted_10$7 = { class: "cp__state-icon" };
const _hoisted_11$6 = {
  key: 4,
  class: "cp__list"
};
const _hoisted_12$6 = ["disabled"];
const _hoisted_13$6 = {
  key: 7,
  class: "cp__end"
};
const _hoisted_14$6 = {
  key: 0,
  class: "cp__emojis"
};
const _hoisted_15$6 = ["onClick"];
const _hoisted_16$6 = { class: "cp__composer" };
const _hoisted_17$6 = {
  key: 0,
  class: "cp__replybar"
};
const _hoisted_18$6 = { class: "ellipsis" };
const _hoisted_19$5 = { class: "cp__composer-row" };
const _hoisted_20$5 = { class: "cp__field" };
const _hoisted_21$5 = ["placeholder", "onKeydown"];
const _hoisted_22$5 = ["disabled"];
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "CommentPanel",
  props: {
    item: {}
  },
  setup(__props, { expose: __expose }) {
    const props = __props;
    const state = reactive({
      loading: false,
      items: [],
      next: null,
      total: 0,
      notes: [],
      sort: settings.commentSort === "new" ? "new" : "hot",
      error: "",
      draft: "",
      sending: false,
      emojiOpen: false,
      replyTarget: null
    });
    const inputRef = ref(null);
    const emojis = ["😀", "😂", "🥹", "🤔", "😍", "😭", "😡", "👍", "🎉", "❤️", "🔥", "✨", "🍅", "🐶", "🐱", "🌙"];
    const placeholder = computed(
      () => state.replyTarget ? "回复 @".concat(state.replyTarget.user) : "勇敢滴少年啊快去创造热评~"
    );
    const showLoginCta = computed(() => !authed.value && state.items.length > 0 && state.total > state.items.length);
    let requestSeq = 0;
    async function load(reset = true) {
      if (state.loading) return;
      const seq = ++requestSeq;
      state.loading = true;
      state.error = "";
      if (reset) {
        state.items = [];
        state.next = null;
        state.notes = [];
      }
      try {
        const res = await rpc("feed.comments", {
          item: props.item,
          cursor: reset ? null : state.next,
          sort: state.sort,
          pageSize: Math.max(10, settings.commentPageSize)
        });
        if (seq !== requestSeq) return;
        if (reset) {
          state.items = res.items || [];
        } else {
          const known = new Set(state.items.map((row) => row.id));
          state.items = state.items.concat((res.items || []).filter((row) => !known.has(row.id)));
        }
        state.next = res.next;
        state.total = res.total || state.items.length;
        state.notes = res.notes || [];
      } catch (error) {
        if (seq !== requestSeq) return;
        state.error = normalizeError(error).message || "评论加载失败";
      } finally {
        if (seq === requestSeq) state.loading = false;
      }
    }
    function changeSort() {
      state.sort = state.sort === "hot" ? "new" : "hot";
      void load(true);
    }
    function onFocus() {
      var _a;
      if (!authed.value) {
        (_a = inputRef.value) == null ? void 0 : _a.blur();
        requireLogin("发评论");
      }
    }
    function replyTo(comment) {
      if (!requireLogin("回复评论")) return;
      state.replyTarget = comment;
      void nextTick(() => {
        var _a;
        return (_a = inputRef.value) == null ? void 0 : _a.focus();
      });
    }
    function insertEmoji(emo) {
      state.draft = "".concat(state.draft).concat(emo);
      if (inputRef.value) inputRef.value.focus();
    }
    async function submit() {
      const text = state.draft.trim();
      if (!text || state.sending) return;
      if (!requireLogin("发评论")) return;
      state.sending = true;
      const target = state.replyTarget;
      try {
        const message = await actCommentAdd(
          props.item,
          text,
          target ? target.rootId || target.id : "",
          target ? target.id : ""
        );
        pushToast(message, "ok");
        state.draft = "";
        state.emojiOpen = false;
        state.replyTarget = null;
        if (target) {
          target.replies = (target.replies || 0) + 1;
          const local = {
            id: "local-".concat(Date.now()),
            user: "我",
            content: text,
            likes: 0,
            replies: 0,
            time: Date.now(),
            isOwner: false
          };
          target.replyPreview = (target.replyPreview || []).concat(local).slice(-3);
        } else {
          state.items.unshift({
            id: "local-".concat(Date.now()),
            user: "我",
            content: text,
            likes: 0,
            replies: 0,
            time: Date.now()
          });
          state.total += 1;
        }
      } catch (error) {
        pushError(error, "评论发送失败");
      } finally {
        state.sending = false;
      }
    }
    async function likeComment(comment) {
      if (!requireLogin("点赞评论")) return;
      const next = !comment.liked;
      comment.liked = next;
      comment.likes = Math.max(0, (comment.likes || 0) + (next ? 1 : -1));
      try {
        await rpc("feed.comment.like", { item: props.item, rpid: comment.id, value: next });
      } catch (error) {
        comment.liked = !next;
        comment.likes = Math.max(0, (comment.likes || 0) + (!next ? 1 : -1));
        pushError(error, "点赞失败");
      }
    }
    function dislikeComment(comment) {
      pushToast("已记录你的反馈", "ok");
    }
    function openReplies(comment) {
      openPage("replies", { item: props.item, rootId: comment.id, rootComment: comment });
    }
    function goLogin() {
      openPage("login", { reason: "查看全部评论" });
    }
    function focusComposer() {
      void nextTick(() => {
        var _a;
        return (_a = inputRef.value) == null ? void 0 : _a.focus();
      });
    }
    watch(
      () => props.item.id,
      () => {
        state.replyTarget = null;
        void load(true);
      }
    );
    onMounted(() => void load(true));
    __expose({ reload: () => load(true), focusComposer });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$b, [
        createElementVNode("div", _hoisted_2$b, [
          createElementVNode("div", _hoisted_3$b, [
            createElementVNode(
              "strong",
              null,
              toDisplayString(state.sort === "hot" ? "热门评论" : "最新评论"),
              1
              /* TEXT */
            ),
            state.total ? (openBlock(), createElementBlock(
              "span",
              _hoisted_4$a,
              toDisplayString(unref(fmtCount)(state.total)),
              1
              /* TEXT */
            )) : createCommentVNode("v-if", true)
          ]),
          createElementVNode("button", {
            class: "cp__sort",
            onClick: changeSort
          }, [
            createVNode(Icon, {
              name: "sort",
              size: 13
            }),
            createElementVNode(
              "span",
              null,
              toDisplayString(state.sort === "hot" ? "按热度" : "按最新"),
              1
              /* TEXT */
            )
          ])
        ]),
        state.notes.length && !state.loading ? (openBlock(), createElementBlock("div", _hoisted_5$8, [
          createVNode(Icon, {
            name: "info",
            size: 12
          }),
          createElementVNode(
            "span",
            null,
            toDisplayString(state.notes[0]),
            1
            /* TEXT */
          )
        ])) : createCommentVNode("v-if", true),
        state.loading && !state.items.length ? (openBlock(), createElementBlock("div", _hoisted_6$8, [
          (openBlock(), createElementBlock(
            Fragment,
            null,
            renderList(4, (i) => {
              return createElementVNode("div", {
                key: i,
                class: "sk-row"
              }, [..._cache[5] || (_cache[5] = [
                createStaticVNode('<div class="skel sk-avatar" data-v-ab752958></div><div class="grow" data-v-ab752958><div class="skel sk-line" style="width:28%;" data-v-ab752958></div><div class="skel sk-line" style="width:92%;" data-v-ab752958></div><div class="skel sk-line" style="width:64%;" data-v-ab752958></div></div>', 2)
              ])]);
            }),
            64
            /* STABLE_FRAGMENT */
          ))
        ])) : state.error && !state.items.length ? (openBlock(), createElementBlock("div", _hoisted_7$8, [
          createElementVNode("span", _hoisted_8$8, [
            createVNode(Icon, {
              name: "alert",
              size: 22
            })
          ]),
          _cache[6] || (_cache[6] = createElementVNode(
            "strong",
            null,
            "评论加载失败",
            -1
            /* CACHED */
          )),
          createElementVNode(
            "p",
            null,
            toDisplayString(state.error),
            1
            /* TEXT */
          ),
          createElementVNode("button", {
            class: "btn-primary",
            onClick: _cache[0] || (_cache[0] = ($event) => load(true))
          }, "重试")
        ])) : !state.items.length ? (openBlock(), createElementBlock("div", _hoisted_9$8, [
          createElementVNode("span", _hoisted_10$7, [
            createVNode(Icon, {
              name: "comment",
              size: 22
            })
          ]),
          _cache[7] || (_cache[7] = createElementVNode(
            "strong",
            null,
            "还没有评论",
            -1
            /* CACHED */
          )),
          _cache[8] || (_cache[8] = createElementVNode(
            "p",
            null,
            "来做第一个评论的人吧。",
            -1
            /* CACHED */
          ))
        ])) : (openBlock(), createElementBlock("ul", _hoisted_11$6, [
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(state.items, (c) => {
              return openBlock(), createElementBlock("li", {
                key: c.id,
                class: "cp__item"
              }, [
                createVNode(CommentItem, {
                  comment: c,
                  onLike: likeComment,
                  onDislike: dislikeComment,
                  onReply: replyTo,
                  onOpenReplies: openReplies
                }, null, 8, ["comment"]),
                _cache[9] || (_cache[9] = createElementVNode(
                  "div",
                  { class: "cp__divider" },
                  null,
                  -1
                  /* CACHED */
                ))
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])),
        state.next ? (openBlock(), createElementBlock("button", {
          key: 5,
          class: "cp__more",
          disabled: state.loading,
          onClick: _cache[1] || (_cache[1] = ($event) => load(false))
        }, [
          state.loading ? (openBlock(), createBlock(Icon, {
            key: 0,
            name: "loader",
            size: 13,
            class: "spin"
          })) : createCommentVNode("v-if", true),
          createElementVNode(
            "span",
            null,
            toDisplayString(state.loading ? "加载中…" : "查看更多评论"),
            1
            /* TEXT */
          )
        ], 8, _hoisted_12$6)) : showLoginCta.value ? (openBlock(), createElementBlock("button", {
          key: 6,
          class: "cp__login-cta",
          onClick: goLogin
        }, [
          createVNode(Icon, {
            name: "lock",
            size: 13
          }),
          createElementVNode(
            "span",
            null,
            "登录后查看全部 " + toDisplayString(unref(fmtCount)(state.total)) + " 条评论",
            1
            /* TEXT */
          ),
          createVNode(Icon, {
            name: "chevronRight",
            size: 13
          })
        ])) : state.items.length ? (openBlock(), createElementBlock("div", _hoisted_13$6, "— 已经到底了 —")) : createCommentVNode("v-if", true),
        _cache[10] || (_cache[10] = createElementVNode(
          "div",
          { class: "cp__flex" },
          null,
          -1
          /* CACHED */
        )),
        createVNode(Transition, { name: "fade" }, {
          default: withCtx(() => [
            state.emojiOpen ? (openBlock(), createElementBlock("div", _hoisted_14$6, [
              (openBlock(), createElementBlock(
                Fragment,
                null,
                renderList(emojis, (emo) => {
                  return createElementVNode("button", {
                    key: emo,
                    onClick: ($event) => insertEmoji(emo)
                  }, toDisplayString(emo), 9, _hoisted_15$6);
                }),
                64
                /* STABLE_FRAGMENT */
              ))
            ])) : createCommentVNode("v-if", true)
          ]),
          _: 1
          /* STABLE */
        }),
        createElementVNode("footer", _hoisted_16$6, [
          state.replyTarget ? (openBlock(), createElementBlock("div", _hoisted_17$6, [
            createElementVNode(
              "span",
              _hoisted_18$6,
              "回复 @" + toDisplayString(state.replyTarget.user),
              1
              /* TEXT */
            ),
            createElementVNode("button", {
              onClick: _cache[2] || (_cache[2] = ($event) => state.replyTarget = null)
            }, [
              createVNode(Icon, {
                name: "close",
                size: 12
              })
            ])
          ])) : createCommentVNode("v-if", true),
          createElementVNode("div", _hoisted_19$5, [
            createElementVNode("div", _hoisted_20$5, [
              withDirectives(createElementVNode("input", {
                ref_key: "inputRef",
                ref: inputRef,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => state.draft = $event),
                placeholder: placeholder.value,
                maxlength: "900",
                enterkeyhint: "send",
                onFocus,
                onKeydown: withKeys(withModifiers(submit, ["prevent"]), ["enter"])
              }, null, 40, _hoisted_21$5), [
                [vModelText, state.draft]
              ]),
              createElementVNode(
                "button",
                {
                  class: normalizeClass(["cp__emoji-btn", { "is-on": state.emojiOpen }]),
                  "aria-label": "表情",
                  onClick: _cache[4] || (_cache[4] = ($event) => state.emojiOpen = !state.emojiOpen)
                },
                [
                  createVNode(Icon, {
                    name: "smile",
                    size: 19
                  })
                ],
                2
                /* CLASS */
              )
            ]),
            createElementVNode("button", {
              class: normalizeClass(["cp__send", { "is-on": Boolean(state.draft.trim()) }]),
              disabled: state.sending,
              "aria-label": "发送",
              onClick: submit
            }, [
              createVNode(Icon, {
                name: state.sending ? "loader" : "send",
                size: 16,
                class: normalizeClass({ spin: state.sending })
              }, null, 8, ["name", "class"])
            ], 10, _hoisted_22$5)
          ])
        ])
      ]);
    };
  }
});
const CommentPanel = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-ab752958"]]);
const _hoisted_1$a = { class: "video-wrap" };
const _hoisted_2$a = { class: "ratio" };
const _hoisted_3$a = { class: "screen" };
const _hoisted_4$9 = ["src"];
const _hoisted_5$7 = ["src"];
const _hoisted_6$7 = ["src", "poster", "muted", "loop"];
const _hoisted_7$7 = { class: "vtop__title ellipsis" };
const _hoisted_8$7 = { class: "vcenter__disc" };
const _hoisted_9$7 = { class: "vcenter__text" };
const _hoisted_10$6 = {
  key: 4,
  class: "vloading"
};
const _hoisted_11$5 = {
  key: 5,
  class: "verror"
};
const _hoisted_12$5 = { class: "verror__btns" };
const _hoisted_13$5 = { class: "vctl__time num" };
const _hoisted_14$5 = { class: "vctl__time num" };
const _hoisted_15$5 = { class: "tabs" };
const _hoisted_16$5 = { class: "num" };
const _hoisted_17$5 = {
  key: 0,
  class: "dmbar"
};
const _hoisted_18$5 = { class: "dmbar__field" };
const _hoisted_19$4 = ["onKeydown"];
const _hoisted_20$4 = ["disabled"];
const _hoisted_21$4 = { class: "dmbar__quick" };
const _hoisted_22$4 = ["onClick"];
const _hoisted_23$3 = {
  key: 0,
  class: "intro-sk"
};
const _hoisted_24$2 = { class: "sk-actions" };
const _hoisted_25$2 = {
  key: 1,
  class: "state-card"
};
const _hoisted_26$2 = { class: "state-card__icon" };
const _hoisted_27$2 = { class: "up" };
const _hoisted_28$1 = ["src"];
const _hoisted_29$1 = { key: 1 };
const _hoisted_30$1 = { key: 0 };
const _hoisted_31$1 = { key: 1 };
const _hoisted_32$1 = {
  key: 0,
  class: "up-card"
};
const _hoisted_33$1 = { class: "up-card__head" };
const _hoisted_34$1 = { class: "up-card__badge" };
const _hoisted_35$1 = {
  key: 0,
  class: "up-card__lv"
};
const _hoisted_36$1 = { class: "up-card__sign" };
const _hoisted_37$1 = { class: "up-card__stats num" };
const _hoisted_38$1 = { class: "head" };
const _hoisted_39$1 = { class: "head__row" };
const _hoisted_40$1 = {
  key: 0,
  class: "badge"
};
const _hoisted_41$1 = ["aria-label"];
const _hoisted_42 = { key: 0 };
const _hoisted_43 = {
  key: 1,
  class: "dim"
};
const _hoisted_44 = {
  key: 2,
  class: "parts"
};
const _hoisted_45 = { class: "parts__label" };
const _hoisted_46 = { class: "num" };
const _hoisted_47 = { class: "ellipsis" };
const _hoisted_48 = { class: "num dim" };
const _hoisted_49 = { class: "meta num" };
const _hoisted_50 = { key: 0 };
const _hoisted_51 = { key: 1 };
const _hoisted_52 = {
  key: 0,
  class: "argue"
};
const _hoisted_53 = { class: "actions" };
const _hoisted_54 = { class: "act__ico" };
const _hoisted_55 = { class: "act__label num" };
const _hoisted_56 = { class: "act__sub" };
const _hoisted_57 = { class: "act__ico" };
const _hoisted_58 = { class: "act__label" };
const _hoisted_59 = { class: "act__ico" };
const _hoisted_60 = { class: "act__label num" };
const _hoisted_61 = { class: "act__sub" };
const _hoisted_62 = { class: "act__ico" };
const _hoisted_63 = { class: "act__label num" };
const _hoisted_64 = { class: "act__sub" };
const _hoisted_65 = { class: "act__ico" };
const _hoisted_66 = { class: "act__label num" };
const _hoisted_67 = {
  key: 1,
  class: "season"
};
const _hoisted_68 = { class: "season__ico" };
const _hoisted_69 = { class: "season__text" };
const _hoisted_70 = { class: "season__idx num" };
const _hoisted_71 = {
  key: 0,
  class: "season__list"
};
const _hoisted_72 = ["onClick"];
const _hoisted_73 = { class: "ep__idx num" };
const _hoisted_74 = { class: "ep__title ellipsis" };
const _hoisted_75 = { class: "ep__dur num" };
const _hoisted_76 = {
  key: 2,
  class: "tags"
};
const _hoisted_77 = ["onClick"];
const _hoisted_78 = { class: "related" };
const _hoisted_79 = { class: "related__head" };
const _hoisted_80 = { class: "dim" };
const _hoisted_81 = {
  key: 0,
  class: "related__list"
};
const _hoisted_82 = ["onClick"];
const _hoisted_83 = { class: "rel__cover" };
const _hoisted_84 = ["src"];
const _hoisted_85 = { class: "rel__dur num" };
const _hoisted_86 = { class: "rel__body" };
const _hoisted_87 = { class: "rel__title clamp-2" };
const _hoisted_88 = { class: "rel__up" };
const _hoisted_89 = { class: "rel__stats num" };
const _hoisted_90 = ["onClick"];
const _hoisted_91 = {
  key: 1,
  class: "related__empty"
};
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "DetailView",
  props: {
    route: {},
    active: { type: Boolean }
  },
  setup(__props) {
    var _a;
    const props = __props;
    const item = ref(props.route.item);
    const videoRef = ref(null);
    const barRef = ref(null);
    const scrollRef = ref(null);
    const commentPanelRef = ref(null);
    const d = reactive({
      loading: true,
      error: "",
      up: null,
      tags: [],
      related: [],
      season: null,
      pages: [],
      argue: "",
      guest: true,
      play: null,
      playLoading: false,
      playError: "",
      playing: false,
      waiting: false,
      ready: false,
      currentTime: props.route.startAt || 0,
      duration: ((_a = props.route.item) == null ? void 0 : _a.duration) || 0,
      buffered: 0,
      muted: settings.muted,
      rate: settings.playbackRate || 1,
      liked: false,
      disliked: false,
      faved: false,
      coined: false,
      followed: false,
      tab: "intro",
      descOpen: false,
      seasonOpen: false,
      upOpen: false,
      dmPanel: false,
      danmakuOn: false,
      danmaku: [],
      danmakuNote: "",
      dmDraft: ""
    });
    const dmWords = ["前方高能", "2333", "这也太真实了", "好活当赏", "泪目", "下次一定"];
    const percent = computed(() => {
      const total = d.duration || item.value.duration || 0;
      return total > 0 ? Math.max(0, Math.min(1, d.currentTime / total)) : 0;
    });
    computed(() => {
      const view = item.value.stats.view || 0;
      return view > 1e3 ? fmtCount(Math.max(1, Math.round(view / 7800))) : "1";
    });
    let scrubbing = false;
    let lastSave = 0;
    let wasPlaying = false;
    let playSeq = 0;
    function hideImg(event) {
      event.target.style.display = "none";
    }
    async function loadDetail() {
      d.loading = true;
      d.error = "";
      try {
        const detail = await rpc("feed.detail", { item: item.value });
        item.value = detail.item;
        d.up = detail.up;
        d.tags = detail.tags || [];
        d.related = detail.related || [];
        d.season = detail.season;
        d.pages = detail.pages || [];
        d.argue = detail.argue || detail.item.argue || "";
        d.guest = detail.guest;
        void syncOverlayQueue([item.value, ...d.related], 0);
      } catch (error) {
        d.error = normalizeError(error).message || "视频详情加载失败";
      } finally {
        d.loading = false;
      }
      if (!d.error) void loadPlay();
    }
    async function loadPlay() {
      const seq = ++playSeq;
      d.playLoading = true;
      d.playError = "";
      d.ready = false;
      try {
        const res = await rpc("feed.play", {
          item: item.value,
          quality: settings.quality
        });
        if (seq !== playSeq) return;
        d.play = res.play;
        d.guest = res.guest;
      } catch (error) {
        if (seq !== playSeq) return;
        d.play = null;
        d.playError = normalizeError(error).message || "取播放地址失败";
      } finally {
        if (seq === playSeq) d.playLoading = false;
      }
    }
    function retryPlay() {
      void loadPlay();
    }
    function onMeta() {
      const video = videoRef.value;
      if (!video) return;
      if (isFinite(video.duration) && video.duration > 0) d.duration = video.duration;
      if (d.currentTime > 1 && video.currentTime < 1) {
        try {
          video.currentTime = Math.min(d.currentTime, Math.max(0, video.duration - 0.5));
        } catch (e) {
        }
      }
      try {
        video.playbackRate = d.rate;
      } catch (e) {
      }
      if (settings.autoplay) void video.play().catch(() => void 0);
    }
    function onPlaying() {
      d.playing = true;
      d.waiting = false;
      d.ready = true;
    }
    function onPause() {
      d.playing = false;
      if (d.currentTime > 2) void saveItemProgress(item.value, d.currentTime);
    }
    function onTime() {
      const video = videoRef.value;
      if (!video) return;
      d.currentTime = video.currentTime;
      if (isFinite(video.duration) && video.duration > 0) d.duration = video.duration;
      const now = Date.now();
      if (now - lastSave > 4e3) {
        lastSave = now;
        if (d.currentTime > 2) void saveItemProgress(item.value, d.currentTime);
      }
    }
    function onProgress() {
      const video = videoRef.value;
      if (!video || !video.buffered.length || !video.duration) return;
      d.buffered = video.buffered.end(video.buffered.length - 1) / video.duration;
    }
    function onVideoError() {
      if (!d.play) return;
      d.playError = "视频源加载失败，直链可能已过期或被限制。";
      d.ready = false;
      d.playing = false;
    }
    function onEnded() {
      if (settings.loop) {
        const video = videoRef.value;
        if (video) {
          video.currentTime = 0;
          void video.play().catch(() => void 0);
        }
        return;
      }
      if (settings.autoNext) openNextRelated();
    }
    async function togglePlay2() {
      const video = videoRef.value;
      if (d.playError) {
        retryPlay();
        return;
      }
      if (!d.play) {
        if (!d.playLoading) void loadPlay();
        return;
      }
      if (!video) return;
      if (video.paused) {
        try {
          await video.play();
        } catch (e) {
        }
      } else {
        video.pause();
      }
    }
    function toggleMute() {
      d.muted = !d.muted;
      const video = videoRef.value;
      if (video) video.muted = d.muted;
    }
    function seekAtEvent(event) {
      const bar = barRef.value;
      const video = videoRef.value;
      if (!bar || !video) return;
      const rect = bar.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const total = d.duration || video.duration || 0;
      if (!total) return;
      const value = ratio * total;
      d.currentTime = value;
      try {
        video.currentTime = value;
      } catch (e) {
      }
    }
    function scrubStart(event) {
      scrubbing = true;
      const target = event.currentTarget;
      if (target && target.setPointerCapture) {
        try {
          target.setPointerCapture(event.pointerId);
        } catch (e) {
        }
      }
      seekAtEvent(event);
    }
    function scrubMove(event) {
      if (scrubbing) seekAtEvent(event);
    }
    function scrubEnd() {
      scrubbing = false;
    }
    function openFullscreen() {
      const queue = [item.value].concat(d.related.slice(0, 12));
      openPlayer(queue, 0, "home", d.currentTime);
    }
    function openNextRelated() {
      const next = d.related[0];
      if (next) openDetail(next);
    }
    function openRelated(row) {
      openDetail(row);
    }
    function openEpisode(ep) {
      const base = item.value;
      openDetail({
        id: ep.id,
        platform: "bilibili",
        cid: ep.cid,
        oid: ep.aid,
        title: ep.title,
        author: base.author,
        authorId: base.authorId,
        avatar: base.avatar,
        cover: ep.cover || base.cover,
        duration: ep.duration,
        publishedAt: ep.publishedAt,
        stats: { view: ep.view, like: 0, comment: 0, share: 0 },
        pageUrl: "https://www.bilibili.com/video/".concat(ep.id),
        shape: "landscape"
      });
    }
    function openMore() {
      openPage("more", { item: item.value });
    }
    function openMoreFor(row) {
      openPage("more", { item: row });
    }
    async function searchAuthor() {
      var _a2;
      const author = ((_a2 = d.up) == null ? void 0 : _a2.name) || item.value.author;
      if (!author) return;
      flow.search.keyword = author;
      setView("search");
      void doSearch(author);
    }
    function openTag(tag) {
      flow.search.keyword = tag;
      setView("search");
      void doSearch(tag);
    }
    function openComments() {
      d.tab = "comments";
      if (scrollRef.value) scrollRef.value.scrollTop = 0;
    }
    function toggleDmPanel() {
      d.dmPanel = !d.dmPanel;
      if (d.dmPanel && !d.danmakuOn) {
        d.danmakuOn = true;
        if (!d.danmaku.length) void loadDm();
      }
    }
    async function toggleDm() {
      d.danmakuOn = !d.danmakuOn;
      if (d.danmakuOn && !d.danmaku.length) await loadDm();
    }
    async function loadDm() {
      try {
        const res = await loadDanmakuFor(item.value);
        d.danmaku = res.items;
        d.danmakuNote = res.note || "";
        if (!res.items.length && res.note) pushToast(res.note, "info");
      } catch (error) {
        pushError(error, "弹幕加载失败");
      }
    }
    async function sendDanmaku() {
      const text = d.dmDraft.trim();
      if (!text) return;
      if (!requireLogin("发弹幕")) return;
      try {
        await rpc("feed.danmaku.send", { item: item.value, text, timeMs: Math.round(d.currentTime * 1e3) });
        d.danmaku.push({ t: d.currentTime, color: "#ffffff", mode: 1, text });
        d.dmDraft = "";
        pushToast("弹幕已发送", "ok");
      } catch (error) {
        pushError(error, "弹幕发送失败");
      }
    }
    async function like() {
      if (!requireLogin("点赞")) return;
      const next = !d.liked;
      d.liked = next;
      try {
        const message = await actLike(item.value, next);
        pushToast(message, "ok");
      } catch (error) {
        d.liked = !next;
        pushError(error, "点赞失败");
      }
    }
    function dislike() {
      d.disliked = !d.disliked;
      pushToast(d.disliked ? "已收到反馈，将减少类似内容推荐" : "已取消不喜欢", "ok");
    }
    async function coin() {
      if (!requireLogin("投币")) return;
      if (d.coined) {
        pushToast("已经投过币了", "info");
        return;
      }
      try {
        const message = await actCoin(item.value);
        d.coined = true;
        pushToast(message, "ok");
      } catch (error) {
        pushError(error, "投币失败");
      }
    }
    async function fav() {
      if (!requireLogin("收藏")) return;
      if (d.faved) {
        pushToast("已经收藏过了", "info");
        return;
      }
      try {
        const message = await actFav(item.value);
        d.faved = true;
        pushToast(message, "ok");
      } catch (error) {
        pushError(error, "收藏失败");
      }
    }
    async function follow() {
      if (!requireLogin("关注 UP 主")) return;
      const next = !d.followed;
      try {
        const message = await actFollow(item.value, next);
        d.followed = next;
        if (d.up) d.up.following = next;
        pushToast(message, "ok");
      } catch (error) {
        pushError(error, "关注失败");
      }
    }
    async function share() {
      try {
        await actShare(item.value);
        pushToast("链接已复制", "ok");
      } catch (error) {
        pushError(error, "分享失败");
      }
    }
    watch(
      () => props.active,
      (on) => {
        const video = videoRef.value;
        if (!video) return;
        if (!on) {
          wasPlaying = !video.paused;
          video.pause();
        } else if (wasPlaying) {
          void video.play().catch(() => void 0);
        }
      }
    );
    onMounted(() => {
      void loadDetail();
    });
    onBeforeUnmount(() => {
      const video = videoRef.value;
      if (video) {
        if (d.currentTime > 2) void saveItemProgress(item.value, d.currentTime);
        video.pause();
      }
    });
    return (_ctx, _cache) => {
      var _a2, _b, _c, _d;
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["detail", { "is-loading": d.loading }])
        },
        [
          createCommentVNode(" 视频区（16:9，本地内联播放） "),
          createElementVNode("div", _hoisted_1$a, [
            createElementVNode("div", _hoisted_2$a, [
              createElementVNode("div", _hoisted_3$a, [
                item.value.cover ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  class: "vbg",
                  src: item.value.cover,
                  alt: "",
                  onError: hideImg
                }, null, 40, _hoisted_4$9)) : createCommentVNode("v-if", true),
                item.value.cover && !d.ready ? (openBlock(), createElementBlock("img", {
                  key: 1,
                  class: "poster",
                  src: item.value.cover,
                  alt: "",
                  onError: hideImg
                }, null, 40, _hoisted_5$7)) : createCommentVNode("v-if", true),
                _cache[14] || (_cache[14] = createElementVNode(
                  "div",
                  { class: "shade" },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode("video", {
                  ref_key: "videoRef",
                  ref: videoRef,
                  class: normalizeClass(["video", { "is-ready": d.ready }]),
                  src: ((_a2 = d.play) == null ? void 0 : _a2.url) || void 0,
                  poster: item.value.cover || void 0,
                  playsinline: "",
                  "webkit-playsinline": "",
                  preload: "auto",
                  muted: d.muted,
                  loop: unref(settings).loop,
                  onLoadedmetadata: onMeta,
                  onPlaying,
                  onPause,
                  onTimeupdate: onTime,
                  onProgress,
                  onWaiting: _cache[0] || (_cache[0] = ($event) => d.waiting = true),
                  onError: onVideoError,
                  onEnded,
                  onClick: togglePlay2
                }, null, 42, _hoisted_6$7),
                d.danmakuOn && d.danmaku.length ? (openBlock(), createBlock(DanmakuLayer, {
                  key: 2,
                  items: d.danmaku,
                  video: videoRef.value,
                  style: { "--dm-top": "58px", "--dm-bottom": "68px" }
                }, null, 8, ["items", "video"])) : createCommentVNode("v-if", true),
                createCommentVNode(" 顶部悬浮栏 "),
                createElementVNode(
                  "header",
                  {
                    class: "vtop",
                    style: normalizeStyle({ opacity: unref(settings).topOpacity })
                  },
                  [
                    createElementVNode("button", {
                      class: "vtop__btn",
                      "aria-label": "返回",
                      onClick: _cache[1] || (_cache[1] = //@ts-ignore
                      (...args) => unref(backPage) && unref(backPage)(...args))
                    }, [
                      createVNode(Icon, {
                        name: "chevronLeft",
                        size: 22
                      })
                    ]),
                    createElementVNode(
                      "span",
                      _hoisted_7$7,
                      toDisplayString(item.value.title),
                      1
                      /* TEXT */
                    ),
                    createElementVNode("button", {
                      class: "vtop__btn",
                      "aria-label": "搜索 UP 主",
                      onClick: searchAuthor
                    }, [
                      createVNode(Icon, {
                        name: "search",
                        size: 19
                      })
                    ]),
                    createElementVNode("button", {
                      class: "vtop__btn",
                      "aria-label": "更多",
                      onClick: openMore
                    }, [
                      createVNode(Icon, {
                        name: "moreVertical",
                        size: 19
                      })
                    ])
                  ],
                  4
                  /* STYLE */
                ),
                createCommentVNode(" 中央播放态 "),
                !d.playing && !d.playLoading && !d.playError ? (openBlock(), createElementBlock("button", {
                  key: 3,
                  class: "vcenter",
                  onClick: togglePlay2
                }, [
                  createElementVNode("span", _hoisted_8$7, [
                    createVNode(Icon, {
                      name: "play",
                      size: 26
                    })
                  ]),
                  createElementVNode(
                    "span",
                    _hoisted_9$7,
                    toDisplayString(d.play ? d.currentTime > 1 ? "继续播放" : "点击播放" : unref(settings).autoplay ? "正在准备播放…" : "点击播放"),
                    1
                    /* TEXT */
                  )
                ])) : createCommentVNode("v-if", true),
                d.playLoading ? (openBlock(), createElementBlock("div", _hoisted_10$6, [..._cache[11] || (_cache[11] = [
                  createElementVNode(
                    "span",
                    { class: "loader" },
                    [
                      createElementVNode("i"),
                      createElementVNode("i")
                    ],
                    -1
                    /* CACHED */
                  ),
                  createElementVNode(
                    "span",
                    null,
                    "正在取流…",
                    -1
                    /* CACHED */
                  )
                ])])) : d.playError ? (openBlock(), createElementBlock("div", _hoisted_11$5, [
                  createVNode(Icon, {
                    name: "alert",
                    size: 20
                  }),
                  _cache[12] || (_cache[12] = createElementVNode(
                    "strong",
                    null,
                    "这个视频暂时播不了",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "p",
                    null,
                    toDisplayString(d.playError),
                    1
                    /* TEXT */
                  ),
                  createElementVNode("div", _hoisted_12$5, [
                    createElementVNode("button", { onClick: retryPlay }, "重试"),
                    d.related.length ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      onClick: openNextRelated
                    }, "看相关推荐")) : createCommentVNode("v-if", true)
                  ])
                ])) : createCommentVNode("v-if", true),
                createCommentVNode(" 底部播放控制 "),
                createElementVNode("div", {
                  class: "vctl",
                  onClick: _cache[2] || (_cache[2] = withModifiers(() => {
                  }, ["stop"]))
                }, [
                  createElementVNode("button", {
                    class: "vctl__btn",
                    "aria-label": "播放/暂停",
                    onClick: togglePlay2
                  }, [
                    createVNode(Icon, {
                      name: d.playing ? "pause" : "play",
                      size: 15
                    }, null, 8, ["name"])
                  ]),
                  createElementVNode(
                    "span",
                    _hoisted_13$5,
                    toDisplayString(unref(fmtTime)(d.currentTime)),
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "div",
                    {
                      ref_key: "barRef",
                      ref: barRef,
                      class: "vprogress",
                      onPointerdown: withModifiers(scrubStart, ["prevent"]),
                      onPointermove: withModifiers(scrubMove, ["prevent"]),
                      onPointerup: withModifiers(scrubEnd, ["prevent"]),
                      onPointercancel: scrubEnd
                    },
                    [
                      createElementVNode(
                        "div",
                        {
                          class: "vprogress__buffer",
                          style: normalizeStyle({ width: "".concat(d.buffered * 100, "%") })
                        },
                        null,
                        4
                        /* STYLE */
                      ),
                      createElementVNode(
                        "div",
                        {
                          class: "vprogress__fill",
                          style: normalizeStyle({ width: "".concat(percent.value * 100, "%") })
                        },
                        [..._cache[13] || (_cache[13] = [
                          createElementVNode(
                            "i",
                            null,
                            null,
                            -1
                            /* CACHED */
                          )
                        ])],
                        4
                        /* STYLE */
                      )
                    ],
                    544
                    /* NEED_HYDRATION, NEED_PATCH */
                  ),
                  createElementVNode(
                    "span",
                    _hoisted_14$5,
                    toDisplayString(unref(fmtTime)(d.duration || item.value.duration)),
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "button",
                    {
                      class: normalizeClass(["vctl__btn", { "is-on": !d.muted }]),
                      "aria-label": "静音",
                      onClick: toggleMute
                    },
                    [
                      createVNode(Icon, {
                        name: d.muted ? "volumeOff" : "volumeOn",
                        size: 15
                      }, null, 8, ["name"])
                    ],
                    2
                    /* CLASS */
                  ),
                  createElementVNode("button", {
                    class: "vctl__btn",
                    "aria-label": "沉浸播放",
                    onClick: openFullscreen
                  }, [
                    createVNode(Icon, {
                      name: "fullscreen",
                      size: 15
                    })
                  ])
                ])
              ]),
              unref(settings).aiHud ? (openBlock(), createBlock(AiDock, { key: 0 })) : createCommentVNode("v-if", true)
            ])
          ]),
          createCommentVNode(" 简介 / 评论 切换 "),
          createElementVNode("div", _hoisted_15$5, [
            createElementVNode(
              "button",
              {
                class: normalizeClass(["tabs__item", { "is-on": d.tab === "intro" }]),
                onClick: _cache[3] || (_cache[3] = ($event) => d.tab = "intro")
              },
              "简介",
              2
              /* CLASS */
            ),
            createElementVNode(
              "button",
              {
                class: normalizeClass(["tabs__item", { "is-on": d.tab === "comments" }]),
                onClick: openComments
              },
              [
                _cache[15] || (_cache[15] = createTextVNode(
                  " 评论 ",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  _hoisted_16$5,
                  toDisplayString(unref(fmtCount)(item.value.stats.comment || 0)),
                  1
                  /* TEXT */
                )
              ],
              2
              /* CLASS */
            ),
            _cache[18] || (_cache[18] = createElementVNode(
              "span",
              { class: "grow" },
              null,
              -1
              /* CACHED */
            )),
            createElementVNode(
              "button",
              {
                class: normalizeClass(["dm-pill", { "is-on": d.dmPanel }]),
                onClick: toggleDmPanel
              },
              [
                _cache[17] || (_cache[17] = createElementVNode(
                  "span",
                  null,
                  "点我发弹幕",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  {
                    class: normalizeClass(["dm-pill__ico", { "is-off": !d.danmakuOn }]),
                    onClick: withModifiers(toggleDm, ["stop"])
                  },
                  [
                    createVNode(Icon, {
                      name: "comment",
                      size: 11
                    }),
                    _cache[16] || (_cache[16] = createElementVNode(
                      "em",
                      null,
                      "弹",
                      -1
                      /* CACHED */
                    ))
                  ],
                  2
                  /* CLASS */
                )
              ],
              2
              /* CLASS */
            )
          ]),
          d.dmPanel ? (openBlock(), createElementBlock("div", _hoisted_17$5, [
            createElementVNode("div", _hoisted_18$5, [
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => d.dmDraft = $event),
                maxlength: "60",
                placeholder: "发个友善的弹幕见证当下",
                enterkeyhint: "send",
                onKeydown: withKeys(withModifiers(sendDanmaku, ["prevent"]), ["enter"])
              }, null, 40, _hoisted_19$4), [
                [vModelText, d.dmDraft]
              ]),
              createElementVNode("button", {
                disabled: !d.dmDraft.trim(),
                "aria-label": "发送弹幕",
                onClick: sendDanmaku
              }, [
                createVNode(Icon, {
                  name: "send",
                  size: 14
                })
              ], 8, _hoisted_20$4)
            ]),
            createElementVNode("div", _hoisted_21$4, [
              (openBlock(), createElementBlock(
                Fragment,
                null,
                renderList(dmWords, (word) => {
                  return createElementVNode("button", {
                    key: word,
                    class: "dmbar__chip",
                    onClick: ($event) => d.dmDraft = word
                  }, toDisplayString(word), 9, _hoisted_22$4);
                }),
                64
                /* STABLE_FRAGMENT */
              ))
            ])
          ])) : createCommentVNode("v-if", true),
          createCommentVNode(" 内容滚动区 "),
          createElementVNode(
            "div",
            {
              ref_key: "scrollRef",
              ref: scrollRef,
              class: normalizeClass(["scroll", { "scroll--comments": d.tab === "comments" }])
            },
            [
              d.tab === "intro" ? (openBlock(), createElementBlock(
                Fragment,
                { key: 0 },
                [
                  createCommentVNode(" 加载骨架 "),
                  d.loading && !d.up ? (openBlock(), createElementBlock("div", _hoisted_23$3, [
                    _cache[19] || (_cache[19] = createStaticVNode('<div class="sk-row" data-v-f89f3ef8><div class="skel sk-avatar" data-v-f89f3ef8></div><div class="grow" data-v-f89f3ef8><div class="skel sk-line" style="width:36%;" data-v-f89f3ef8></div><div class="skel sk-line" style="width:24%;" data-v-f89f3ef8></div></div><div class="skel sk-pill" data-v-f89f3ef8></div></div><div class="skel sk-title" data-v-f89f3ef8></div><div class="skel sk-title" style="width:62%;" data-v-f89f3ef8></div><div class="skel sk-meta" data-v-f89f3ef8></div>', 4)),
                    createElementVNode("div", _hoisted_24$2, [
                      (openBlock(), createElementBlock(
                        Fragment,
                        null,
                        renderList(5, (i) => {
                          return createElementVNode("div", {
                            key: i,
                            class: "skel sk-act"
                          });
                        }),
                        64
                        /* STABLE_FRAGMENT */
                      ))
                    ])
                  ])) : d.error && !d.up ? (openBlock(), createElementBlock("div", _hoisted_25$2, [
                    createElementVNode("span", _hoisted_26$2, [
                      createVNode(Icon, {
                        name: "alert",
                        size: 22
                      })
                    ]),
                    _cache[20] || (_cache[20] = createElementVNode(
                      "strong",
                      null,
                      "视频详情没加载出来",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "p",
                      null,
                      toDisplayString(d.error),
                      1
                      /* TEXT */
                    ),
                    createElementVNode("button", {
                      class: "btn-primary",
                      onClick: loadDetail
                    }, "重试")
                  ])) : (openBlock(), createElementBlock(
                    Fragment,
                    { key: 2 },
                    [
                      createCommentVNode(" UP 主 "),
                      createElementVNode("section", _hoisted_27$2, [
                        createElementVNode("button", {
                          class: "up__avatar",
                          onClick: _cache[5] || (_cache[5] = ($event) => d.upOpen = !d.upOpen)
                        }, [
                          ((_b = d.up) == null ? void 0 : _b.avatar) || item.value.avatar ? (openBlock(), createElementBlock("img", {
                            key: 0,
                            src: ((_c = d.up) == null ? void 0 : _c.avatar) || item.value.avatar,
                            alt: ""
                          }, null, 8, _hoisted_28$1)) : (openBlock(), createElementBlock(
                            "span",
                            _hoisted_29$1,
                            toDisplayString(item.value.author.slice(0, 1)),
                            1
                            /* TEXT */
                          ))
                        ]),
                        createElementVNode("button", {
                          class: "up__info",
                          onClick: _cache[6] || (_cache[6] = ($event) => d.upOpen = !d.upOpen)
                        }, [
                          createElementVNode(
                            "strong",
                            null,
                            toDisplayString(((_d = d.up) == null ? void 0 : _d.name) || item.value.author),
                            1
                            /* TEXT */
                          ),
                          d.up ? (openBlock(), createElementBlock(
                            "span",
                            _hoisted_30$1,
                            toDisplayString(unref(fmtCount)(d.up.fans)) + " 粉丝 · " + toDisplayString(d.up.archives || "—") + " 视频",
                            1
                            /* TEXT */
                          )) : (openBlock(), createElementBlock("span", _hoisted_31$1, "UP 主"))
                        ]),
                        createElementVNode(
                          "button",
                          {
                            class: normalizeClass(["follow-btn", { "is-on": d.followed }]),
                            onClick: follow
                          },
                          toDisplayString(d.followed ? "已关注" : "+ 关注"),
                          3
                          /* TEXT, CLASS */
                        )
                      ]),
                      d.upOpen && d.up ? (openBlock(), createElementBlock("section", _hoisted_32$1, [
                        createElementVNode("div", _hoisted_33$1, [
                          createElementVNode("span", _hoisted_34$1, [
                            createVNode(Icon, {
                              name: "user",
                              size: 12
                            }),
                            _cache[21] || (_cache[21] = createTextVNode(
                              " UP 主信息",
                              -1
                              /* CACHED */
                            ))
                          ]),
                          d.up.level ? (openBlock(), createElementBlock(
                            "span",
                            _hoisted_35$1,
                            "LV" + toDisplayString(d.up.level),
                            1
                            /* TEXT */
                          )) : createCommentVNode("v-if", true)
                        ]),
                        createElementVNode(
                          "p",
                          _hoisted_36$1,
                          toDisplayString(d.up.sign || "这位 UP 主很神秘，还没有签名。"),
                          1
                          /* TEXT */
                        ),
                        createElementVNode("div", _hoisted_37$1, [
                          createElementVNode("div", null, [
                            createElementVNode(
                              "strong",
                              null,
                              toDisplayString(unref(fmtCount)(d.up.fans)),
                              1
                              /* TEXT */
                            ),
                            _cache[22] || (_cache[22] = createElementVNode(
                              "span",
                              null,
                              "粉丝",
                              -1
                              /* CACHED */
                            ))
                          ]),
                          createElementVNode("div", null, [
                            createElementVNode(
                              "strong",
                              null,
                              toDisplayString(unref(fmtCount)(d.up.archives)),
                              1
                              /* TEXT */
                            ),
                            _cache[23] || (_cache[23] = createElementVNode(
                              "span",
                              null,
                              "投稿",
                              -1
                              /* CACHED */
                            ))
                          ]),
                          createElementVNode("div", null, [
                            createElementVNode(
                              "strong",
                              null,
                              toDisplayString(unref(fmtCount)(d.up.likes)),
                              1
                              /* TEXT */
                            ),
                            _cache[24] || (_cache[24] = createElementVNode(
                              "span",
                              null,
                              "获赞",
                              -1
                              /* CACHED */
                            ))
                          ])
                        ]),
                        createElementVNode("button", {
                          class: "up-card__search",
                          onClick: searchAuthor
                        }, [
                          createVNode(Icon, {
                            name: "search",
                            size: 12
                          }),
                          _cache[25] || (_cache[25] = createTextVNode(
                            " 查看 TA 的视频",
                            -1
                            /* CACHED */
                          ))
                        ])
                      ])) : createCommentVNode("v-if", true),
                      createCommentVNode(" 标题与简介 "),
                      createElementVNode("section", _hoisted_38$1, [
                        createElementVNode("div", _hoisted_39$1, [
                          item.value.tname ? (openBlock(), createElementBlock(
                            "span",
                            _hoisted_40$1,
                            toDisplayString(item.value.tname),
                            1
                            /* TEXT */
                          )) : createCommentVNode("v-if", true),
                          createElementVNode(
                            "h1",
                            {
                              class: normalizeClass(["head__title", { "is-open": d.descOpen }]),
                              onClick: _cache[7] || (_cache[7] = ($event) => d.descOpen = !d.descOpen)
                            },
                            toDisplayString(item.value.title),
                            3
                            /* TEXT, CLASS */
                          ),
                          createElementVNode("button", {
                            class: "head__chev",
                            "aria-label": d.descOpen ? "收起" : "展开",
                            onClick: _cache[8] || (_cache[8] = ($event) => d.descOpen = !d.descOpen)
                          }, [
                            createVNode(Icon, {
                              name: d.descOpen ? "chevronUp" : "chevronDown",
                              size: 17
                            }, null, 8, ["name"])
                          ], 8, _hoisted_41$1)
                        ]),
                        createElementVNode(
                          "div",
                          {
                            class: normalizeClass(["head__desc", { "is-open": d.descOpen }])
                          },
                          [
                            item.value.desc ? (openBlock(), createElementBlock(
                              "p",
                              _hoisted_42,
                              toDisplayString(item.value.desc),
                              1
                              /* TEXT */
                            )) : (openBlock(), createElementBlock("p", _hoisted_43, "这个视频还没有填写简介。")),
                            d.pages.length > 1 ? (openBlock(), createElementBlock("div", _hoisted_44, [
                              createElementVNode(
                                "span",
                                _hoisted_45,
                                "分P（" + toDisplayString(d.pages.length) + "）",
                                1
                                /* TEXT */
                              ),
                              (openBlock(true), createElementBlock(
                                Fragment,
                                null,
                                renderList(d.pages, (part) => {
                                  return openBlock(), createElementBlock(
                                    "button",
                                    {
                                      key: part.cid,
                                      class: normalizeClass(["parts__item", { "is-on": part.cid === item.value.cid }]),
                                      onClick: _cache[9] || (_cache[9] = ($event) => d.descOpen = true)
                                    },
                                    [
                                      createElementVNode(
                                        "span",
                                        _hoisted_46,
                                        "P" + toDisplayString(part.page),
                                        1
                                        /* TEXT */
                                      ),
                                      createElementVNode(
                                        "span",
                                        _hoisted_47,
                                        toDisplayString(part.part),
                                        1
                                        /* TEXT */
                                      ),
                                      createElementVNode(
                                        "span",
                                        _hoisted_48,
                                        toDisplayString(unref(fmtTime)(part.duration)),
                                        1
                                        /* TEXT */
                                      )
                                    ],
                                    2
                                    /* CLASS */
                                  );
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ])) : createCommentVNode("v-if", true)
                          ],
                          2
                          /* CLASS */
                        ),
                        createElementVNode("div", _hoisted_49, [
                          createElementVNode("span", null, [
                            createVNode(Icon, {
                              name: "play",
                              size: 12
                            }),
                            createTextVNode(
                              " " + toDisplayString(unref(fmtCount)(item.value.stats.view || 0)),
                              1
                              /* TEXT */
                            )
                          ]),
                          createElementVNode("span", null, [
                            createVNode(Icon, {
                              name: "comment",
                              size: 12
                            }),
                            createTextVNode(
                              " " + toDisplayString(unref(fmtCount)(item.value.stats.comment || 0)),
                              1
                              /* TEXT */
                            )
                          ]),
                          item.value.publishedAt ? (openBlock(), createElementBlock(
                            "span",
                            _hoisted_50,
                            toDisplayString(unref(fmtFullDate)(item.value.publishedAt)),
                            1
                            /* TEXT */
                          )) : createCommentVNode("v-if", true),
                          item.value.videos && item.value.videos > 1 ? (openBlock(), createElementBlock(
                            "span",
                            _hoisted_51,
                            toDisplayString(item.value.videos) + " 个分P",
                            1
                            /* TEXT */
                          )) : createCommentVNode("v-if", true)
                        ]),
                        d.argue ? (openBlock(), createElementBlock("div", _hoisted_52, [
                          createVNode(Icon, {
                            name: "info",
                            size: 12
                          }),
                          createElementVNode(
                            "span",
                            null,
                            toDisplayString(d.argue),
                            1
                            /* TEXT */
                          )
                        ])) : createCommentVNode("v-if", true)
                      ]),
                      createCommentVNode(" 操作栏 "),
                      createElementVNode("section", _hoisted_53, [
                        createElementVNode(
                          "button",
                          {
                            class: normalizeClass(["act", { "is-on": d.liked }]),
                            onClick: like
                          },
                          [
                            createElementVNode("span", _hoisted_54, [
                              createVNode(Icon, {
                                name: "thumbUp",
                                size: 22
                              })
                            ]),
                            createElementVNode(
                              "span",
                              _hoisted_55,
                              toDisplayString(unref(fmtCount)(item.value.stats.like || 0)),
                              1
                              /* TEXT */
                            ),
                            createElementVNode(
                              "span",
                              _hoisted_56,
                              toDisplayString(d.liked ? "已赞" : "点赞"),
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
                            class: normalizeClass(["act", { "is-on": d.disliked }]),
                            onClick: dislike
                          },
                          [
                            createElementVNode("span", _hoisted_57, [
                              createVNode(Icon, {
                                name: "thumbDown",
                                size: 22
                              })
                            ]),
                            createElementVNode(
                              "span",
                              _hoisted_58,
                              toDisplayString(d.disliked ? "已踩" : "不喜欢"),
                              1
                              /* TEXT */
                            ),
                            _cache[26] || (_cache[26] = createElementVNode(
                              "span",
                              { class: "act__sub" },
                              "内容反馈",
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
                            class: normalizeClass(["act", { "is-on": d.coined }]),
                            onClick: coin
                          },
                          [
                            createElementVNode("span", _hoisted_59, [
                              createVNode(Icon, {
                                name: "coin",
                                size: 22
                              })
                            ]),
                            createElementVNode(
                              "span",
                              _hoisted_60,
                              toDisplayString(unref(fmtCount)(item.value.stats.coin || 0)),
                              1
                              /* TEXT */
                            ),
                            createElementVNode(
                              "span",
                              _hoisted_61,
                              toDisplayString(d.coined ? "已投币" : "投币"),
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
                            class: normalizeClass(["act", { "is-on": d.faved }]),
                            onClick: fav
                          },
                          [
                            createElementVNode("span", _hoisted_62, [
                              createVNode(Icon, {
                                name: d.faved ? "starFill" : "star",
                                size: 22
                              }, null, 8, ["name"])
                            ]),
                            createElementVNode(
                              "span",
                              _hoisted_63,
                              toDisplayString(unref(fmtCount)(item.value.stats.fav || 0)),
                              1
                              /* TEXT */
                            ),
                            createElementVNode(
                              "span",
                              _hoisted_64,
                              toDisplayString(d.faved ? "已收藏" : "收藏"),
                              1
                              /* TEXT */
                            )
                          ],
                          2
                          /* CLASS */
                        ),
                        createElementVNode("button", {
                          class: "act",
                          onClick: share
                        }, [
                          createElementVNode("span", _hoisted_65, [
                            createVNode(Icon, {
                              name: "share",
                              size: 22
                            })
                          ]),
                          createElementVNode(
                            "span",
                            _hoisted_66,
                            toDisplayString(unref(fmtCount)(item.value.stats.share || 0)),
                            1
                            /* TEXT */
                          ),
                          _cache[27] || (_cache[27] = createElementVNode(
                            "span",
                            { class: "act__sub" },
                            "分享",
                            -1
                            /* CACHED */
                          ))
                        ])
                      ]),
                      createCommentVNode(" 合集 "),
                      d.season ? (openBlock(), createElementBlock("section", _hoisted_67, [
                        createElementVNode("button", {
                          class: "season__head",
                          onClick: _cache[10] || (_cache[10] = ($event) => d.seasonOpen = !d.seasonOpen)
                        }, [
                          createElementVNode("span", _hoisted_68, [
                            createVNode(Icon, {
                              name: "layers",
                              size: 16
                            })
                          ]),
                          createElementVNode("div", _hoisted_69, [
                            createElementVNode(
                              "strong",
                              null,
                              "合集 · " + toDisplayString(d.season.title),
                              1
                              /* TEXT */
                            ),
                            createElementVNode(
                              "span",
                              null,
                              toDisplayString(d.season.epCount) + " 集 · 当前第 " + toDisplayString(Math.max(0, d.season.currentIndex) + 1) + " 集",
                              1
                              /* TEXT */
                            )
                          ]),
                          createElementVNode(
                            "span",
                            _hoisted_70,
                            toDisplayString(Math.max(0, d.season.currentIndex) + 1) + "/" + toDisplayString(d.season.episodes.length),
                            1
                            /* TEXT */
                          ),
                          createVNode(Icon, {
                            name: d.seasonOpen ? "chevronUp" : "chevronDown",
                            size: 15,
                            class: "dim"
                          }, null, 8, ["name"])
                        ]),
                        d.seasonOpen ? (openBlock(), createElementBlock("div", _hoisted_71, [
                          (openBlock(true), createElementBlock(
                            Fragment,
                            null,
                            renderList(d.season.episodes, (ep, index) => {
                              return openBlock(), createElementBlock("button", {
                                key: ep.id,
                                class: normalizeClass(["ep", { "is-on": ep.id === item.value.id }]),
                                onClick: ($event) => openEpisode(ep)
                              }, [
                                createElementVNode(
                                  "span",
                                  _hoisted_73,
                                  toDisplayString(index + 1),
                                  1
                                  /* TEXT */
                                ),
                                createElementVNode(
                                  "span",
                                  _hoisted_74,
                                  toDisplayString(ep.title),
                                  1
                                  /* TEXT */
                                ),
                                createElementVNode(
                                  "span",
                                  _hoisted_75,
                                  toDisplayString(unref(fmtTime)(ep.duration)),
                                  1
                                  /* TEXT */
                                )
                              ], 10, _hoisted_72);
                            }),
                            128
                            /* KEYED_FRAGMENT */
                          ))
                        ])) : createCommentVNode("v-if", true)
                      ])) : createCommentVNode("v-if", true),
                      createCommentVNode(" 标签 "),
                      d.tags.length ? (openBlock(), createElementBlock("div", _hoisted_76, [
                        (openBlock(true), createElementBlock(
                          Fragment,
                          null,
                          renderList(d.tags, (tag) => {
                            return openBlock(), createElementBlock("button", {
                              key: tag,
                              class: "tag-chip",
                              onClick: ($event) => openTag(tag)
                            }, [
                              _cache[28] || (_cache[28] = createElementVNode(
                                "span",
                                null,
                                "#",
                                -1
                                /* CACHED */
                              )),
                              createTextVNode(
                                toDisplayString(tag),
                                1
                                /* TEXT */
                              )
                            ], 8, _hoisted_77);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])) : createCommentVNode("v-if", true),
                      createCommentVNode(" 相关推荐 "),
                      createElementVNode("section", _hoisted_78, [
                        createElementVNode("div", _hoisted_79, [
                          _cache[29] || (_cache[29] = createElementVNode(
                            "strong",
                            null,
                            "接下来播放",
                            -1
                            /* CACHED */
                          )),
                          createElementVNode(
                            "span",
                            _hoisted_80,
                            toDisplayString(unref(settings).autoNext ? "自动连播已开启" : "自动连播已关闭"),
                            1
                            /* TEXT */
                          )
                        ]),
                        d.related.length ? (openBlock(), createElementBlock("ul", _hoisted_81, [
                          (openBlock(true), createElementBlock(
                            Fragment,
                            null,
                            renderList(d.related, (row) => {
                              return openBlock(), createElementBlock("li", {
                                key: row.id,
                                class: "rel",
                                onClick: ($event) => openRelated(row)
                              }, [
                                createElementVNode("div", _hoisted_83, [
                                  createElementVNode("img", {
                                    src: row.cover,
                                    alt: "",
                                    loading: "lazy",
                                    onError: hideImg
                                  }, null, 40, _hoisted_84),
                                  createElementVNode(
                                    "span",
                                    _hoisted_85,
                                    toDisplayString(unref(fmtTime)(row.duration)),
                                    1
                                    /* TEXT */
                                  )
                                ]),
                                createElementVNode("div", _hoisted_86, [
                                  createElementVNode(
                                    "h3",
                                    _hoisted_87,
                                    toDisplayString(row.title),
                                    1
                                    /* TEXT */
                                  ),
                                  createElementVNode("span", _hoisted_88, [
                                    createVNode(Icon, {
                                      name: "user",
                                      size: 10
                                    }),
                                    createTextVNode(
                                      " " + toDisplayString(row.author),
                                      1
                                      /* TEXT */
                                    )
                                  ]),
                                  createElementVNode("div", _hoisted_89, [
                                    createElementVNode("span", null, [
                                      createVNode(Icon, {
                                        name: "play",
                                        size: 10
                                      }),
                                      createTextVNode(
                                        " " + toDisplayString(unref(fmtCount)(row.stats.view)),
                                        1
                                        /* TEXT */
                                      )
                                    ]),
                                    createElementVNode("span", null, [
                                      createVNode(Icon, {
                                        name: "comment",
                                        size: 10
                                      }),
                                      createTextVNode(
                                        " " + toDisplayString(unref(fmtCount)(row.stats.comment)),
                                        1
                                        /* TEXT */
                                      )
                                    ])
                                  ])
                                ]),
                                createElementVNode("button", {
                                  class: "rel__more",
                                  "aria-label": "更多",
                                  onClick: withModifiers(($event) => openMoreFor(row), ["stop"])
                                }, [
                                  createVNode(Icon, {
                                    name: "moreVertical",
                                    size: 15
                                  })
                                ], 8, _hoisted_90)
                              ], 8, _hoisted_82);
                            }),
                            128
                            /* KEYED_FRAGMENT */
                          ))
                        ])) : !d.loading ? (openBlock(), createElementBlock("div", _hoisted_91, [
                          createVNode(Icon, {
                            name: "film",
                            size: 20
                          }),
                          _cache[30] || (_cache[30] = createElementVNode(
                            "span",
                            null,
                            "暂无相关推荐",
                            -1
                            /* CACHED */
                          ))
                        ])) : createCommentVNode("v-if", true)
                      ]),
                      _cache[31] || (_cache[31] = createElementVNode(
                        "div",
                        { class: "end" },
                        "— 已经到底了 —",
                        -1
                        /* CACHED */
                      ))
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ],
                64
                /* STABLE_FRAGMENT */
              )) : (openBlock(), createBlock(CommentPanel, {
                key: 1,
                ref_key: "commentPanelRef",
                ref: commentPanelRef,
                item: item.value
              }, null, 8, ["item"]))
            ],
            2
            /* CLASS */
          )
        ],
        2
        /* CLASS */
      );
    };
  }
});
const DetailView = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-f89f3ef8"]]);
const _hoisted_1$9 = ["src"];
const _hoisted_2$9 = {
  key: 1,
  class: "poster-veil"
};
const _hoisted_3$9 = ["poster", "src", "muted", "loop"];
const _hoisted_4$8 = {
  key: 2,
  class: "hint"
};
const _hoisted_5$6 = { class: "hint__play" };
const _hoisted_6$6 = { class: "hint__text" };
const _hoisted_7$6 = { class: "flash__disc" };
const _hoisted_8$6 = {
  key: 0,
  class: "flash__text"
};
const _hoisted_9$6 = {
  key: 1,
  class: "flash__text"
};
const _hoisted_10$5 = {
  key: 2,
  class: "state"
};
const _hoisted_11$4 = {
  key: 3,
  class: "state state--card"
};
const _hoisted_12$4 = { class: "state__icon" };
const _hoisted_13$4 = { class: "state__btns" };
const _hoisted_14$4 = { class: "top__watch" };
const _hoisted_15$4 = { class: "num" };
const _hoisted_16$4 = { class: "rail__icon" };
const _hoisted_17$4 = { class: "num" };
const _hoisted_18$4 = { class: "rail__icon" };
const _hoisted_19$3 = { class: "num" };
const _hoisted_20$3 = { class: "rail__icon" };
const _hoisted_21$3 = { class: "num" };
const _hoisted_22$3 = { class: "rail__icon" };
const _hoisted_23$2 = { class: "num" };
const _hoisted_24$1 = { class: "rail__icon" };
const _hoisted_25$1 = { class: "num" };
const _hoisted_26$1 = { class: "author" };
const _hoisted_27$1 = { class: "author__avatar" };
const _hoisted_28 = ["src"];
const _hoisted_29 = { key: 1 };
const _hoisted_30 = { class: "author__text" };
const _hoisted_31 = {
  key: 0,
  class: "desc"
};
const _hoisted_32 = { class: "meta num" };
const _hoisted_33 = {
  key: 0,
  class: "meta__tag"
};
const _hoisted_34 = { class: "meta__idx" };
const _hoisted_35 = { class: "controls" };
const _hoisted_36 = { class: "num" };
const _hoisted_37 = { class: "dmbar" };
const _hoisted_38 = { class: "dmbar__input" };
const _hoisted_39 = { class: "scrub__track" };
const _hoisted_40 = { class: "scrub__times num" };
const _hoisted_41 = { class: "dim" };
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "PlayerView",
  props: {
    active: { type: Boolean, default: true }
  },
  setup(__props) {
    const props = __props;
    const p = flow.player;
    const item = currentItem;
    const ready = ref(false);
    const dragY = ref(0);
    const dragging = ref(false);
    const danmakuDraft = ref("");
    const chromeOn = computed(() => p.showChrome || !settings.autoHideChrome);
    const watching = computed(() => {
      var _a;
      const view = ((_a = item.value) == null ? void 0 : _a.stats.view) || 0;
      return view > 1e3 ? "".concat(fmtCount(Math.max(1, Math.round(view / 5e3)))) : "1";
    });
    const qualityShort = computed(() => {
      if (!p.play) return "画质";
      return p.play.label.replace("高清 ", "").replace("清晰 ", "").replace("流畅 ", "");
    });
    const frameClass = computed(() => {
      var _a, _b;
      return {
        "frame--portrait": ((_a = item.value) == null ? void 0 : _a.shape) === "portrait",
        "frame--square": ((_b = item.value) == null ? void 0 : _b.shape) === "square",
        "frame--wide": !item.value || item.value.shape === "landscape"
      };
    });
    const flashIcon = computed(() => {
      if (p.gestureFlash === "play") return "play";
      if (p.gestureFlash === "pause") return "pause";
      if (p.gestureFlash === "like") return "heartFill";
      if (p.gestureFlash === "speed") return "bolt";
      return p.gestureFlash === "seek-f" ? "chevronRight" : "chevronLeft";
    });
    function setVideo(el) {
      videoEl.value = el || null;
    }
    function onMeta() {
      var _a;
      const video = videoEl.value;
      if (!video) return;
      p.duration = video.duration || ((_a = item.value) == null ? void 0 : _a.duration) || 0;
      if (p.currentTime > 1 && video.currentTime < 1) {
        try {
          video.currentTime = Math.min(p.currentTime, Math.max(0, (video.duration || 0) - 0.5));
        } catch (e) {
        }
      }
      if (settings.autoplay) void video.play().catch(() => void 0);
    }
    function onTime() {
      const video = videoEl.value;
      if (!video) return;
      p.currentTime = video.currentTime;
      if (video.duration && isFinite(video.duration)) p.duration = video.duration;
      if (Math.floor(video.currentTime) % 5 === 0) saveProgress(400);
    }
    function onProgress() {
      const video = videoEl.value;
      if (!video || !video.buffered.length || !video.duration) return;
      p.buffered = video.buffered.end(video.buffered.length - 1) / video.duration;
    }
    function onPause() {
      p.playing = false;
      saveProgress(200);
      p.showChrome = true;
    }
    function onPlaying() {
      p.waiting = false;
      p.playing = true;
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
    function onError() {
      if (!p.play) return;
      p.playError = "视频源加载失败，可能是直链过期或被限制。";
    }
    function retry() {
      p.playError = "";
      void startCurrent(p.currentTime);
    }
    function toggleMute() {
      p.muted = !p.muted;
      patchSettings({ muted: p.muted }, true);
    }
    function cycleRate() {
      const list = [1, 1.25, 1.5, 2, 0.75];
      const next = list[(list.indexOf(p.rate) + 1) % list.length];
      setRate(next);
    }
    function setRate(rate) {
      p.rate = rate;
      patchSettings({ playbackRate: rate }, true);
    }
    function openComments() {
      openPage("comments", { item: item.value || void 0 });
    }
    function openMore() {
      if (item.value) openPage("more", { item: item.value });
    }
    function searchSame() {
      var _a;
      const author = (_a = item.value) == null ? void 0 : _a.author;
      if (!author) return;
      setView("search");
      flow.search.keyword = author;
      void doSearch(author);
    }
    function toggleImmersion() {
      p.showChrome = !p.showChrome;
    }
    async function sendDanmaku() {
      const text = danmakuDraft.value.trim();
      if (!text || !item.value) return;
      if (!requireLogin("发弹幕")) return;
      try {
        await rpc("feed.danmaku.send", { item: item.value, text, timeMs: Math.round(p.currentTime * 1e3) });
        danmakuDraft.value = "";
        pushToast("弹幕已发送", "ok");
      } catch (error) {
        pushError(error, "弹幕发送失败");
      }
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
      p.showChrome = true;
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
      if (longActive || !settings.gestureSwipe) return;
      if (!swiped && Math.abs(dy) > Math.max(46, settings.swipeThreshold)) {
        swiped = true;
        dragY.value = dy > 0 ? Math.min(110, dy * 0.38) : Math.max(-110, dy * 0.38);
      } else if (Math.abs(dy) > 6) {
        dragY.value = Math.max(-110, Math.min(110, dy * 0.26));
      }
    }
    function end(x, y) {
      dragging.value = false;
      if (longTimer) window.clearTimeout(longTimer);
      const dy = y - startY;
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
      const ratio = x / window.innerWidth;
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
          flash(p.playing ? "pause" : "play");
        } else if (tapCount >= 2 && settings.gestureDoubleTapLike) {
          void toggleLike();
        }
        tapCount = 0;
      }, 240);
    }
    function onDown(event) {
      const t = event.touches[0];
      if (t) begin(t.clientX, t.clientY);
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
      const t = event.touches[0];
      if (t) move(t.clientX, t.clientY);
    }
    function onUp(event) {
      const t = event.changedTouches[0];
      if (t) end(t.clientX, t.clientY);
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
    let scrubbing = false;
    let rectLeft = 0;
    let rectWidth = 1;
    function scrubStart(event) {
      const rect = event.currentTarget.getBoundingClientRect();
      rectLeft = rect.left;
      rectWidth = rect.width;
      scrubbing = true;
      applyScrub(event.clientX);
      const move2 = (e) => {
        if (scrubbing) applyScrub(e.clientX);
      };
      const up = () => {
        scrubbing = false;
        saveProgress(120);
        window.removeEventListener("pointermove", move2);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move2);
      window.addEventListener("pointerup", up);
    }
    function applyScrub(clientX) {
      var _a;
      const ratio = Math.max(0, Math.min(1, (clientX - rectLeft) / rectWidth));
      const total = p.duration || ((_a = item.value) == null ? void 0 : _a.duration) || 0;
      void seekTo(ratio * total);
    }
    let hideTimer = null;
    function armHide() {
      if (hideTimer) window.clearTimeout(hideTimer);
      if (!settings.autoHideChrome) return;
      if (!p.playing || !p.showChrome) return;
      hideTimer = window.setTimeout(() => {
        if (p.playing && ui.pages.length <= 1) p.showChrome = false;
      }, Math.max(2, settings.chromeDelay) * 1e3);
    }
    watch(
      () => p.playing,
      (val) => {
        if (val) armHide();
        else p.showChrome = true;
      }
    );
    watch(
      () => p.showChrome,
      () => armHide()
    );
    watch(
      () => {
        var _a;
        return (_a = p.play) == null ? void 0 : _a.url;
      },
      async (url) => {
        ready.value = false;
        if (!url) return;
        const video = videoEl.value;
        if (!video) return;
        video.muted = p.muted;
        video.playbackRate = p.rate;
        if (settings.autoplay) {
          await new Promise((r) => window.setTimeout(r, 60));
          void video.play().catch(() => void 0);
        }
      }
    );
    watch(
      () => settings.muted,
      (val) => {
        if (videoEl.value) videoEl.value.muted = val;
      }
    );
    watch(
      () => settings.playbackRate,
      (val) => {
        if (videoEl.value) videoEl.value.playbackRate = val;
        p.rate = val;
      }
    );
    function onKey(event) {
      const target = event.target;
      if (target && /INPUT|TEXTAREA/.test(target.tagName)) return;
      const key = event.key;
      if (key === " ") {
        event.preventDefault();
        void togglePlay();
      } else if (key === "ArrowDown") nextVideo();
      else if (key === "ArrowUp") prevVideo();
      else if (key === "ArrowLeft") seekBy(-settings.seekStep);
      else if (key === "ArrowRight") seekBy(settings.seekStep);
      else if (key === "Escape") {
        if (ui.pages.length > 1) backPage();
        else if (p.showChrome && !settings.autoHideChrome) void closePlayer();
        else p.showChrome = true;
      }
    }
    let wasPlayingBeforeCover = false;
    watch(
      () => props.active,
      (on) => {
        const video = videoEl.value;
        if (!video) return;
        if (!on) {
          wasPlayingBeforeCover = !video.paused;
          video.pause();
        } else if (wasPlayingBeforeCover) {
          void video.play().catch(() => void 0);
        }
      }
    );
    onMounted(() => {
      window.addEventListener("keydown", onKey);
      document.addEventListener("pointerdown", onAnyTouch, { passive: true });
      armHide();
      void refreshOverlayStatus();
    });
    function onAnyTouch() {
      if (!p.showChrome) p.showChrome = true;
      armHide();
    }
    onBeforeUnmount(() => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onAnyTouch);
      if (hideTimer) window.clearTimeout(hideTimer);
      if (longTimer) window.clearTimeout(longTimer);
      if (tapTimer) window.clearTimeout(tapTimer);
      void flushProgress();
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["player", { "is-immersive": !unref(p).showChrome }])
        },
        [
          createCommentVNode(" 舞台 "),
          createElementVNode(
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
              _cache[17] || (_cache[17] = createElementVNode(
                "div",
                { class: "veil" },
                null,
                -1
                /* CACHED */
              )),
              createVNode(Transition, { name: "swap" }, {
                default: withCtx(() => {
                  var _a2, _b2, _c2, _d2;
                  return [
                    (openBlock(), createElementBlock(
                      "div",
                      {
                        key: unref(item) ? unref(item).id : "empty",
                        class: normalizeClass(["frame", [frameClass.value, { "is-dragging": dragging.value }]]),
                        style: normalizeStyle({ transform: dragY.value ? "translate3d(0, ".concat(dragY.value, "px, 0)") : void 0 })
                      },
                      [
                        ((_a2 = unref(item)) == null ? void 0 : _a2.cover) ? (openBlock(), createElementBlock("img", {
                          key: 0,
                          class: "poster",
                          src: unref(item).cover,
                          alt: ""
                        }, null, 8, _hoisted_1$9)) : createCommentVNode("v-if", true),
                        ((_b2 = unref(item)) == null ? void 0 : _b2.cover) ? (openBlock(), createElementBlock("div", _hoisted_2$9)) : createCommentVNode("v-if", true),
                        createElementVNode("video", {
                          ref: setVideo,
                          class: normalizeClass(["video", { "is-ready": ready.value }]),
                          poster: ((_c2 = unref(item)) == null ? void 0 : _c2.cover) || void 0,
                          src: ((_d2 = unref(p).play) == null ? void 0 : _d2.url) || void 0,
                          playsinline: "",
                          "webkit-playsinline": "",
                          preload: "auto",
                          muted: unref(p).muted,
                          loop: unref(settings).loop,
                          onLoadedmetadata: onMeta,
                          onTimeupdate: onTime,
                          onProgress,
                          onPlay: _cache[0] || (_cache[0] = ($event) => unref(p).playing = true),
                          onPause,
                          onWaiting: _cache[1] || (_cache[1] = ($event) => unref(p).waiting = true),
                          onPlaying,
                          onEnded,
                          onError
                        }, null, 42, _hoisted_3$9),
                        !unref(p).playing && !unref(p).playLoading && !unref(p).playError ? (openBlock(), createElementBlock("div", _hoisted_4$8, [
                          createElementVNode("span", _hoisted_5$6, [
                            createVNode(Icon, {
                              name: "play",
                              size: 26
                            })
                          ]),
                          createElementVNode(
                            "span",
                            _hoisted_6$6,
                            toDisplayString(unref(p).play ? "点击播放" : unref(settings).autoplay ? "正在取流…" : "点击播放"),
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
              unref(p).danmakuOn && unref(p).danmaku.length ? (openBlock(), createBlock(DanmakuLayer, {
                key: 1,
                items: unref(p).danmaku,
                video: unref(videoEl)
              }, null, 8, ["items", "video"])) : createCommentVNode("v-if", true),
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
                [..._cache[14] || (_cache[14] = [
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
                  unref(p).gestureFlash ? (openBlock(), createElementBlock(
                    "div",
                    {
                      key: 0,
                      class: normalizeClass(["flash", "flash--".concat(unref(p).gestureFlash)])
                    },
                    [
                      createElementVNode("div", _hoisted_7$6, [
                        createVNode(Icon, {
                          name: flashIcon.value,
                          size: 30
                        }, null, 8, ["name"]),
                        unref(p).gestureFlash === "speed" ? (openBlock(), createElementBlock("span", _hoisted_8$6, "2× 快进中")) : unref(p).gestureFlash === "like" ? (openBlock(), createElementBlock("span", _hoisted_9$6, "已点赞")) : createCommentVNode("v-if", true)
                      ])
                    ],
                    2
                    /* CLASS */
                  )) : createCommentVNode("v-if", true)
                ]),
                _: 1
                /* STABLE */
              }),
              unref(p).playLoading ? (openBlock(), createElementBlock("div", _hoisted_10$5, [..._cache[15] || (_cache[15] = [
                createElementVNode(
                  "span",
                  { class: "loader" },
                  [
                    createElementVNode("i"),
                    createElementVNode("i")
                  ],
                  -1
                  /* CACHED */
                ),
                createElementVNode(
                  "p",
                  null,
                  "正在取流…",
                  -1
                  /* CACHED */
                )
              ])])) : unref(p).playError ? (openBlock(), createElementBlock("div", _hoisted_11$4, [
                createElementVNode("span", _hoisted_12$4, [
                  createVNode(Icon, {
                    name: "alert",
                    size: 18
                  })
                ]),
                _cache[16] || (_cache[16] = createElementVNode(
                  "strong",
                  null,
                  "这个视频播不了",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "p",
                  null,
                  toDisplayString(unref(p).playError),
                  1
                  /* TEXT */
                ),
                createElementVNode("div", _hoisted_13$4, [
                  createElementVNode("button", {
                    class: "btn-ghost",
                    onClick: retry
                  }, "重试"),
                  createElementVNode("button", {
                    class: "btn-primary",
                    onClick: _cache[2] || (_cache[2] = //@ts-ignore
                    (...args) => unref(nextVideo) && unref(nextVideo)(...args))
                  }, "换一个")
                ])
              ])) : createCommentVNode("v-if", true)
            ],
            32
            /* NEED_HYDRATION */
          ),
          createCommentVNode(" 顶部栏 "),
          createElementVNode(
            "header",
            {
              class: "top",
              style: normalizeStyle({ opacity: chromeOn.value ? unref(settings).topOpacity : 0 })
            },
            [
              createElementVNode("button", {
                class: "top__btn",
                onClick: _cache[3] || (_cache[3] = //@ts-ignore
                (...args) => unref(closePlayer) && unref(closePlayer)(...args))
              }, [
                createVNode(Icon, {
                  name: "chevronLeft",
                  size: 22
                })
              ]),
              createElementVNode("div", _hoisted_14$4, [
                createVNode(Icon, {
                  name: "eye",
                  size: 13
                }),
                createElementVNode(
                  "span",
                  _hoisted_15$4,
                  toDisplayString(watching.value),
                  1
                  /* TEXT */
                ),
                _cache[18] || (_cache[18] = createElementVNode(
                  "span",
                  null,
                  "人正在看",
                  -1
                  /* CACHED */
                ))
              ]),
              _cache[19] || (_cache[19] = createElementVNode(
                "span",
                { class: "top__spacer" },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode("button", {
                class: "top__btn",
                onClick: searchSame
              }, [
                createVNode(Icon, {
                  name: "search",
                  size: 19
                })
              ]),
              createElementVNode("button", {
                class: "top__btn",
                onClick: openMore
              }, [
                createVNode(Icon, {
                  name: "moreVertical",
                  size: 19
                })
              ])
            ],
            4
            /* STYLE */
          ),
          unref(settings).aiHud && chromeOn.value ? (openBlock(), createBlock(AiDock, { key: 0 })) : createCommentVNode("v-if", true),
          createCommentVNode(" 右侧操作栏 "),
          createElementVNode(
            "aside",
            {
              class: normalizeClass(["rail", { "rail--tuck": unref(ui).aiOpen }]),
              style: normalizeStyle({ opacity: chromeOn.value ? 1 : 0 })
            },
            [
              createElementVNode(
                "button",
                {
                  class: normalizeClass(["rail__btn", { "is-on": unref(p).liked }]),
                  onClick: _cache[4] || (_cache[4] = //@ts-ignore
                  (...args) => unref(toggleLike) && unref(toggleLike)(...args))
                },
                [
                  createElementVNode("span", _hoisted_16$4, [
                    createVNode(Icon, {
                      name: unref(p).liked ? "heartFill" : "thumbUp",
                      size: 24
                    }, null, 8, ["name"])
                  ]),
                  createElementVNode(
                    "span",
                    _hoisted_17$4,
                    toDisplayString(unref(fmtCount)(((_b = unref(item)) == null ? void 0 : _b.stats.like) || 0)),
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
                createElementVNode("span", _hoisted_18$4, [
                  createVNode(Icon, {
                    name: "comment",
                    size: 23
                  })
                ]),
                createElementVNode(
                  "span",
                  _hoisted_19$3,
                  toDisplayString(unref(fmtCount)(((_c = unref(item)) == null ? void 0 : _c.stats.comment) || 0)),
                  1
                  /* TEXT */
                )
              ]),
              createElementVNode(
                "button",
                {
                  class: normalizeClass(["rail__btn", { "is-on": unref(p).coined }]),
                  onClick: _cache[5] || (_cache[5] = //@ts-ignore
                  (...args) => unref(giveCoin) && unref(giveCoin)(...args))
                },
                [
                  createElementVNode("span", _hoisted_20$3, [
                    createVNode(Icon, {
                      name: "coin",
                      size: 23
                    })
                  ]),
                  createElementVNode(
                    "span",
                    _hoisted_21$3,
                    toDisplayString(unref(fmtCount)(((_d = unref(item)) == null ? void 0 : _d.stats.coin) || 0)),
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
                  class: normalizeClass(["rail__btn", { "is-on": unref(p).faved }]),
                  onClick: _cache[6] || (_cache[6] = //@ts-ignore
                  (...args) => unref(toggleFav) && unref(toggleFav)(...args))
                },
                [
                  createElementVNode("span", _hoisted_22$3, [
                    createVNode(Icon, {
                      name: unref(p).faved ? "starFill" : "star",
                      size: 23
                    }, null, 8, ["name"])
                  ]),
                  createElementVNode(
                    "span",
                    _hoisted_23$2,
                    toDisplayString(unref(fmtCount)(((_e = unref(item)) == null ? void 0 : _e.stats.fav) || 0)),
                    1
                    /* TEXT */
                  )
                ],
                2
                /* CLASS */
              ),
              createElementVNode("button", {
                class: "rail__btn",
                onClick: _cache[7] || (_cache[7] = //@ts-ignore
                (...args) => unref(shareCurrent) && unref(shareCurrent)(...args))
              }, [
                createElementVNode("span", _hoisted_24$1, [
                  createVNode(Icon, {
                    name: "share",
                    size: 22
                  })
                ]),
                createElementVNode(
                  "span",
                  _hoisted_25$1,
                  toDisplayString(unref(fmtCount)(((_f = unref(item)) == null ? void 0 : _f.stats.share) || 0)),
                  1
                  /* TEXT */
                )
              ])
            ],
            6
            /* CLASS, STYLE */
          ),
          createCommentVNode(" 底部信息 "),
          createElementVNode(
            "footer",
            {
              class: "bottom",
              style: normalizeStyle({ opacity: chromeOn.value ? 1 : 0 }),
              onPointerdown: _cache[13] || (_cache[13] = withModifiers(() => {
              }, ["stop"]))
            },
            [
              createElementVNode("div", _hoisted_26$1, [
                createElementVNode("div", _hoisted_27$1, [
                  ((_g = unref(item)) == null ? void 0 : _g.avatar) ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    src: unref(item).avatar,
                    alt: ""
                  }, null, 8, _hoisted_28)) : (openBlock(), createElementBlock(
                    "span",
                    _hoisted_29,
                    toDisplayString((((_h = unref(item)) == null ? void 0 : _h.author) || "?").slice(0, 1)),
                    1
                    /* TEXT */
                  ))
                ]),
                createElementVNode("div", _hoisted_30, [
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(((_i = unref(item)) == null ? void 0 : _i.author) || "未知 UP 主"),
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(unref(item) ? unref(timeAgo)(unref(item).publishedAt || 0) : ""),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass(["follow", { "is-on": unref(p).followed }]),
                    onClick: _cache[8] || (_cache[8] = //@ts-ignore
                    (...args) => unref(toggleFollow) && unref(toggleFollow)(...args))
                  },
                  toDisplayString(unref(p).followed ? "已关注" : "+ 关注"),
                  3
                  /* TEXT, CLASS */
                )
              ]),
              createElementVNode(
                "h2",
                {
                  class: normalizeClass(["title", { "is-open": unref(p).expandedTitle }]),
                  onClick: _cache[9] || (_cache[9] = ($event) => unref(p).expandedTitle = !unref(p).expandedTitle)
                },
                toDisplayString(((_j = unref(item)) == null ? void 0 : _j.title) || "还没有视频"),
                3
                /* TEXT, CLASS */
              ),
              unref(p).expandedTitle && ((_k = unref(item)) == null ? void 0 : _k.desc) ? (openBlock(), createElementBlock(
                "p",
                _hoisted_31,
                toDisplayString(unref(item).desc),
                1
                /* TEXT */
              )) : createCommentVNode("v-if", true),
              createElementVNode("div", _hoisted_32, [
                createElementVNode("span", null, [
                  createVNode(Icon, {
                    name: "play",
                    size: 11
                  }),
                  createTextVNode(
                    " " + toDisplayString(unref(fmtCount)(((_l = unref(item)) == null ? void 0 : _l.stats.view) || 0)),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode("span", null, [
                  createVNode(Icon, {
                    name: "comment",
                    size: 11
                  }),
                  createTextVNode(
                    " " + toDisplayString(unref(fmtCount)(((_m = unref(item)) == null ? void 0 : _m.stats.comment) || 0)),
                    1
                    /* TEXT */
                  )
                ]),
                ((_n = unref(item)) == null ? void 0 : _n.tags) && unref(item).tags[0] ? (openBlock(), createElementBlock(
                  "span",
                  _hoisted_33,
                  toDisplayString(unref(item).tags[0]),
                  1
                  /* TEXT */
                )) : createCommentVNode("v-if", true),
                createElementVNode(
                  "span",
                  _hoisted_34,
                  toDisplayString(unref(p).index + 1) + " / " + toDisplayString(unref(p).items.length),
                  1
                  /* TEXT */
                )
              ]),
              createElementVNode("div", _hoisted_35, [
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass(["ctl", { "is-on": unref(p).danmakuOn }]),
                    onClick: _cache[10] || (_cache[10] = //@ts-ignore
                    (...args) => unref(toggleDanmaku) && unref(toggleDanmaku)(...args))
                  },
                  [
                    createVNode(Icon, {
                      name: "comment",
                      size: 13
                    }),
                    createTextVNode(
                      " " + toDisplayString(unref(p).danmakuOn ? "弹幕开" : "弹幕关"),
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
                    class: normalizeClass(["ctl", { "is-on": !unref(p).muted }]),
                    onClick: toggleMute
                  },
                  [
                    createVNode(Icon, {
                      name: unref(p).muted ? "volumeOff" : "volumeOn",
                      size: 13
                    }, null, 8, ["name"]),
                    createTextVNode(
                      " " + toDisplayString(unref(p).muted ? "静音" : "有声"),
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                ),
                createElementVNode("button", {
                  class: "ctl",
                  onClick: cycleRate
                }, [
                  createElementVNode(
                    "span",
                    _hoisted_36,
                    toDisplayString(unref(p).rate) + "×",
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode("button", {
                  class: "ctl",
                  onClick: openMore
                }, [
                  createVNode(Icon, {
                    name: "quality",
                    size: 13
                  }),
                  createTextVNode(
                    " " + toDisplayString(qualityShort.value),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass(["ctl", { "is-on": unref(flow).overlayOpen }]),
                    onClick: _cache[11] || (_cache[11] = //@ts-ignore
                    (...args) => unref(toggleOverlay) && unref(toggleOverlay)(...args))
                  },
                  [
                    createVNode(Icon, {
                      name: unref(flow).overlayOpen ? "minimize" : "pip",
                      size: 13
                    }, null, 8, ["name"]),
                    createTextVNode(
                      " " + toDisplayString(unref(flow).overlayOpen ? "关悬浮窗" : "悬浮窗"),
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                ),
                createElementVNode("button", {
                  class: "ctl",
                  onClick: toggleImmersion
                }, [
                  createVNode(Icon, {
                    name: unref(p).showChrome ? "fullscreen" : "minimize",
                    size: 13
                  }, null, 8, ["name"]),
                  createTextVNode(
                    " " + toDisplayString(unref(p).showChrome ? "沉浸" : "退出"),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              createElementVNode("div", _hoisted_37, [
                createElementVNode("div", _hoisted_38, [
                  createVNode(Icon, {
                    name: "comment",
                    size: 13
                  }),
                  withDirectives(createElementVNode(
                    "input",
                    {
                      "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => danmakuDraft.value = $event),
                      placeholder: "发个友善的弹幕吧",
                      maxlength: "60",
                      onKeydown: withKeys(sendDanmaku, ["enter"])
                    },
                    null,
                    544
                    /* NEED_HYDRATION, NEED_PATCH */
                  ), [
                    [vModelText, danmakuDraft.value]
                  ]),
                  danmakuDraft.value ? (openBlock(), createElementBlock("button", {
                    key: 0,
                    class: "dmbar__send",
                    onClick: sendDanmaku
                  }, [
                    createVNode(Icon, {
                      name: "send",
                      size: 13
                    })
                  ])) : createCommentVNode("v-if", true)
                ])
              ]),
              createElementVNode(
                "div",
                {
                  class: "scrub",
                  onPointerdown: withModifiers(scrubStart, ["prevent"])
                },
                [
                  createElementVNode("div", _hoisted_39, [
                    createElementVNode(
                      "div",
                      {
                        class: "scrub__buffer",
                        style: normalizeStyle({ width: "".concat(unref(p).buffered * 100, "%") })
                      },
                      null,
                      4
                      /* STYLE */
                    ),
                    createElementVNode(
                      "div",
                      {
                        class: "scrub__fill",
                        style: normalizeStyle({ width: "".concat(_ctx.progress * 100, "%") })
                      },
                      [..._cache[20] || (_cache[20] = [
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
                  createElementVNode("div", _hoisted_40, [
                    createElementVNode(
                      "span",
                      null,
                      toDisplayString(unref(fmtTime)(unref(p).currentTime)),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_41,
                      toDisplayString(unref(fmtTime)(unref(p).duration || ((_o = unref(item)) == null ? void 0 : _o.duration) || 0)),
                      1
                      /* TEXT */
                    )
                  ])
                ],
                32
                /* NEED_HYDRATION */
              )
            ],
            36
            /* STYLE, NEED_HYDRATION */
          )
        ],
        2
        /* CLASS */
      );
    };
  }
});
const PlayerView = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-d70b2ff2"]]);
const _hoisted_1$8 = { class: "ph" };
const _hoisted_2$8 = { class: "ph__title" };
const _hoisted_3$8 = { key: 0 };
const _hoisted_4$7 = { class: "ph__actions" };
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "PageHeader",
  props: {
    title: {},
    subtitle: {}
  },
  emits: ["back"],
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("header", _hoisted_1$8, [
        createElementVNode("button", {
          class: "ph__btn",
          "aria-label": "返回",
          onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("back"))
        }, [
          createVNode(Icon, {
            name: "chevronLeft",
            size: 22
          })
        ]),
        createElementVNode("div", _hoisted_2$8, [
          createElementVNode(
            "strong",
            null,
            toDisplayString(__props.title),
            1
            /* TEXT */
          ),
          __props.subtitle ? (openBlock(), createElementBlock(
            "span",
            _hoisted_3$8,
            toDisplayString(__props.subtitle),
            1
            /* TEXT */
          )) : createCommentVNode("v-if", true)
        ]),
        createElementVNode("div", _hoisted_4$7, [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ])
      ]);
    };
  }
});
const PageHeader = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-763c30df"]]);
const _hoisted_1$7 = { class: "page" };
const _hoisted_2$7 = { class: "page__body" };
const _hoisted_3$7 = {
  key: 1,
  class: "empty"
};
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "CommentsPage",
  props: {
    route: {}
  },
  setup(__props) {
    const props = __props;
    const item = computed(() => {
      var _a;
      return ((_a = props.route) == null ? void 0 : _a.item) || currentItem.value || null;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$7, [
        createVNode(PageHeader, {
          title: "评论",
          subtitle: item.value ? item.value.title.slice(0, 30) : "",
          onBack: unref(backPage)
        }, null, 8, ["subtitle", "onBack"]),
        createElementVNode("div", _hoisted_2$7, [
          item.value ? (openBlock(), createBlock(CommentPanel, {
            key: 0,
            item: item.value
          }, null, 8, ["item"])) : (openBlock(), createElementBlock("div", _hoisted_3$7, [
            createVNode(Icon, {
              name: "comment",
              size: 22
            }),
            _cache[0] || (_cache[0] = createElementVNode(
              "span",
              null,
              "当前没有视频",
              -1
              /* CACHED */
            ))
          ]))
        ])
      ]);
    };
  }
});
const CommentsPage = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-7ca1a8a0"]]);
const _hoisted_1$6 = { class: "page" };
const _hoisted_2$6 = {
  ref: "scrollRef",
  class: "page__body"
};
const _hoisted_3$6 = {
  key: 0,
  class: "root"
};
const _hoisted_4$6 = {
  key: 1,
  class: "skeleton"
};
const _hoisted_5$5 = {
  key: 2,
  class: "state"
};
const _hoisted_6$5 = { class: "state__icon" };
const _hoisted_7$5 = {
  key: 3,
  class: "state"
};
const _hoisted_8$5 = { class: "state__icon" };
const _hoisted_9$5 = {
  key: 4,
  class: "list"
};
const _hoisted_10$4 = ["disabled"];
const _hoisted_11$3 = {
  key: 6,
  class: "note"
};
const _hoisted_12$3 = { class: "composer" };
const _hoisted_13$3 = {
  key: 0,
  class: "replybar"
};
const _hoisted_14$3 = { class: "ellipsis" };
const _hoisted_15$3 = { class: "composer-row" };
const _hoisted_16$3 = { class: "field" };
const _hoisted_17$3 = ["placeholder", "onKeydown"];
const _hoisted_18$3 = ["disabled"];
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "RepliesPage",
  props: {
    route: {}
  },
  setup(__props) {
    const props = __props;
    const state = reactive({
      loading: false,
      items: [],
      next: null,
      total: 0,
      notes: [],
      error: ""
    });
    const draft = ref("");
    const sending = ref(false);
    const target = ref(null);
    const inputRef = ref(null);
    const item = computed(() => props.route.item || null);
    const root = computed(() => props.route.rootComment || null);
    const placeholder = computed(() => target.value ? "回复 @".concat(target.value.user) : "说点什么…");
    async function load(reset = true) {
      if (!item.value || !props.route.rootId || state.loading) return;
      state.loading = true;
      state.error = "";
      if (reset) {
        state.items = [];
        state.next = null;
        state.notes = [];
      }
      try {
        const res = await rpc("feed.replies", {
          item: item.value,
          rootId: props.route.rootId,
          cursor: reset ? null : state.next
        });
        const known = new Set(state.items.map((row) => row.id));
        state.items = reset ? res.items || [] : state.items.concat((res.items || []).filter((row) => !known.has(row.id)));
        state.next = res.next;
        state.total = res.total || state.items.length;
        state.notes = res.notes || [];
      } catch (error) {
        state.error = normalizeError(error).message || "回复加载失败";
      } finally {
        state.loading = false;
      }
    }
    function onFocus() {
      var _a;
      if (!authed.value) {
        (_a = inputRef.value) == null ? void 0 : _a.blur();
        requireLogin("回复评论");
      }
    }
    function replyTo(row) {
      if (!requireLogin("回复评论")) return;
      target.value = row;
      void nextTick(() => {
        var _a;
        return (_a = inputRef.value) == null ? void 0 : _a.focus();
      });
    }
    function replyToRoot() {
      if (!requireLogin("回复评论")) return;
      target.value = null;
      void nextTick(() => {
        var _a;
        return (_a = inputRef.value) == null ? void 0 : _a.focus();
      });
    }
    async function submit() {
      const text = draft.value.trim();
      if (!text || sending.value || !item.value || !props.route.rootId) return;
      if (!requireLogin("回复评论")) return;
      sending.value = true;
      try {
        const parent = target.value ? target.value.id : props.route.rootId;
        const message = await actCommentAdd(item.value, text, props.route.rootId, parent);
        pushToast(message, "ok");
        state.items.push({
          id: "local-".concat(Date.now()),
          user: "我",
          content: text,
          likes: 0,
          replies: 0,
          time: Date.now(),
          rootId: props.route.rootId
        });
        state.total += 1;
        draft.value = "";
        target.value = null;
      } catch (error) {
        pushError(error, "回复发送失败");
      } finally {
        sending.value = false;
      }
    }
    async function likeComment(comment) {
      if (!item.value) return;
      if (!requireLogin("点赞评论")) return;
      const next = !comment.liked;
      comment.liked = next;
      comment.likes = Math.max(0, (comment.likes || 0) + (next ? 1 : -1));
      try {
        await rpc("feed.comment.like", { item: item.value, rpid: comment.id, value: next });
      } catch (error) {
        comment.liked = !next;
        comment.likes = Math.max(0, (comment.likes || 0) + (!next ? 1 : -1));
        pushError(error, "点赞失败");
      }
    }
    function dislikeComment(comment) {
      pushToast("已记录你的反馈", "ok");
    }
    onMounted(() => void load(true));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$6, [
        createVNode(PageHeader, {
          title: "回复",
          subtitle: state.total ? "共 ".concat(unref(fmtCount)(state.total), " 条回复") : "",
          onBack: unref(backPage)
        }, null, 8, ["subtitle", "onBack"]),
        createElementVNode(
          "div",
          _hoisted_2$6,
          [
            root.value ? (openBlock(), createElementBlock("div", _hoisted_3$6, [
              createVNode(CommentItem, {
                comment: root.value,
                "show-replies": false,
                onLike: likeComment,
                onDislike: dislikeComment,
                onReply: replyToRoot
              }, null, 8, ["comment"]),
              _cache[4] || (_cache[4] = createElementVNode(
                "div",
                { class: "root__divider" },
                [
                  createElementVNode("span", null, "全部回复")
                ],
                -1
                /* CACHED */
              ))
            ])) : createCommentVNode("v-if", true),
            state.loading && !state.items.length ? (openBlock(), createElementBlock("div", _hoisted_4$6, [
              (openBlock(), createElementBlock(
                Fragment,
                null,
                renderList(4, (i) => {
                  return createElementVNode("div", {
                    key: i,
                    class: "sk-row"
                  }, [..._cache[5] || (_cache[5] = [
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
                          style: { "width": "30%" }
                        }),
                        createElementVNode("div", {
                          class: "skel sk-line",
                          style: { "width": "86%" }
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
            ])) : state.error && !state.items.length ? (openBlock(), createElementBlock("div", _hoisted_5$5, [
              createElementVNode("span", _hoisted_6$5, [
                createVNode(Icon, {
                  name: "alert",
                  size: 22
                })
              ]),
              _cache[6] || (_cache[6] = createElementVNode(
                "strong",
                null,
                "回复加载失败",
                -1
                /* CACHED */
              )),
              createElementVNode(
                "p",
                null,
                toDisplayString(state.error),
                1
                /* TEXT */
              ),
              createElementVNode("button", {
                class: "btn-primary",
                onClick: _cache[0] || (_cache[0] = ($event) => load(true))
              }, "重试")
            ])) : !state.items.length ? (openBlock(), createElementBlock("div", _hoisted_7$5, [
              createElementVNode("span", _hoisted_8$5, [
                createVNode(Icon, {
                  name: "comment",
                  size: 22
                })
              ]),
              _cache[7] || (_cache[7] = createElementVNode(
                "strong",
                null,
                "还没有人回复",
                -1
                /* CACHED */
              )),
              _cache[8] || (_cache[8] = createElementVNode(
                "p",
                null,
                "来抢个沙发吧。",
                -1
                /* CACHED */
              ))
            ])) : (openBlock(), createElementBlock("ul", _hoisted_9$5, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(state.items, (row) => {
                  return openBlock(), createElementBlock("li", {
                    key: row.id
                  }, [
                    createVNode(CommentItem, {
                      comment: row,
                      "show-replies": false,
                      compact: "",
                      onLike: likeComment,
                      onDislike: dislikeComment,
                      onReply: replyTo
                    }, null, 8, ["comment"]),
                    _cache[9] || (_cache[9] = createElementVNode(
                      "div",
                      { class: "divider" },
                      null,
                      -1
                      /* CACHED */
                    ))
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])),
            state.next ? (openBlock(), createElementBlock("button", {
              key: 5,
              class: "more",
              disabled: state.loading,
              onClick: _cache[1] || (_cache[1] = ($event) => load(false))
            }, toDisplayString(state.loading ? "加载中…" : "查看更多回复"), 9, _hoisted_10$4)) : createCommentVNode("v-if", true),
            state.notes.length && state.items.length ? (openBlock(), createElementBlock("div", _hoisted_11$3, [
              createVNode(Icon, {
                name: "info",
                size: 12
              }),
              createElementVNode(
                "span",
                null,
                toDisplayString(state.notes[0]),
                1
                /* TEXT */
              )
            ])) : createCommentVNode("v-if", true),
            _cache[10] || (_cache[10] = createElementVNode(
              "div",
              { class: "flex" },
              null,
              -1
              /* CACHED */
            )),
            createElementVNode("footer", _hoisted_12$3, [
              target.value ? (openBlock(), createElementBlock("div", _hoisted_13$3, [
                createElementVNode(
                  "span",
                  _hoisted_14$3,
                  "回复 @" + toDisplayString(target.value.user),
                  1
                  /* TEXT */
                ),
                createElementVNode("button", {
                  onClick: _cache[2] || (_cache[2] = ($event) => target.value = null)
                }, [
                  createVNode(Icon, {
                    name: "close",
                    size: 12
                  })
                ])
              ])) : createCommentVNode("v-if", true),
              createElementVNode("div", _hoisted_15$3, [
                createElementVNode("div", _hoisted_16$3, [
                  withDirectives(createElementVNode("input", {
                    ref_key: "inputRef",
                    ref: inputRef,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => draft.value = $event),
                    placeholder: placeholder.value,
                    maxlength: "900",
                    enterkeyhint: "send",
                    onFocus,
                    onKeydown: withKeys(withModifiers(submit, ["prevent"]), ["enter"])
                  }, null, 40, _hoisted_17$3), [
                    [vModelText, draft.value]
                  ])
                ]),
                createElementVNode("button", {
                  class: normalizeClass(["send", { "is-on": Boolean(draft.value.trim()) }]),
                  disabled: sending.value,
                  onClick: submit
                }, [
                  createVNode(Icon, {
                    name: sending.value ? "loader" : "send",
                    size: 16,
                    class: normalizeClass({ spin: sending.value })
                  }, null, 8, ["name", "class"])
                ], 10, _hoisted_18$3)
              ])
            ])
          ],
          512
          /* NEED_PATCH */
        )
      ]);
    };
  }
});
const RepliesPage = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-5e5deec0"]]);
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
const _hoisted_1$5 = { class: "page" };
const _hoisted_2$5 = { class: "page__scroll" };
const _hoisted_3$5 = { class: "status__avatar" };
const _hoisted_4$5 = ["src"];
const _hoisted_5$4 = { key: 1 };
const _hoisted_6$4 = { class: "status__text" };
const _hoisted_7$4 = { key: 0 };
const _hoisted_8$4 = { key: 1 };
const _hoisted_9$4 = { class: "seg" };
const _hoisted_10$3 = {
  key: 0,
  class: "card"
};
const _hoisted_11$2 = { class: "card__head" };
const _hoisted_12$2 = { class: "card__title" };
const _hoisted_13$2 = { class: "tag" };
const _hoisted_14$2 = { class: "qr" };
const _hoisted_15$2 = {
  key: 0,
  class: "qr__loading"
};
const _hoisted_16$2 = ["innerHTML"];
const _hoisted_17$2 = {
  key: 3,
  class: "qr__mask qr__mask--ok"
};
const _hoisted_18$2 = {
  key: 1,
  class: "card"
};
const _hoisted_19$2 = { class: "card__head" };
const _hoisted_20$2 = { class: "card__title" };
const _hoisted_21$2 = { class: "card__btns" };
const _hoisted_22$2 = ["disabled"];
const _hoisted_23$1 = { class: "unlock" };
const _hoisted_24 = { class: "unlock__grid" };
const _hoisted_25 = {
  key: 1,
  class: "card"
};
const _hoisted_26 = { class: "done" };
const _hoisted_27 = { class: "done__icon" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "LoginPage",
  props: {
    route: {}
  },
  setup(__props) {
    const props = __props;
    const reason = computed(() => {
      var _a;
      return ((_a = props.route) == null ? void 0 : _a.reason) || ui.loginReason || "";
    });
    const tab = ref("qr");
    const cookieDraft = ref("");
    const saving = ref(false);
    const qrLoading = ref(false);
    const qrSvg = ref("");
    const qrKey = ref("");
    const qrState = ref("waiting");
    const stateText = computed(() => {
      if (qrState.value === "scanned") return "已扫码";
      if (qrState.value === "expired") return "已过期";
      return qrLoading.value ? "加载中" : "等待扫码";
    });
    let timer = null;
    function clearTimer() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }
    async function startQr() {
      clearTimer();
      qrLoading.value = true;
      qrSvg.value = "";
      qrState.value = "waiting";
      try {
        const result = await rpc("auth.qr.start");
        qrKey.value = result.key;
        const qr = qrcode(0, "M");
        qr.addData(result.url);
        qr.make();
        qrSvg.value = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
        timer = window.setInterval(() => void poll(), 2200);
      } catch (error) {
        pushError(error, "二维码获取失败");
      } finally {
        qrLoading.value = false;
      }
    }
    async function poll() {
      if (!qrKey.value) return;
      try {
        const result = await rpc("auth.qr.poll", { key: qrKey.value });
        qrState.value = result.state;
        if (result.state === "confirmed") {
          clearTimer();
          await refreshAccount();
          pushToast(result.message || "登录成功", "ok");
          window.setTimeout(() => backPage(), 750);
        } else if (result.state === "expired") {
          clearTimer();
        }
      } catch (error) {
        pushError(error, "登录状态查询失败");
      }
    }
    async function save() {
      saving.value = true;
      try {
        const result = await rpc("auth.cookie.set", { platform: "bilibili", cookie: cookieDraft.value });
        await refreshAccount();
        pushToast(result.message || "已保存", "ok");
        cookieDraft.value = "";
        window.setTimeout(() => backPage(), 550);
      } catch (error) {
        pushError(error, "Cookie 校验失败");
      } finally {
        saving.value = false;
      }
    }
    async function paste() {
      try {
        const clip = await window.aicode.clipboard.read();
        const text = (clip.text || "").trim();
        if (!text) {
          pushToast("剪贴板是空的", "info");
          return;
        }
        cookieDraft.value = text;
        await save();
      } catch (error) {
        pushError(error, "读取剪贴板失败");
      }
    }
    async function openBrowser() {
      await rpc("auth.openLoginPage", { platform: "bilibili" }).catch(() => void 0);
      pushToast("在浏览器登录后，把 Cookie 复制回来", "info");
    }
    async function doLogout() {
      await logout();
    }
    onMounted(() => {
      if (!authed.value) void startQr();
    });
    onBeforeUnmount(clearTimer);
    return (_ctx, _cache) => {
      var _a, _b, _c;
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        createVNode(PageHeader, {
          title: "登录 B 站",
          subtitle: "Cookie 加密保存在宿主 Keystore",
          onBack: unref(backPage)
        }, {
          default: withCtx(() => [
            unref(authed) ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "ph-pill",
              onClick: _cache[0] || (_cache[0] = //@ts-ignore
              (...args) => unref(backPage) && unref(backPage)(...args))
            }, "完成")) : createCommentVNode("v-if", true)
          ]),
          _: 1
          /* STABLE */
        }, 8, ["onBack"]),
        createElementVNode("div", _hoisted_2$5, [
          createElementVNode(
            "section",
            {
              class: normalizeClass(["status", { "is-on": unref(authed) }])
            },
            [
              createElementVNode("div", _hoisted_3$5, [
                ((_a = unref(flow).status) == null ? void 0 : _a.avatar) ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: unref(flow).status.avatar,
                  alt: ""
                }, null, 8, _hoisted_4$5)) : (openBlock(), createElementBlock("span", _hoisted_5$4, "B"))
              ]),
              createElementVNode("div", _hoisted_6$4, [
                createElementVNode(
                  "strong",
                  null,
                  toDisplayString(unref(authed) ? (_b = unref(flow).status) == null ? void 0 : _b.name : "未登录 · 游客模式"),
                  1
                  /* TEXT */
                ),
                unref(authed) ? (openBlock(), createElementBlock(
                  "span",
                  _hoisted_7$4,
                  "UID " + toDisplayString(((_c = unref(flow).status) == null ? void 0 : _c.mid) || "—") + " · 720P 与互动已解锁",
                  1
                  /* TEXT */
                )) : (openBlock(), createElementBlock(
                  "span",
                  _hoisted_8$4,
                  toDisplayString(reason.value ? "登录后可".concat(reason.value) : "扫码 10 秒完成，或手动粘贴 Cookie"),
                  1
                  /* TEXT */
                ))
              ]),
              unref(authed) ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "logout",
                onClick: doLogout
              }, "退出登录")) : createCommentVNode("v-if", true)
            ],
            2
            /* CLASS */
          ),
          !unref(authed) ? (openBlock(), createElementBlock(
            Fragment,
            { key: 0 },
            [
              createElementVNode("div", _hoisted_9$4, [
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass({ "is-on": tab.value === "qr" }),
                    onClick: _cache[1] || (_cache[1] = ($event) => tab.value = "qr")
                  },
                  [
                    createVNode(Icon, {
                      name: "qr",
                      size: 14
                    }),
                    _cache[5] || (_cache[5] = createTextVNode(
                      " 扫码登录 ",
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
                    class: normalizeClass({ "is-on": tab.value === "cookie" }),
                    onClick: _cache[2] || (_cache[2] = ($event) => tab.value = "cookie")
                  },
                  [
                    createVNode(Icon, {
                      name: "cookie",
                      size: 14
                    }),
                    _cache[6] || (_cache[6] = createTextVNode(
                      " Cookie 登录 ",
                      -1
                      /* CACHED */
                    ))
                  ],
                  2
                  /* CLASS */
                )
              ]),
              tab.value === "qr" ? (openBlock(), createElementBlock("section", _hoisted_10$3, [
                createElementVNode("div", _hoisted_11$2, [
                  createElementVNode("div", _hoisted_12$2, [
                    createVNode(Icon, {
                      name: "qr",
                      size: 15
                    }),
                    _cache[7] || (_cache[7] = createElementVNode(
                      "strong",
                      null,
                      "用 B 站 App 扫码",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "span",
                      _hoisted_13$2,
                      toDisplayString(stateText.value),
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
                    _cache[8] || (_cache[8] = createTextVNode(
                      " 刷新",
                      -1
                      /* CACHED */
                    ))
                  ])
                ]),
                createElementVNode("div", _hoisted_14$2, [
                  qrLoading.value ? (openBlock(), createElementBlock("div", _hoisted_15$2, [
                    createVNode(Icon, {
                      name: "loader",
                      size: 22,
                      class: "spin"
                    })
                  ])) : qrSvg.value ? (openBlock(), createElementBlock("div", {
                    key: 1,
                    class: "qr__svg",
                    innerHTML: qrSvg.value
                  }, null, 8, _hoisted_16$2)) : (openBlock(), createElementBlock("button", {
                    key: 2,
                    class: "qr__err",
                    onClick: startQr
                  }, [
                    createVNode(Icon, {
                      name: "alert",
                      size: 20
                    }),
                    _cache[9] || (_cache[9] = createElementVNode(
                      "span",
                      null,
                      "二维码获取失败，点此重试",
                      -1
                      /* CACHED */
                    ))
                  ])),
                  qrState.value === "scanned" ? (openBlock(), createElementBlock("div", _hoisted_17$2, [
                    createVNode(Icon, {
                      name: "check",
                      size: 26
                    }),
                    _cache[10] || (_cache[10] = createElementVNode(
                      "span",
                      null,
                      "已扫码，请在手机上确认",
                      -1
                      /* CACHED */
                    ))
                  ])) : qrState.value === "expired" ? (openBlock(), createElementBlock("div", {
                    key: 4,
                    class: "qr__mask",
                    onClick: startQr
                  }, [
                    createVNode(Icon, {
                      name: "refresh",
                      size: 22
                    }),
                    _cache[11] || (_cache[11] = createElementVNode(
                      "span",
                      null,
                      "二维码已过期，点击刷新",
                      -1
                      /* CACHED */
                    ))
                  ])) : createCommentVNode("v-if", true)
                ]),
                _cache[12] || (_cache[12] = createElementVNode(
                  "ol",
                  { class: "steps" },
                  [
                    createElementVNode("li", null, [
                      createElementVNode("b", null, "1"),
                      createElementVNode("span", null, "打开 B 站 App，点右上角「扫一扫」")
                    ]),
                    createElementVNode("li", null, [
                      createElementVNode("b", null, "2"),
                      createElementVNode("span", null, "扫描二维码并确认登录")
                    ]),
                    createElementVNode("li", null, [
                      createElementVNode("b", null, "3"),
                      createElementVNode("span", null, "回到这里会自动完成，无需刷新")
                    ])
                  ],
                  -1
                  /* CACHED */
                )),
                _cache[13] || (_cache[13] = createElementVNode(
                  "p",
                  { class: "hint" },
                  "扫码失败时，可切到「Cookie 登录」复制浏览器里的 Cookie。",
                  -1
                  /* CACHED */
                ))
              ])) : (openBlock(), createElementBlock("section", _hoisted_18$2, [
                createElementVNode("div", _hoisted_19$2, [
                  createElementVNode("div", _hoisted_20$2, [
                    createVNode(Icon, {
                      name: "cookie",
                      size: 15
                    }),
                    _cache[14] || (_cache[14] = createElementVNode(
                      "strong",
                      null,
                      "粘贴浏览器 Cookie",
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
                    _cache[15] || (_cache[15] = createTextVNode(
                      " 从剪贴板",
                      -1
                      /* CACHED */
                    ))
                  ])
                ]),
                withDirectives(createElementVNode(
                  "textarea",
                  {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => cookieDraft.value = $event),
                    class: "cookie",
                    rows: "4",
                    placeholder: "SESSDATA=xxx; bili_jct=xxx; DedeUserID=xxx;",
                    spellcheck: "false"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vModelText, cookieDraft.value]
                ]),
                _cache[17] || (_cache[17] = createElementVNode(
                  "p",
                  { class: "hint" },
                  "支持直接粘贴整行 `Cookie: ...`；只保存在本机 Keystore，不会上传到任何第三方。",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_21$2, [
                  createElementVNode("button", {
                    class: "btn-ghost",
                    onClick: openBrowser
                  }, [
                    createVNode(Icon, {
                      name: "external",
                      size: 12
                    }),
                    _cache[16] || (_cache[16] = createTextVNode(
                      " 去网页登录",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("button", {
                    class: "btn-primary",
                    disabled: !cookieDraft.value.trim() || saving.value,
                    onClick: save
                  }, toDisplayString(saving.value ? "校验中…" : "校验并保存"), 9, _hoisted_22$2)
                ])
              ])),
              createElementVNode("div", _hoisted_23$1, [
                _cache[22] || (_cache[22] = createElementVNode(
                  "span",
                  { class: "unlock__title" },
                  "登录后解锁",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_24, [
                  createElementVNode("div", null, [
                    createVNode(Icon, {
                      name: "quality",
                      size: 15
                    }),
                    _cache[18] || (_cache[18] = createElementVNode(
                      "span",
                      null,
                      "720P 高清",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("div", null, [
                    createVNode(Icon, {
                      name: "thumbUp",
                      size: 15
                    }),
                    _cache[19] || (_cache[19] = createElementVNode(
                      "span",
                      null,
                      "点赞投币",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("div", null, [
                    createVNode(Icon, {
                      name: "star",
                      size: 15
                    }),
                    _cache[20] || (_cache[20] = createElementVNode(
                      "span",
                      null,
                      "收藏关注",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("div", null, [
                    createVNode(Icon, {
                      name: "comment",
                      size: 15
                    }),
                    _cache[21] || (_cache[21] = createElementVNode(
                      "span",
                      null,
                      "评论弹幕",
                      -1
                      /* CACHED */
                    ))
                  ])
                ])
              ])
            ],
            64
            /* STABLE_FRAGMENT */
          )) : (openBlock(), createElementBlock("section", _hoisted_25, [
            createElementVNode("div", _hoisted_26, [
              createElementVNode("span", _hoisted_27, [
                createVNode(Icon, {
                  name: "check",
                  size: 26
                })
              ]),
              _cache[23] || (_cache[23] = createElementVNode(
                "strong",
                null,
                "已登录，可以继续看视频了",
                -1
                /* CACHED */
              )),
              _cache[24] || (_cache[24] = createElementVNode(
                "p",
                null,
                "点赞、投币、收藏、评论、发弹幕和 720P 已全部解锁。",
                -1
                /* CACHED */
              )),
              createElementVNode("button", {
                class: "btn-primary",
                onClick: _cache[4] || (_cache[4] = //@ts-ignore
                (...args) => unref(backPage) && unref(backPage)(...args))
              }, "返回继续观看")
            ])
          ]))
        ])
      ]);
    };
  }
});
const LoginPage = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-c5170169"]]);
const _hoisted_1$4 = { class: "page" };
const _hoisted_2$4 = { class: "page__scroll" };
const _hoisted_3$4 = {
  key: 0,
  class: "empty-card"
};
const _hoisted_4$4 = { class: "target" };
const _hoisted_5$3 = { class: "target__cover" };
const _hoisted_6$3 = ["src"];
const _hoisted_7$3 = { class: "target__text" };
const _hoisted_8$3 = { class: "clamp-2" };
const _hoisted_9$3 = { class: "card" };
const _hoisted_10$2 = { class: "note__row" };
const _hoisted_11$1 = { class: "num" };
const _hoisted_12$1 = { class: "note__tags" };
const _hoisted_13$1 = ["onClick"];
const _hoisted_14$1 = ["disabled"];
const _hoisted_15$1 = { class: "card" };
const _hoisted_16$1 = { class: "card__head" };
const _hoisted_17$1 = { class: "dim num" };
const _hoisted_18$1 = {
  key: 0,
  class: "empty"
};
const _hoisted_19$1 = {
  key: 1,
  class: "note-list"
};
const _hoisted_20$1 = { class: "note-list__head" };
const _hoisted_21$1 = { class: "num" };
const _hoisted_22$1 = { class: "ellipsis" };
const _hoisted_23 = { class: "note-list__time" };
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "NotePage",
  props: {
    route: {}
  },
  setup(__props) {
    const props = __props;
    const text = ref("");
    const saving = ref(false);
    const areaRef = ref(null);
    const tags = ["有启发", "回头看", "选题", "转场"];
    const target = computed(() => {
      var _a;
      return ((_a = props.route) == null ? void 0 : _a.item) || currentItem.value || null;
    });
    const position = computed(() => {
      var _a, _b, _c;
      return (_c = (_b = (_a = props.route) == null ? void 0 : _a.position) != null ? _b : flow.player.currentTime) != null ? _c : 0;
    });
    const subtitle = computed(() => target.value ? "".concat(target.value.title.slice(0, 26), " · ").concat(fmtTime(position.value)) : "");
    function append(tag) {
      text.value = "".concat(text.value).concat(text.value ? " " : "", "#").concat(tag);
    }
    async function save() {
      if (!text.value.trim() || saving.value) return;
      saving.value = true;
      const ok = await submitNote(text.value.trim(), target.value, position.value);
      saving.value = false;
      if (ok) {
        text.value = "";
        await loadUserData();
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$4, [
        createVNode(PageHeader, {
          title: "记一条笔记",
          subtitle: subtitle.value,
          onBack: unref(backPage)
        }, null, 8, ["subtitle", "onBack"]),
        createElementVNode("div", _hoisted_2$4, [
          !target.value ? (openBlock(), createElementBlock("section", _hoisted_3$4, [
            createVNode(Icon, {
              name: "todo",
              size: 22
            }),
            _cache[1] || (_cache[1] = createElementVNode(
              "strong",
              null,
              "还没有选择视频",
              -1
              /* CACHED */
            )),
            _cache[2] || (_cache[2] = createElementVNode(
              "p",
              null,
              "在视频详情页或播放页点「记笔记」即可。",
              -1
              /* CACHED */
            ))
          ])) : (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createElementVNode("section", _hoisted_4$4, [
                createElementVNode("div", _hoisted_5$3, [
                  target.value.cover ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    src: target.value.cover,
                    alt: ""
                  }, null, 8, _hoisted_6$3)) : createCommentVNode("v-if", true)
                ]),
                createElementVNode("div", _hoisted_7$3, [
                  createElementVNode(
                    "strong",
                    _hoisted_8$3,
                    toDisplayString(target.value.title),
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(target.value.author) + " · 记录在 " + toDisplayString(unref(fmtTime)(position.value)),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              createElementVNode("section", _hoisted_9$3, [
                withDirectives(createElementVNode(
                  "textarea",
                  {
                    ref_key: "areaRef",
                    ref: areaRef,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => text.value = $event),
                    class: "note__input",
                    rows: "5",
                    maxlength: "500",
                    placeholder: "这一刻你想到什么？会连同视频与时间戳一起保存。"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vModelText, text.value]
                ]),
                createElementVNode("div", _hoisted_10$2, [
                  createElementVNode(
                    "span",
                    _hoisted_11$1,
                    toDisplayString(text.value.length) + "/500",
                    1
                    /* TEXT */
                  ),
                  createElementVNode("div", _hoisted_12$1, [
                    (openBlock(), createElementBlock(
                      Fragment,
                      null,
                      renderList(tags, (t) => {
                        return createElementVNode("button", {
                          key: t,
                          class: "pill",
                          onClick: ($event) => append(t)
                        }, "#" + toDisplayString(t), 9, _hoisted_13$1);
                      }),
                      64
                      /* STABLE_FRAGMENT */
                    ))
                  ])
                ]),
                createElementVNode("button", {
                  class: "btn-primary note__save",
                  disabled: !text.value.trim() || saving.value,
                  onClick: save
                }, toDisplayString(saving.value ? "保存中…" : "保存笔记"), 9, _hoisted_14$1)
              ])
            ],
            64
            /* STABLE_FRAGMENT */
          )),
          createElementVNode("section", _hoisted_15$1, [
            createElementVNode("div", _hoisted_16$1, [
              createElementVNode("strong", null, [
                createVNode(Icon, {
                  name: "todo",
                  size: 14
                }),
                _cache[3] || (_cache[3] = createTextVNode(
                  " 我的笔记",
                  -1
                  /* CACHED */
                ))
              ]),
              createElementVNode(
                "span",
                _hoisted_17$1,
                toDisplayString(unref(flow).notes.length),
                1
                /* TEXT */
              )
            ]),
            !unref(flow).notes.length ? (openBlock(), createElementBlock("div", _hoisted_18$1, [
              createVNode(Icon, {
                name: "todo",
                size: 20
              }),
              _cache[4] || (_cache[4] = createElementVNode(
                "span",
                null,
                "还没有笔记",
                -1
                /* CACHED */
              ))
            ])) : (openBlock(), createElementBlock("ul", _hoisted_19$1, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(flow).notes.slice(0, 30), (note) => {
                  return openBlock(), createElementBlock("li", {
                    key: note.id
                  }, [
                    createElementVNode("div", _hoisted_20$1, [
                      createElementVNode(
                        "span",
                        _hoisted_21$1,
                        toDisplayString(unref(fmtTime)(note.position)),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "strong",
                        _hoisted_22$1,
                        toDisplayString(note.title),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_23,
                        toDisplayString(unref(timeAgo)(note.at)),
                        1
                        /* TEXT */
                      )
                    ]),
                    createElementVNode(
                      "p",
                      null,
                      toDisplayString(note.text),
                      1
                      /* TEXT */
                    )
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ]))
          ])
        ])
      ]);
    };
  }
});
const NotePage = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-fad1db47"]]);
const _hoisted_1$3 = { class: "page" };
const _hoisted_2$3 = { class: "page__scroll" };
const _hoisted_3$3 = {
  key: 0,
  class: "empty"
};
const _hoisted_4$3 = { class: "empty__icon" };
const _hoisted_5$2 = { class: "entry__head" };
const _hoisted_6$2 = { class: "method" };
const _hoisted_7$2 = { class: "ms num" };
const _hoisted_8$2 = { class: "size num" };
const _hoisted_9$2 = { class: "url" };
const _hoisted_10$1 = {
  key: 0,
  class: "err"
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "DiagPage",
  setup(__props) {
    function refresh() {
      void loadDiag();
    }
    async function clearAll() {
      await rpc("diag.clear").catch(() => void 0);
      await loadDiag();
      pushToast("诊断记录已清空", "ok");
    }
    function statusClass(status) {
      if (!status) return "is-err";
      if (status < 300) return "is-ok";
      if (status < 400) return "is-warn";
      return "is-err";
    }
    function shortUrl(url) {
      const m = /^https?:\/\/([^/]+)(\/[^?]*)?/.exec(url);
      if (!m) return url.slice(0, 70);
      return "".concat(m[1]).concat(m[2] || "").concat(url.includes("?") ? "?…" : "");
    }
    function formatBytes(bytes) {
      if (!bytes) return "0";
      if (bytes > 1048576) return "".concat((bytes / 1048576).toFixed(1), "M");
      if (bytes > 1024) return "".concat(Math.round(bytes / 1024), "K");
      return "".concat(bytes, "B");
    }
    onMounted(() => void loadDiag());
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createVNode(PageHeader, {
          title: "网络诊断",
          subtitle: "".concat(unref(flow).diag.entries.length, " 条请求记录"),
          onBack: unref(backPage)
        }, {
          default: withCtx(() => [
            createElementVNode("button", {
              class: "ph-pill",
              onClick: refresh
            }, [
              createVNode(Icon, {
                name: "refresh",
                size: 12
              }),
              _cache[0] || (_cache[0] = createTextVNode(
                " 刷新",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("button", {
              class: "ph-pill",
              onClick: clearAll
            }, [
              createVNode(Icon, {
                name: "trash",
                size: 12
              }),
              _cache[1] || (_cache[1] = createTextVNode(
                " 清空",
                -1
                /* CACHED */
              ))
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["subtitle", "onBack"]),
        createElementVNode("div", _hoisted_2$3, [
          !unref(flow).diag.entries.length ? (openBlock(), createElementBlock("div", _hoisted_3$3, [
            createElementVNode("span", _hoisted_4$3, [
              createVNode(Icon, {
                name: "wifiOff",
                size: 22
              })
            ]),
            _cache[2] || (_cache[2] = createElementVNode(
              "strong",
              null,
              "还没有请求记录",
              -1
              /* CACHED */
            )),
            _cache[3] || (_cache[3] = createElementVNode(
              "p",
              null,
              "去首页刷一个视频再回来看。",
              -1
              /* CACHED */
            ))
          ])) : createCommentVNode("v-if", true),
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(unref(flow).diag.entries, (entry, index) => {
              return openBlock(), createElementBlock("div", {
                key: index,
                class: "entry"
              }, [
                createElementVNode("div", _hoisted_5$2, [
                  createElementVNode(
                    "span",
                    {
                      class: normalizeClass(["status", statusClass(Number(entry.status || 0))])
                    },
                    toDisplayString(entry.status || "ERR"),
                    3
                    /* TEXT, CLASS */
                  ),
                  createElementVNode(
                    "span",
                    _hoisted_6$2,
                    toDisplayString(entry.method),
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "span",
                    _hoisted_7$2,
                    toDisplayString(entry.ms) + "ms",
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "span",
                    _hoisted_8$2,
                    toDisplayString(formatBytes(Number(entry.bytes || 0))),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode(
                  "p",
                  _hoisted_9$2,
                  toDisplayString(shortUrl(String(entry.url || ""))),
                  1
                  /* TEXT */
                ),
                entry.error ? (openBlock(), createElementBlock(
                  "p",
                  _hoisted_10$1,
                  toDisplayString(entry.error),
                  1
                  /* TEXT */
                )) : createCommentVNode("v-if", true)
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          )),
          _cache[4] || (_cache[4] = createStaticVNode('<div class="tips" data-v-29031313><p class="tips__title" data-v-29031313>常见状态码</p><div data-v-29031313><span class="status is-ok" data-v-29031313>200</span> 正常</div><div data-v-29031313><span class="status is-warn" data-v-29031313>302</span> 重定向（插件会手动跟随）</div><div data-v-29031313><span class="status is-warn" data-v-29031313>412</span> 被风控，需要登录或换网络</div><div data-v-29031313><span class="status is-err" data-v-29031313>403</span> 直链过期，回到视频页重新取流</div></div>', 1))
        ])
      ]);
    };
  }
});
const DiagPage = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-29031313"]]);
const _hoisted_1$2 = { class: "page" };
const _hoisted_2$2 = { class: "page__scroll" };
const _hoisted_3$2 = {
  key: 0,
  class: "empty-card"
};
const _hoisted_4$2 = { class: "target" };
const _hoisted_5$1 = { class: "target__cover" };
const _hoisted_6$1 = ["src"];
const _hoisted_7$1 = {
  key: 1,
  class: "target__dur num"
};
const _hoisted_8$1 = { class: "target__text" };
const _hoisted_9$1 = { class: "clamp-2" };
const _hoisted_10 = { class: "card" };
const _hoisted_11 = { class: "card__label" };
const _hoisted_12 = { class: "seg" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "card" };
const _hoisted_15 = { class: "card__label" };
const _hoisted_16 = { class: "seg" };
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "grid" };
const _hoisted_19 = { class: "card meta" };
const _hoisted_20 = { class: "num" };
const _hoisted_21 = { key: 0 };
const _hoisted_22 = { key: 1 };
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "MorePage",
  props: {
    route: {}
  },
  setup(__props) {
    const props = __props;
    const item = computed(() => {
      var _a;
      return ((_a = props.route) == null ? void 0 : _a.item) || currentItem.value || null;
    });
    const play = computed(() => flow.player.play);
    const qualities = [
      { label: "自动", value: "auto" },
      { label: "省流", value: "low" },
      { label: "标准", value: "std" },
      { label: "高清", value: "high" }
    ];
    const rates = [0.75, 1, 1.25, 1.5, 2];
    function setRate(rate) {
      patchSettings({ playbackRate: rate }, true);
      pushToast("默认倍速 ".concat(rate, "×"), "ok");
    }
    async function overlay() {
      await toggleOverlay();
    }
    async function save() {
      if (!item.value) return;
      await saveCurrentVideo(item.value);
    }
    async function copy() {
      if (!item.value) return;
      try {
        await actShare(item.value);
        pushToast("链接已复制", "ok");
      } catch (error) {
        pushError(error);
      }
    }
    async function openBrowser() {
      if (!item.value) return;
      await window.aicode.ui.openUrl(item.value.pageUrl).catch(() => pushToast("打开失败", "error"));
    }
    function note() {
      if (!item.value) return;
      openPage("note", { item: item.value, position: flow.player.currentTime || 0 });
    }
    function diag() {
      openPage("diag");
    }
    function toggle(key) {
      patchSettings({ [key]: !settings[key] }, true);
      pushToast("".concat(key === "loop" ? "单集循环" : "自动连播", "已").concat(settings[key] ? "开启" : "关闭"), "ok");
    }
    function immersive() {
      if (!item.value) return;
      openPlayer([item.value], 0, flow.player.from || "home", flow.player.currentTime || 0);
    }
    function shareAuthor() {
      if (!item.value) return;
      const author = item.value.author;
      if (!author) return;
      setView("search");
      flow.search.keyword = author;
      void doSearch(author);
    }
    onMounted(() => {
      void refreshOverlayStatus();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createVNode(PageHeader, {
          title: "播放设置与更多",
          subtitle: item.value ? item.value.title.slice(0, 30) : "",
          onBack: unref(backPage)
        }, null, 8, ["subtitle", "onBack"]),
        createElementVNode("div", _hoisted_2$2, [
          !item.value ? (openBlock(), createElementBlock("section", _hoisted_3$2, [
            createVNode(Icon, {
              name: "film",
              size: 22
            }),
            _cache[2] || (_cache[2] = createElementVNode(
              "strong",
              null,
              "当前没有视频",
              -1
              /* CACHED */
            ))
          ])) : (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createElementVNode("section", _hoisted_4$2, [
                createElementVNode("div", _hoisted_5$1, [
                  item.value.cover ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    src: item.value.cover,
                    alt: ""
                  }, null, 8, _hoisted_6$1)) : createCommentVNode("v-if", true),
                  item.value.duration ? (openBlock(), createElementBlock(
                    "span",
                    _hoisted_7$1,
                    toDisplayString(unref(fmtTime)(item.value.duration)),
                    1
                    /* TEXT */
                  )) : createCommentVNode("v-if", true)
                ]),
                createElementVNode("div", _hoisted_8$1, [
                  createElementVNode(
                    "strong",
                    _hoisted_9$1,
                    toDisplayString(item.value.title),
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(item.value.author) + " · " + toDisplayString(unref(fmtCount)(item.value.stats.view)) + " 播放",
                    1
                    /* TEXT */
                  )
                ])
              ]),
              createElementVNode("section", _hoisted_10, [
                createElementVNode("div", _hoisted_11, [
                  createVNode(Icon, {
                    name: "quality",
                    size: 14
                  }),
                  _cache[3] || (_cache[3] = createElementVNode(
                    "span",
                    null,
                    "画质",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("div", _hoisted_12, [
                  (openBlock(), createElementBlock(
                    Fragment,
                    null,
                    renderList(qualities, (q) => {
                      return createElementVNode("button", {
                        key: q.value,
                        class: normalizeClass({ "is-on": unref(settings).quality === q.value }),
                        onClick: ($event) => unref(setQuality)(q.value)
                      }, toDisplayString(q.label), 11, _hoisted_13);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ]),
                _cache[4] || (_cache[4] = createElementVNode(
                  "p",
                  { class: "hint" },
                  "游客最高 480P，登录后 720P；直链约 25 分钟过期。",
                  -1
                  /* CACHED */
                ))
              ]),
              createElementVNode("section", _hoisted_14, [
                createElementVNode("div", _hoisted_15, [
                  createVNode(Icon, {
                    name: "speed",
                    size: 14
                  }),
                  _cache[5] || (_cache[5] = createElementVNode(
                    "span",
                    null,
                    "倍速（沉浸播放页）",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("div", _hoisted_16, [
                  (openBlock(), createElementBlock(
                    Fragment,
                    null,
                    renderList(rates, (r) => {
                      return createElementVNode("button", {
                        key: r,
                        class: normalizeClass({ "is-on": unref(settings).playbackRate === r }),
                        onClick: ($event) => setRate(r)
                      }, toDisplayString(r) + "×", 11, _hoisted_17);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ])
              ]),
              createElementVNode("section", _hoisted_18, [
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass(["cell", { "is-on": unref(flow).overlayOpen }]),
                    onClick: overlay
                  },
                  [
                    createVNode(Icon, {
                      name: unref(flow).overlayOpen ? "minimize" : "pip",
                      size: 18
                    }, null, 8, ["name"]),
                    createElementVNode(
                      "span",
                      null,
                      toDisplayString(unref(flow).overlayOpen ? "关闭悬浮窗" : "悬浮窗播放"),
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                ),
                createElementVNode("button", {
                  class: "cell",
                  onClick: save
                }, [
                  createVNode(Icon, {
                    name: "download",
                    size: 18
                  }),
                  _cache[6] || (_cache[6] = createElementVNode(
                    "span",
                    null,
                    "保存到工作区",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("button", {
                  class: "cell",
                  onClick: copy
                }, [
                  createVNode(Icon, {
                    name: "link",
                    size: 18
                  }),
                  _cache[7] || (_cache[7] = createElementVNode(
                    "span",
                    null,
                    "复制链接",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("button", {
                  class: "cell",
                  onClick: openBrowser
                }, [
                  createVNode(Icon, {
                    name: "external",
                    size: 18
                  }),
                  _cache[8] || (_cache[8] = createElementVNode(
                    "span",
                    null,
                    "浏览器打开",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("button", {
                  class: "cell",
                  onClick: note
                }, [
                  createVNode(Icon, {
                    name: "todo",
                    size: 18
                  }),
                  _cache[9] || (_cache[9] = createElementVNode(
                    "span",
                    null,
                    "记一条笔记",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("button", {
                  class: "cell",
                  onClick: diag
                }, [
                  createVNode(Icon, {
                    name: "terminal",
                    size: 18
                  }),
                  _cache[10] || (_cache[10] = createElementVNode(
                    "span",
                    null,
                    "网络诊断",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass(["cell", { "is-on": unref(settings).loop }]),
                    onClick: _cache[0] || (_cache[0] = ($event) => toggle("loop"))
                  },
                  [
                    createVNode(Icon, {
                      name: "replay",
                      size: 18
                    }),
                    _cache[11] || (_cache[11] = createElementVNode(
                      "span",
                      null,
                      "单集循环",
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
                    class: normalizeClass(["cell", { "is-on": unref(settings).autoNext }]),
                    onClick: _cache[1] || (_cache[1] = ($event) => toggle("autoNext"))
                  },
                  [
                    createVNode(Icon, {
                      name: "chevronRight",
                      size: 18
                    }),
                    _cache[12] || (_cache[12] = createElementVNode(
                      "span",
                      null,
                      "自动连播",
                      -1
                      /* CACHED */
                    ))
                  ],
                  2
                  /* CLASS */
                ),
                createElementVNode("button", {
                  class: "cell",
                  onClick: immersive
                }, [
                  createVNode(Icon, {
                    name: "tv",
                    size: 18
                  }),
                  _cache[13] || (_cache[13] = createElementVNode(
                    "span",
                    null,
                    "沉浸播放",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("button", {
                  class: "cell",
                  onClick: shareAuthor
                }, [
                  createVNode(Icon, {
                    name: "user",
                    size: 18
                  }),
                  _cache[14] || (_cache[14] = createElementVNode(
                    "span",
                    null,
                    "看 UP 主",
                    -1
                    /* CACHED */
                  ))
                ])
              ]),
              createElementVNode("section", _hoisted_19, [
                createElementVNode("div", null, [
                  _cache[15] || (_cache[15] = createElementVNode(
                    "span",
                    null,
                    "视频号",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    _hoisted_20,
                    toDisplayString(item.value.id),
                    1
                    /* TEXT */
                  )
                ]),
                item.value.tname ? (openBlock(), createElementBlock("div", _hoisted_21, [
                  _cache[16] || (_cache[16] = createElementVNode(
                    "span",
                    null,
                    "分区",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(item.value.tname),
                    1
                    /* TEXT */
                  )
                ])) : createCommentVNode("v-if", true),
                play.value ? (openBlock(), createElementBlock("div", _hoisted_22, [
                  _cache[17] || (_cache[17] = createElementVNode(
                    "span",
                    null,
                    "当前画质",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(play.value.label) + " · " + toDisplayString(play.value.guest ? "游客" : "已登录"),
                    1
                    /* TEXT */
                  )
                ])) : createCommentVNode("v-if", true),
                createElementVNode("div", null, [
                  _cache[18] || (_cache[18] = createElementVNode(
                    "span",
                    null,
                    "悬浮窗",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(unref(flow).overlayOpen ? "已开启" : "未开启"),
                    1
                    /* TEXT */
                  )
                ])
              ])
            ],
            64
            /* STABLE_FRAGMENT */
          ))
        ])
      ]);
    };
  }
});
const MorePage = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-d5a349a0"]]);
const _hoisted_1$1 = { class: "toasts" };
const _hoisted_2$1 = { class: "toast__icon" };
const _hoisted_3$1 = { class: "toast__body" };
const _hoisted_4$1 = { key: 0 };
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
                renderList(unref(toasts), (toast) => {
                  return openBlock(), createElementBlock(
                    "div",
                    {
                      key: toast.id,
                      class: normalizeClass(["toast glass", "toast--".concat(toast.kind)])
                    },
                    [
                      createElementVNode("span", _hoisted_2$1, [
                        createVNode(Icon, {
                          name: iconOf(toast.kind),
                          size: 13
                        }, null, 8, ["name"])
                      ]),
                      createElementVNode("div", _hoisted_3$1, [
                        createElementVNode(
                          "strong",
                          null,
                          toDisplayString(toast.text),
                          1
                          /* TEXT */
                        ),
                        toast.hint ? (openBlock(), createElementBlock(
                          "span",
                          _hoisted_4$1,
                          toDisplayString(toast.hint),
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
const _hoisted_1 = { class: "app" };
const _hoisted_2 = { class: "tabs" };
const _hoisted_3 = { class: "tab" };
const _hoisted_4 = { class: "tab" };
const _hoisted_5 = { class: "tab" };
const _hoisted_6 = { class: "tab" };
const _hoisted_7 = { class: "tab" };
const _hoisted_8 = {
  key: 0,
  class: "booterr"
};
const _hoisted_9 = { class: "booterr__text" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    let stopPoll = null;
    let stopStream = null;
    let stopEvents = null;
    let removeBack = null;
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
    function bootTheme(host) {
      const theme = host || document.documentElement.dataset.hostTheme || "dark";
      applyTheme(theme);
    }
    async function boot() {
      if (booting) return;
      booting = true;
      ui.booting = true;
      ui.bootError = "";
      bootTheme();
      try {
        const context = await withTimeout(window.aicode.context(), 2500);
        if (context && "theme" in context) bootTheme(context.theme || "dark");
      } catch (e) {
      }
      const data = await withTimeout(
        rpc("state.load"),
        7e3
      );
      if (!data) {
        ui.booting = false;
        ui.bootError = "插件运行时没有响应";
        booting = false;
        return;
      }
      try {
        if (data.state && data.state.settings) Object.assign(settings, data.state.settings);
        const status = data.statuses && data.statuses.bilibili;
        flow.status = status || null;
        flow.guest = !status || !status.loggedIn;
        flow.channel = settings.lastChannel || "popular";
        bootTheme();
        await loadUserData();
        ui.booting = false;
        await loadFeed(true);
        void refreshOverlayStatus();
      } catch (error) {
        ui.bootError = error instanceof Error ? error.message : "初始化失败";
      } finally {
        ui.booting = false;
        booting = false;
      }
    }
    async function retryBoot() {
      ui.bootError = "";
      await boot();
    }
    onMounted(async () => {
      await boot();
      stopStream = startStreaming();
      stopPoll = startPolling();
      stopEvents = bindAiEvents();
      setPollInterval(settings.aiPollMs);
      void refreshAi(true);
      void refreshAuth();
      if (new URLSearchParams(location.search).has("debug")) {
        window.__sf = {
          ui,
          flow,
          settings,
          setView,
          openDetail,
          openPage,
          openPlayer,
          backPage,
          loadFeed
        };
      }
      try {
        removeBack = await window.aicode.ui.onBack(() => {
          if (ui.pages.length) {
            backPage();
            return true;
          }
          if (ui.view !== "home") {
            setView("home");
            return true;
          }
          return false;
        });
      } catch (e) {
      }
      try {
        window.aicode.events.on((event) => {
          if (event.name === "ui.lifecycle") {
            const payload = event.payload;
            if (payload && payload.visible === false) {
              document.querySelectorAll("video").forEach((video) => video.pause());
              flow.player.playing = false;
            } else if (payload && payload.visible === true) {
              void refreshOverlayStatus();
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
    });
    watch(
      () => settings.aiPollMs,
      (value) => setPollInterval(value)
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createCommentVNode(" 底部导航 5 个 tab：打开子页面时保留挂载与滚动位置 "),
        withDirectives(createElementVNode(
          "div",
          _hoisted_2,
          [
            withDirectives(createElementVNode(
              "div",
              _hoisted_3,
              [
                createVNode(HomeTab)
              ],
              512
              /* NEED_PATCH */
            ), [
              [vShow, unref(ui).view === "home"]
            ]),
            withDirectives(createElementVNode(
              "div",
              _hoisted_4,
              [
                createVNode(HotTab)
              ],
              512
              /* NEED_PATCH */
            ), [
              [vShow, unref(ui).view === "hot"]
            ]),
            withDirectives(createElementVNode(
              "div",
              _hoisted_5,
              [
                createVNode(SearchTab)
              ],
              512
              /* NEED_PATCH */
            ), [
              [vShow, unref(ui).view === "search"]
            ]),
            withDirectives(createElementVNode(
              "div",
              _hoisted_6,
              [
                createVNode(MeTab)
              ],
              512
              /* NEED_PATCH */
            ), [
              [vShow, unref(ui).view === "me"]
            ]),
            withDirectives(createElementVNode(
              "div",
              _hoisted_7,
              [
                createVNode(SettingsTab)
              ],
              512
              /* NEED_PATCH */
            ), [
              [vShow, unref(ui).view === "settings"]
            ]),
            createVNode(AppNav)
          ],
          512
          /* NEED_PATCH */
        ), [
          [vShow, unref(ui).pages.length === 0]
        ]),
        createCommentVNode(" 全屏页面栈：详情 / 播放 / 评论 / 回复 / 登录 / 笔记 / 诊断 / 更多，全部是页面而不是弹窗 "),
        (openBlock(true), createElementBlock(
          Fragment,
          null,
          renderList(unref(ui).pages, (route, index) => {
            return withDirectives((openBlock(), createElementBlock("div", {
              key: route.key,
              class: "page-layer"
            }, [
              route.name === "detail" ? (openBlock(), createBlock(DetailView, {
                key: 0,
                route,
                active: index === unref(ui).pages.length - 1
              }, null, 8, ["route", "active"])) : route.name === "player" ? (openBlock(), createBlock(PlayerView, {
                key: 1,
                active: index === unref(ui).pages.length - 1
              }, null, 8, ["active"])) : route.name === "comments" ? (openBlock(), createBlock(CommentsPage, {
                key: 2,
                route
              }, null, 8, ["route"])) : route.name === "replies" ? (openBlock(), createBlock(RepliesPage, {
                key: 3,
                route
              }, null, 8, ["route"])) : route.name === "login" ? (openBlock(), createBlock(LoginPage, {
                key: 4,
                route
              }, null, 8, ["route"])) : route.name === "note" ? (openBlock(), createBlock(NotePage, {
                key: 5,
                route
              }, null, 8, ["route"])) : route.name === "diag" ? (openBlock(), createBlock(DiagPage, { key: 6 })) : route.name === "more" ? (openBlock(), createBlock(MorePage, {
                key: 7,
                route
              }, null, 8, ["route"])) : createCommentVNode("v-if", true)
            ])), [
              [vShow, index === unref(ui).pages.length - 1]
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        createVNode(Transition, { name: "fade" }, {
          default: withCtx(() => [
            unref(ui).bootError ? (openBlock(), createElementBlock("div", _hoisted_8, [
              createVNode(Icon, {
                name: "alert",
                size: 14
              }),
              createElementVNode("div", _hoisted_9, [
                createElementVNode(
                  "strong",
                  null,
                  toDisplayString(unref(ui).bootError),
                  1
                  /* TEXT */
                ),
                _cache[0] || (_cache[0] = createElementVNode(
                  "span",
                  null,
                  "插件运行时没响应，部分功能不可用。",
                  -1
                  /* CACHED */
                ))
              ]),
              createElementVNode("button", {
                class: "booterr__retry",
                onClick: retryBoot
              }, "重试")
            ])) : createCommentVNode("v-if", true)
          ]),
          _: 1
          /* STABLE */
        }),
        createVNode(ToastHost)
      ]);
    };
  }
});
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c47f026a"]]);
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
