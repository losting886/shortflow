import { d as defineComponent, a as ref, l as computed, b as openBlock, x as createBlock, y as Teleport, e as createElementVNode, c as createElementBlock, F as Fragment, i as renderList, j as normalizeClass, h as createVNode, T as Transition, v as withCtx, n as normalizeStyle, t as toDisplayString, q as createCommentVNode, g as createTextVNode, u as unref } from "./_aicode-vue-global-Dh-2zMaD.js";
import { I as Icon, _ as _export_sfc } from "./defaults-AJb0l3Y9.js";
import { e as flow, p as patchSettings, s as settings, u as ui, P as switchPlatform, Q as loadFeed } from "./index-Ca31X1Vv.js";
const _hoisted_1 = { class: "onb" };
const _hoisted_2 = { class: "onb__dots" };
const _hoisted_3 = {
  key: "1",
  class: "onb__body"
};
const _hoisted_4 = { class: "plat-list" };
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
const _sfc_main = /* @__PURE__ */ defineComponent({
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
        createElementVNode("div", _hoisted_1, [
          _cache[17] || (_cache[17] = createElementVNode(
            "div",
            { class: "onb__bg" },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode("div", _hoisted_2, [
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
              step.value === 1 ? (openBlock(), createElementBlock("div", _hoisted_3, [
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
                createElementVNode("div", _hoisted_4, [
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
const OnboardSheet = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c7f3b5bd"]]);
export {
  OnboardSheet as default
};
