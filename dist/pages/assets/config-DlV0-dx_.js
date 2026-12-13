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
import { d as defineComponent, r as reactive, a as ref, o as onMounted, b as openBlock, c as createElementBlock, e as createElementVNode, f as createStaticVNode, g as createTextVNode, t as toDisplayString, h as createVNode, F as Fragment, i as renderList, u as unref, n as normalizeStyle, j as normalizeClass, k as createApp } from "./_aicode-vue-global-CU8ROXQu.js";
import { D as DEFAULT_SETTINGS, I as Icon, _ as _export_sfc } from "./defaults-CZ_1IBGt.js";
/* empty css              */
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "body" };
const _hoisted_3 = { class: "card" };
const _hoisted_4 = { class: "card__title" };
const _hoisted_5 = { class: "plat__text" };
const _hoisted_6 = { class: "card__note" };
const _hoisted_7 = { class: "card" };
const _hoisted_8 = { class: "card__title" };
const _hoisted_9 = { class: "row__text" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = { class: "row row--stack" };
const _hoisted_12 = { class: "segmented" };
const _hoisted_13 = { class: "row row--stack" };
const _hoisted_14 = { class: "segmented" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = { class: "card" };
const _hoisted_17 = { class: "card__title" };
const _hoisted_18 = { class: "row" };
const _hoisted_19 = { class: "row" };
const _hoisted_20 = { class: "row" };
const _hoisted_21 = { class: "row row--stack" };
const _hoisted_22 = { class: "segmented" };
const _hoisted_23 = ["onClick"];
const _hoisted_24 = { class: "card" };
const _hoisted_25 = { class: "card__title" };
const _hoisted_26 = { class: "stat" };
const _hoisted_27 = { class: "stat__item" };
const _hoisted_28 = { class: "num" };
const _hoisted_29 = { class: "stat__item" };
const _hoisted_30 = { class: "num" };
const _hoisted_31 = { class: "stat__item" };
const _hoisted_32 = { class: "num" };
const _hoisted_33 = { class: "stat__item" };
const _hoisted_34 = { class: "num" };
const version = "1.0.1";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "config",
  setup(__props) {
    const settings = reactive(__spreadValues({}, DEFAULT_SETTINGS));
    const statuses = ref({});
    const counts = reactive({ watched: 0, likes: 0, favs: 0, minutes: 0 });
    const platformRows = [
      { id: "bilibili", name: "哔哩哔哩", color: "#FB7299", hint: "支持扫码登录" },
      { id: "douyin", name: "抖音", color: "#25F4EE", hint: "粘贴 Cookie 或直接用链接" },
      { id: "kuaishou", name: "快手", color: "#FF6A2B", hint: "粘贴 Cookie 或直接用链接" }
    ].map((row) => __spreadProps(__spreadValues({}, row), { get status() {
      return statuses.value[row.id];
    } }));
    const quickRows = [
      { key: "autoplay", label: "自动播放", desc: "进入后静音起播" },
      { key: "muted", label: "默认静音", desc: "避免打扰别人" },
      { key: "loop", label: "单个循环", desc: "一个视频反复看" },
      { key: "preloadNext", label: "预加载下一个", desc: "滑动更跟手，更费流量" },
      { key: "gestureSwipe", label: "上下滑动切换", desc: "短视频核心手势" },
      { key: "reduceMotion", label: "减少动效", desc: "降低动画幅度" }
    ];
    const quality = [
      { label: "自动", value: "auto" },
      { label: "省流", value: "low" },
      { label: "标准", value: "std" },
      { label: "高清", value: "high" }
    ];
    const speeds = [
      { label: "慢", value: "slow" },
      { label: "正常", value: "normal" },
      { label: "快", value: "fast" },
      { label: "直出", value: "instant" }
    ];
    function applyTheme(host) {
      const mode = settings.theme === "auto" ? host : settings.theme;
      document.documentElement.dataset.mode = mode === "light" ? "light" : "dark";
      document.documentElement.dataset.accent = settings.accent;
      document.documentElement.dataset.motion = settings.reduceMotion ? "off" : "on";
    }
    async function set(key, value) {
      settings[key] = value;
      applyTheme(window.__host || "dark");
      await window.aicode.invoke("state.patch", { settings: __spreadValues({}, settings) }).catch(() => void 0);
    }
    function toggle(key) {
      void set(key, !settings[key]);
    }
    async function clearHistory() {
      await window.aicode.invoke("state.history.clear").catch(() => void 0);
      counts.watched = 0;
      counts.likes = 0;
      counts.favs = 0;
      counts.minutes = 0;
      await window.aicode.toast("观看记录已清空").catch(() => void 0);
    }
    async function copyConfig() {
      await window.aicode.clipboard.write(JSON.stringify(settings, null, 2)).catch(() => void 0);
      await window.aicode.toast("配置已复制").catch(() => void 0);
    }
    onMounted(async () => {
      try {
        const context = await window.aicode.context();
        window.__host = context.theme || "dark";
      } catch (e) {
      }
      try {
        const data = await window.aicode.invoke("state.load");
        Object.assign(settings, data.state.settings);
        statuses.value = data.statuses || {};
        const stats = data.state.stats;
        const bi = stats.bilibili || {};
        const dy = stats.douyin || {};
        const ks = stats.kuaishou || {};
        counts.watched = (bi.watched || 0) + (dy.watched || 0) + (ks.watched || 0);
        counts.likes = (bi.likes || 0) + (dy.likes || 0) + (ks.likes || 0);
        counts.favs = (bi.favs || 0) + (dy.favs || 0) + (ks.favs || 0);
        counts.minutes = Math.round(
          ((bi.seconds || 0) + (dy.seconds || 0) + (ks.seconds || 0)) / 60
        );
        applyTheme(window.__host || "dark");
      } catch (e) {
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createElementVNode("header", { class: "hero" }, [
          _cache[10] || (_cache[10] = createElementVNode(
            "div",
            { class: "hero__glow" },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode("div", { class: "hero__top" }, [
            _cache[8] || (_cache[8] = createStaticVNode('<svg viewBox="0 0 32 32" class="hero__logo" data-v-ea76da0b><defs data-v-ea76da0b><linearGradient id="cfgLogo" x1="0" y1="0" x2="1" y2="1" data-v-ea76da0b><stop offset="0%" stop-color="var(--sf-flow-1)" data-v-ea76da0b></stop><stop offset="100%" stop-color="var(--sf-flow-2)" data-v-ea76da0b></stop></linearGradient></defs><rect x="1.6" y="1.6" width="28.8" height="28.8" rx="9.4" fill="none" stroke="url(#cfgLogo)" stroke-width="1.3" data-v-ea76da0b></rect><path d="M13 10.6v10.8L23 16z" fill="url(#cfgLogo)" data-v-ea76da0b></path></svg>', 1)),
            createElementVNode("div", { class: "hero__title" }, [
              _cache[7] || (_cache[7] = createElementVNode(
                "strong",
                null,
                "流光 · 短视频",
                -1
                /* CACHED */
              )),
              createElementVNode("span", null, [
                _cache[6] || (_cache[6] = createTextVNode(
                  "ShortFlow ",
                  -1
                  /* CACHED */
                )),
                createElementVNode("em", { class: "num" }, "v" + toDisplayString(version))
              ])
            ]),
            _cache[9] || (_cache[9] = createElementVNode(
              "span",
              { class: "hero__tag" },
              "插件设置",
              -1
              /* CACHED */
            ))
          ]),
          _cache[11] || (_cache[11] = createStaticVNode('<p class="hero__desc" data-v-ea76da0b> 这里的改动会实时同步到流光页面。想刷视频，去侧栏「流光短视频」或聊天页右上角「打开流光」。 </p><div class="preview" data-v-ea76da0b><div class="preview__pill" data-v-ea76da0b><span class="preview__pulse" data-v-ea76da0b><i data-v-ea76da0b></i><i data-v-ea76da0b></i><i data-v-ea76da0b></i></span><span class="preview__text" data-v-ea76da0b><strong data-v-ea76da0b>1 个会话在跑</strong> · 正在写正文</span></div><div class="preview__meta" data-v-ea76da0b>这就是刷视频时顶部的 AI 状态条</div></div>', 2))
        ]),
        createElementVNode("main", _hoisted_2, [
          createElementVNode("section", _hoisted_3, [
            createElementVNode("h2", _hoisted_4, [
              createVNode(Icon, {
                name: "user",
                size: 14
              }),
              _cache[12] || (_cache[12] = createTextVNode(
                " 账号",
                -1
                /* CACHED */
              ))
            ]),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(platformRows), (row) => {
                var _a, _b, _c;
                return openBlock(), createElementBlock("div", {
                  key: row.id,
                  class: "plat"
                }, [
                  createElementVNode(
                    "span",
                    {
                      class: "plat__dot",
                      style: normalizeStyle({ background: row.color })
                    },
                    null,
                    4
                    /* STYLE */
                  ),
                  createElementVNode("div", _hoisted_5, [
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(row.name),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      null,
                      toDisplayString(((_a = row.status) == null ? void 0 : _a.loggedIn) ? "".concat(row.status.name || "已登录", " · ").concat(row.cookieKeys, " 个字段") : row.hint),
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode(
                    "span",
                    {
                      class: normalizeClass(["plat__state", { "is-on": (_b = row.status) == null ? void 0 : _b.loggedIn }])
                    },
                    toDisplayString(((_c = row.status) == null ? void 0 : _c.loggedIn) ? "已登录" : "未登录"),
                    3
                    /* TEXT, CLASS */
                  )
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            createElementVNode("p", _hoisted_6, [
              createVNode(Icon, {
                name: "lock",
                size: 11
              }),
              _cache[13] || (_cache[13] = createTextVNode(
                " Cookie 存在 Android Keystore，插件只在请求时读取，不会写进明文文件。 ",
                -1
                /* CACHED */
              ))
            ])
          ]),
          createElementVNode("section", _hoisted_7, [
            createElementVNode("h2", _hoisted_8, [
              createVNode(Icon, {
                name: "sliders",
                size: 14
              }),
              _cache[14] || (_cache[14] = createTextVNode(
                " 常用",
                -1
                /* CACHED */
              ))
            ]),
            (openBlock(), createElementBlock(
              Fragment,
              null,
              renderList(quickRows, (row) => {
                return createElementVNode("div", {
                  key: row.key,
                  class: "row"
                }, [
                  createElementVNode("div", _hoisted_9, [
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
                  createElementVNode("button", {
                    class: normalizeClass(["switch", { "is-on": Boolean(settings[row.key]) }]),
                    onClick: ($event) => toggle(row.key)
                  }, [..._cache[15] || (_cache[15] = [
                    createElementVNode(
                      "i",
                      null,
                      null,
                      -1
                      /* CACHED */
                    )
                  ])], 10, _hoisted_10)
                ]);
              }),
              64
              /* STABLE_FRAGMENT */
            )),
            createElementVNode("div", _hoisted_11, [
              _cache[16] || (_cache[16] = createElementVNode(
                "div",
                { class: "row__text" },
                [
                  createElementVNode("strong", null, "主题"),
                  createElementVNode("span", null, "跟随宿主或强制深浅色")
                ],
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_12, [
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass({ "is-on": settings.theme === "auto" }),
                    onClick: _cache[0] || (_cache[0] = ($event) => set("theme", "auto"))
                  },
                  "跟随",
                  2
                  /* CLASS */
                ),
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass({ "is-on": settings.theme === "dark" }),
                    onClick: _cache[1] || (_cache[1] = ($event) => set("theme", "dark"))
                  },
                  "深色",
                  2
                  /* CLASS */
                ),
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass({ "is-on": settings.theme === "light" }),
                    onClick: _cache[2] || (_cache[2] = ($event) => set("theme", "light"))
                  },
                  "浅色",
                  2
                  /* CLASS */
                )
              ])
            ]),
            createElementVNode("div", _hoisted_13, [
              _cache[17] || (_cache[17] = createElementVNode(
                "div",
                { class: "row__text" },
                [
                  createElementVNode("strong", null, "画质"),
                  createElementVNode("span", null, "游客最高 480P，登录后 720P")
                ],
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_14, [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(quality, (opt) => {
                    return createElementVNode("button", {
                      key: opt.value,
                      class: normalizeClass({ "is-on": settings.quality === opt.value }),
                      onClick: ($event) => set("quality", opt.value)
                    }, toDisplayString(opt.label), 11, _hoisted_15);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])
            ])
          ]),
          createElementVNode("section", _hoisted_16, [
            createElementVNode("h2", _hoisted_17, [
              createVNode(Icon, {
                name: "sparkles",
                size: 14
              }),
              _cache[18] || (_cache[18] = createTextVNode(
                " AI 工作台",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("div", _hoisted_18, [
              _cache[20] || (_cache[20] = createElementVNode(
                "div",
                { class: "row__text" },
                [
                  createElementVNode("strong", null, "显示 AI 状态条"),
                  createElementVNode("span", null, "刷视频时在顶部显示会话在做什么")
                ],
                -1
                /* CACHED */
              )),
              createElementVNode(
                "button",
                {
                  class: normalizeClass(["switch", { "is-on": settings.aiHud }]),
                  onClick: _cache[3] || (_cache[3] = ($event) => set("aiHud", !settings.aiHud))
                },
                [..._cache[19] || (_cache[19] = [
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
              )
            ]),
            createElementVNode("div", _hoisted_19, [
              _cache[22] || (_cache[22] = createElementVNode(
                "div",
                { class: "row__text" },
                [
                  createElementVNode("strong", null, "显示任务清单"),
                  createElementVNode("span", null, "从会话的 todo 工具调用里提取")
                ],
                -1
                /* CACHED */
              )),
              createElementVNode(
                "button",
                {
                  class: normalizeClass(["switch", { "is-on": settings.aiShowTodo }]),
                  onClick: _cache[4] || (_cache[4] = ($event) => set("aiShowTodo", !settings.aiShowTodo))
                },
                [..._cache[21] || (_cache[21] = [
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
              )
            ]),
            createElementVNode("div", _hoisted_20, [
              _cache[24] || (_cache[24] = createElementVNode(
                "div",
                { class: "row__text" },
                [
                  createElementVNode("strong", null, "工具审批"),
                  createElementVNode("span", null, "在流光里直接允许或拒绝工具调用")
                ],
                -1
                /* CACHED */
              )),
              createElementVNode(
                "button",
                {
                  class: normalizeClass(["switch", { "is-on": settings.aiShowApprovals }]),
                  onClick: _cache[5] || (_cache[5] = ($event) => set("aiShowApprovals", !settings.aiShowApprovals))
                },
                [..._cache[23] || (_cache[23] = [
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
              )
            ]),
            createElementVNode("div", _hoisted_21, [
              _cache[25] || (_cache[25] = createElementVNode(
                "div",
                { class: "row__text" },
                [
                  createElementVNode("strong", null, "流式速度"),
                  createElementVNode("span", null, "正文逐字呈现的节奏")
                ],
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_22, [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(speeds, (opt) => {
                    return createElementVNode("button", {
                      key: opt.value,
                      class: normalizeClass({ "is-on": settings.aiStreamSpeed === opt.value }),
                      onClick: ($event) => set("aiStreamSpeed", opt.value)
                    }, toDisplayString(opt.label), 11, _hoisted_23);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])
            ])
          ]),
          createElementVNode("section", _hoisted_24, [
            createElementVNode("h2", _hoisted_25, [
              createVNode(Icon, {
                name: "chart",
                size: 14
              }),
              _cache[26] || (_cache[26] = createTextVNode(
                " 数据",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("div", _hoisted_26, [
              createElementVNode("div", _hoisted_27, [
                createElementVNode(
                  "strong",
                  _hoisted_28,
                  toDisplayString(counts.watched),
                  1
                  /* TEXT */
                ),
                _cache[27] || (_cache[27] = createElementVNode(
                  "span",
                  null,
                  "观看",
                  -1
                  /* CACHED */
                ))
              ]),
              createElementVNode("div", _hoisted_29, [
                createElementVNode(
                  "strong",
                  _hoisted_30,
                  toDisplayString(counts.likes),
                  1
                  /* TEXT */
                ),
                _cache[28] || (_cache[28] = createElementVNode(
                  "span",
                  null,
                  "点赞",
                  -1
                  /* CACHED */
                ))
              ]),
              createElementVNode("div", _hoisted_31, [
                createElementVNode(
                  "strong",
                  _hoisted_32,
                  toDisplayString(counts.favs),
                  1
                  /* TEXT */
                ),
                _cache[29] || (_cache[29] = createElementVNode(
                  "span",
                  null,
                  "收藏",
                  -1
                  /* CACHED */
                ))
              ]),
              createElementVNode("div", _hoisted_33, [
                createElementVNode(
                  "strong",
                  _hoisted_34,
                  toDisplayString(counts.minutes),
                  1
                  /* TEXT */
                ),
                _cache[30] || (_cache[30] = createElementVNode(
                  "span",
                  null,
                  "分钟",
                  -1
                  /* CACHED */
                ))
              ])
            ]),
            createElementVNode("button", {
              class: "link-row",
              onClick: clearHistory
            }, [
              createVNode(Icon, {
                name: "trash",
                size: 13
              }),
              _cache[31] || (_cache[31] = createElementVNode(
                "span",
                null,
                "清空观看记录",
                -1
                /* CACHED */
              )),
              createVNode(Icon, {
                name: "chevronRight",
                size: 14,
                class: "dim"
              })
            ]),
            createElementVNode("button", {
              class: "link-row",
              onClick: copyConfig
            }, [
              createVNode(Icon, {
                name: "copy",
                size: 13
              }),
              _cache[32] || (_cache[32] = createElementVNode(
                "span",
                null,
                "复制当前配置",
                -1
                /* CACHED */
              )),
              createVNode(Icon, {
                name: "chevronRight",
                size: 14,
                class: "dim"
              })
            ])
          ]),
          _cache[33] || (_cache[33] = createElementVNode(
            "p",
            { class: "foot" },
            [
              createTextVNode(" 为 AiCode 打造 · 视频数据来自各平台公开接口"),
              createElementVNode("br"),
              createTextVNode(" 抖音 / 快手需要分享链接解析，B 站支持直连信息流 ")
            ],
            -1
            /* CACHED */
          ))
        ])
      ]);
    };
  }
});
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ea76da0b"]]);
createApp(App).mount("#app");
