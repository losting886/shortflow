import { d as defineComponent, a as ref, r as reactive, o as onMounted, b as openBlock, c as createElementBlock, e as createElementVNode, h as createVNode, F as Fragment, i as renderList, t as toDisplayString, q as createCommentVNode, j as normalizeClass, u as unref, n as normalizeStyle, v as createBlock, z as withDirectives, B as vModelText, g as createTextVNode, k as createApp } from "./_aicode-vue-global-CU8ROXQu.js";
import { I as Icon, _ as _export_sfc } from "./defaults-CZ_1IBGt.js";
import { s as settings, u as ui, H as rpc, I as pushToast, D as patchSettings } from "./state-DJ0Advfz.js";
const _hoisted_1 = { class: "page" };
const _hoisted_2 = { class: "page__bar" };
const _hoisted_3 = { class: "settings" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "group__icon" };
const _hoisted_6 = { class: "group__title" };
const _hoisted_7 = {
  key: 0,
  class: "group__body"
};
const _hoisted_8 = {
  key: 0,
  class: "row-item"
};
const _hoisted_9 = { class: "row-item__text" };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "row-item row-item--stack" };
const _hoisted_13 = { class: "row-item__text" };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = { class: "segmented seg--wrap" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "row-item row-item--stack" };
const _hoisted_18 = { class: "row-item__label" };
const _hoisted_19 = { class: "row-item__value num" };
const _hoisted_20 = ["min", "max", "step", "value", "onInput"];
const _hoisted_21 = { class: "row-item row-item--stack" };
const _hoisted_22 = { class: "row-item__text" };
const _hoisted_23 = { class: "swatches" };
const _hoisted_24 = ["onClick"];
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "row-item__text" };
const _hoisted_27 = { key: 0 };
const _hoisted_28 = { class: "row-item row-item--info" };
const _hoisted_29 = { class: "group account" };
const _hoisted_30 = { class: "group__icon" };
const _hoisted_31 = { class: "group__title" };
const _hoisted_32 = {
  key: 0,
  class: "group__body"
};
const _hoisted_33 = { class: "account__name" };
const _hoisted_34 = ["onClick"];
const _hoisted_35 = ["onClick"];
const _hoisted_36 = {
  key: 0,
  class: "account__editor"
};
const _hoisted_37 = { class: "account__label" };
const _hoisted_38 = { class: "account__actions" };
const _hoisted_39 = ["disabled"];
const _hoisted_40 = { class: "about" };
const _hoisted_41 = { class: "about__brand" };
const _hoisted_42 = { class: "num" };
const _hoisted_43 = { class: "about__actions" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "settings",
  setup(__props) {
    const version = ref("1.0.0");
    const platforms = [
      { id: "bilibili", name: "哔哩哔哩", color: "#FB7299" },
      { id: "douyin", name: "抖音", color: "#FE2C55" },
      { id: "kuaishou", name: "快手", color: "#FF5000" }
    ];
    const statuses = reactive({});
    const cookieFor = ref("");
    const cookieText = ref("");
    const saving = ref(false);
    const accountSummary = ref("未登录，点开登录以解锁 720P");
    function platformName(id) {
      var _a;
      return ((_a = platforms.find((p) => p.id === id)) == null ? void 0 : _a.name) || id;
    }
    async function loadAuthStatus() {
      try {
        const result = await rpc(
          "auth.status"
        );
        for (const [id, st] of Object.entries((result == null ? void 0 : result.statuses) || {})) statuses[id] = st;
        const logged = platforms.filter((p) => {
          var _a;
          return (_a = statuses[p.id]) == null ? void 0 : _a.loggedIn;
        }).map((p) => p.name);
        accountSummary.value = logged.length ? "已登录：".concat(logged.join("、")) : "未登录，点开登录以解锁 720P";
      } catch (e) {
        accountSummary.value = "读取登录状态失败";
      }
    }
    function openCookie(id) {
      cookieFor.value = id;
      cookieText.value = "";
    }
    async function pasteCookie() {
      try {
        const clip = await window.aicode.clipboard.read();
        cookieText.value = clip || "";
      } catch (e) {
        pushToast("剪贴板读取失败", "error");
      }
    }
    async function saveCookie() {
      if (!cookieFor.value || !cookieText.value.trim()) {
        pushToast("Cookie 不能为空", "error");
        return;
      }
      saving.value = true;
      try {
        const res = await rpc(
          "auth.cookie.set",
          { platform: cookieFor.value, cookie: cookieText.value }
        );
        if (res == null ? void 0 : res.status) statuses[cookieFor.value] = res.status;
        cookieFor.value = "";
        cookieText.value = "";
        await loadAuthStatus();
        pushToast((res == null ? void 0 : res.message) || "Cookie 已保存", "ok");
      } catch (e) {
        pushToast(e instanceof Error ? e.message : "保存失败", "error");
      } finally {
        saving.value = false;
      }
    }
    async function logout(id) {
      try {
        await rpc("auth.logout", { platform: id });
        statuses[id] = { loggedIn: false };
        await loadAuthStatus();
        pushToast("已退出 " + platformName(id), "ok");
      } catch (e) {
        pushToast("退出失败", "error");
      }
    }
    onMounted(() => {
      void loadAuthStatus();
    });
    function goBack() {
      try {
        void window.aicode.ui.close();
      } catch (e) {
        window.history.back();
      }
    }
    const groups = [
      {
        id: "look",
        title: "外观",
        desc: "主题、主色、圆角与动效",
        icon: "sun",
        rows: [
          {
            type: "segment",
            key: "theme",
            label: "主题",
            desc: "跟随宿主时，AI 面板会随系统深浅色切换",
            options: [
              { label: "跟随", value: "auto" },
              { label: "深色", value: "dark" },
              { label: "浅色", value: "light" }
            ]
          },
          { type: "color", key: "accent", label: "强调色", desc: "用于 AI 工作台与主按钮" },
          { type: "range", key: "radiusScale", label: "圆角", min: 0.6, max: 1.4, step: 0.05, unit: "×" },
          { type: "range", key: "fontScale", label: "字号", min: 0.85, max: 1.25, step: 0.05, unit: "×" },
          { type: "switch", key: "ambientGlow", label: "封面呼吸光", desc: "用封面生成背景氛围" },
          { type: "switch", key: "coverBlur", label: "背景模糊" },
          { type: "switch", key: "reduceMotion", label: "减少动效", desc: "关闭入场与循环动画" },
          { type: "switch", key: "compact", label: "紧凑排版", desc: "缩小间距，一屏放更多信息" }
        ]
      },
      {
        id: "play",
        title: "播放",
        desc: "画质、静音、续播与预加载",
        icon: "play",
        rows: [
          {
            type: "segment",
            key: "quality",
            label: "画质",
            desc: "游客最高 480P；登录后可取 720P",
            options: [
              { label: "自动", value: "auto" },
              { label: "省流", value: "low" },
              { label: "标准", value: "std" },
              { label: "高清", value: "high" }
            ]
          },
          { type: "switch", key: "autoplay", label: "自动播放", desc: "进入后静音起播" },
          { type: "switch", key: "muted", label: "默认静音" },
          { type: "switch", key: "loop", label: "单个循环" },
          { type: "switch", key: "autoNext", label: "播完自动下一个" },
          { type: "switch", key: "preloadNext", label: "预加载下一个", desc: "提前取流，滑动更跟手" },
          { type: "switch", key: "dataSaver", label: "省流模式", desc: "关闭预加载，降低码率" },
          {
            type: "segment",
            key: "resumeMode",
            label: "续播",
            desc: "退出时保存进度，再进来自动接着播",
            options: [
              { label: "总是", value: "always" },
              { label: "询问", value: "ask" },
              { label: "关闭", value: "off" }
            ]
          },
          {
            type: "segment",
            key: "playbackRate",
            label: "默认倍速",
            options: [
              { label: "0.75×", value: 0.75 },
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
        desc: "滑动、双击、长按的开关与灵敏度",
        icon: "fingerprint",
        rows: [
          { type: "switch", key: "gestureSwipe", label: "上下滑动切换" },
          { type: "switch", key: "gestureDoubleTapLike", label: "双击点赞" },
          { type: "switch", key: "gestureLongPressSpeed", label: "长按 2× 快进", desc: "松开恢复原速" },
          { type: "switch", key: "gestureSideSeek", label: "两侧点击快进/快退" },
          { type: "range", key: "seekStep", label: "快进步长", min: 3, max: 30, step: 1, unit: " 秒" },
          { type: "range", key: "swipeThreshold", label: "滑动触发距离", min: 30, max: 120, step: 2, unit: " px" }
        ]
      },
      {
        id: "ui",
        title: "界面",
        desc: "控件、进度条、弹幕与标题",
        icon: "layers",
        rows: [
          { type: "switch", key: "showProgress", label: "显示进度条" },
          { type: "switch", key: "showStats", label: "显示播放量" },
          { type: "switch", key: "showIndex", label: "显示序号" },
          { type: "switch", key: "showClock", label: "显示时间" },
          { type: "switch", key: "autoHideChrome", label: "自动隐藏控件", desc: "播放时 4 秒后淡出" },
          { type: "range", key: "chromeDelay", label: "隐藏延迟", min: 2, max: 15, step: 1, unit: " 秒" },
          { type: "range", key: "captionLines", label: "标题行数", min: 1, max: 6, step: 1, unit: " 行" },
          { type: "range", key: "captionSize", label: "弹幕字号", min: 12, max: 20, step: 1, unit: " px" },
          {
            type: "segment",
            key: "railStyle",
            label: "侧栏样式",
            options: [
              { label: "胶囊", value: "pill" },
              { label: "幽灵", value: "ghost" }
            ]
          }
        ]
      },
      {
        id: "ai",
        title: "AI 工作台",
        desc: "显示多少、多快、在哪一侧",
        icon: "sparkles",
        rows: [
          { type: "switch", key: "aiHud", label: "显示 AI 工作台", desc: "关闭后顶部只剩状态点" },
          {
            type: "segment",
            key: "aiPosition",
            label: "位置",
            options: [
              { label: "顶部", value: "top" },
              { label: "底部", value: "bottom" }
            ]
          },
          { type: "range", key: "aiPanelHeight", label: "面板高度", min: 0.18, max: 0.72, step: 0.02, unit: " 屏" },
          { type: "range", key: "aiPanelOpacity", label: "不透明度", min: 0.3, max: 1, step: 0.05, unit: "" },
          { type: "switch", key: "aiPanelBlur", label: "毛玻璃背景" },
          { type: "switch", key: "aiShowTodo", label: "显示任务清单" },
          { type: "switch", key: "aiShowApprovals", label: "显示工具审批" },
          { type: "switch", key: "aiShowReasoning", label: "显示思考过程" },
          {
            type: "segment",
            key: "aiStreamSpeed",
            label: "流式速度",
            desc: "正文逐字呈现的节奏",
            options: [
              { label: "慢", value: "slow" },
              { label: "正常", value: "normal" },
              { label: "快", value: "fast" },
              { label: "直出", value: "instant" }
            ]
          },
          { type: "range", key: "aiPollMs", label: "刷新间隔", min: 1200, max: 8e3, step: 200, unit: " ms" },
          { type: "switch", key: "aiAutoFocus", label: "自动聚焦运行中的会话" },
          { type: "switch", key: "aiNotifyDone", label: "完成时提示" }
        ]
      },
      {
        id: "data",
        title: "数据",
        desc: "评论、记录与诊断",
        icon: "chart",
        rows: [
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
          { type: "range", key: "historyLimit", label: "记录上限", min: 50, max: 500, step: 10, unit: " 条" },
          { type: "switch", key: "diagEnabled", label: "记录网络诊断" },
          { type: "action", label: "查看网络诊断", desc: "每次请求的状态码与耗时", action: "diag" },
          { type: "action", label: "导出观看记录", desc: "复制为 Markdown 到剪贴板", action: "export" },
          { type: "action", label: "清空观看记录", desc: "不会删除 Cookie", action: "clear", danger: true }
        ]
      }
    ];
    const open = reactive({
      account: true,
      look: true,
      play: true,
      gesture: false,
      ui: false,
      ai: true,
      data: false
    });
    const accents = [
      { id: "flow", css: "linear-gradient(135deg,#6E7BFF,#A78BFA)" },
      { id: "bili", css: "linear-gradient(135deg,#FB7299,#FF9EBB)" },
      { id: "dy", css: "linear-gradient(135deg,#25F4EE,#8B7CFF)" },
      { id: "ks", css: "linear-gradient(135deg,#FF6A2B,#FFB03A)" }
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
      if (row.key === "aiPanelHeight") return "".concat(Math.round(value * 100), "%");
      if (row.key === "aiPanelOpacity") return "".concat(Math.round(value * 100), "%");
      if (row.key === "radiusScale" || row.key === "fontScale") return "".concat(value.toFixed(2), "×");
      return "".concat(value).concat(row.unit || "");
    }
    async function runAction(action) {
      if (action === "diag") ui.sheet = "diag";
      else if (action === "export") {
        const data = await rpc("state.load");
        const lines = data.state.history.map(
          (item, index) => "".concat(index + 1, ". [").concat(item.platform, "] ").concat(item.title, " — ").concat(item.author)
        );
        await window.aicode.clipboard.write("# 流光观看记录\n\n".concat(lines.join("\n") || "（空）"));
        pushToast("已复制到剪贴板", "ok");
      } else if (action === "clear") {
        await rpc("state.history.clear");
        pushToast("观看记录已清空", "ok");
      }
    }
    async function copyConfig() {
      await window.aicode.clipboard.write(JSON.stringify(settings, null, 2));
      pushToast("配置已复制", "ok");
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createElementVNode("header", _hoisted_2, [
          createElementVNode("button", {
            class: "page__back",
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
            { class: "page__title" },
            [
              createElementVNode("strong", null, "设置"),
              createElementVNode("span", null, "改动即时生效，自动保存")
            ],
            -1
            /* CACHED */
          )),
          createElementVNode("button", {
            class: "page__close",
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
                  createElementVNode("span", _hoisted_5, [
                    createVNode(Icon, {
                      name: group.icon,
                      size: 14
                    }, null, 8, ["name"])
                  ]),
                  createElementVNode("span", _hoisted_6, [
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
                ], 8, _hoisted_4),
                open[group.id] ? (openBlock(), createElementBlock("div", _hoisted_7, [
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
                          createCommentVNode(" 开关 "),
                          row.type === "switch" ? (openBlock(), createElementBlock("div", _hoisted_8, [
                            createElementVNode("div", _hoisted_9, [
                              createElementVNode(
                                "strong",
                                null,
                                toDisplayString(row.label),
                                1
                                /* TEXT */
                              ),
                              row.desc ? (openBlock(), createElementBlock(
                                "span",
                                _hoisted_10,
                                toDisplayString(row.desc),
                                1
                                /* TEXT */
                              )) : createCommentVNode("v-if", true)
                            ]),
                            createElementVNode("button", {
                              class: normalizeClass(["switch", { "is-on": Boolean(unref(settings)[row.key]) }]),
                              onClick: ($event) => toggleSwitch(row.key)
                            }, [..._cache[6] || (_cache[6] = [
                              createElementVNode(
                                "i",
                                null,
                                null,
                                -1
                                /* CACHED */
                              )
                            ])], 10, _hoisted_11)
                          ])) : row.type === "segment" ? (openBlock(), createElementBlock(
                            Fragment,
                            { key: 1 },
                            [
                              createCommentVNode(" 分段 "),
                              createElementVNode("div", _hoisted_12, [
                                createElementVNode("div", _hoisted_13, [
                                  createElementVNode(
                                    "strong",
                                    null,
                                    toDisplayString(row.label),
                                    1
                                    /* TEXT */
                                  ),
                                  row.desc ? (openBlock(), createElementBlock(
                                    "span",
                                    _hoisted_14,
                                    toDisplayString(row.desc),
                                    1
                                    /* TEXT */
                                  )) : createCommentVNode("v-if", true)
                                ]),
                                createElementVNode("div", _hoisted_15, [
                                  (openBlock(true), createElementBlock(
                                    Fragment,
                                    null,
                                    renderList(row.options, (option) => {
                                      return openBlock(), createElementBlock("button", {
                                        key: String(option.value),
                                        class: normalizeClass({ "is-on": unref(settings)[row.key] === option.value }),
                                        onClick: ($event) => set(row.key, option.value)
                                      }, toDisplayString(option.label), 11, _hoisted_16);
                                    }),
                                    128
                                    /* KEYED_FRAGMENT */
                                  ))
                                ])
                              ])
                            ],
                            2112
                            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                          )) : row.type === "range" ? (openBlock(), createElementBlock(
                            Fragment,
                            { key: 2 },
                            [
                              createCommentVNode(" 滑块 "),
                              createElementVNode("div", _hoisted_17, [
                                createElementVNode("div", _hoisted_18, [
                                  createElementVNode(
                                    "strong",
                                    null,
                                    toDisplayString(row.label),
                                    1
                                    /* TEXT */
                                  ),
                                  createElementVNode(
                                    "span",
                                    _hoisted_19,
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
                                }, null, 40, _hoisted_20)
                              ])
                            ],
                            2112
                            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                          )) : row.type === "color" ? (openBlock(), createElementBlock(
                            Fragment,
                            { key: 3 },
                            [
                              createCommentVNode(" 颜色 "),
                              createElementVNode("div", _hoisted_21, [
                                createElementVNode("div", _hoisted_22, [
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
                                createElementVNode("div", _hoisted_23, [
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
                                      ], 14, _hoisted_24);
                                    }),
                                    64
                                    /* STABLE_FRAGMENT */
                                  ))
                                ])
                              ])
                            ],
                            2112
                            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                          )) : row.type === "action" ? (openBlock(), createElementBlock(
                            Fragment,
                            { key: 4 },
                            [
                              createCommentVNode(" 动作 "),
                              createElementVNode("button", {
                                class: "row-item row-item--action",
                                onClick: ($event) => runAction(row.action)
                              }, [
                                createElementVNode("div", _hoisted_26, [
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
                                    _hoisted_27,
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
                              ], 8, _hoisted_25)
                            ],
                            2112
                            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                          )) : (openBlock(), createElementBlock(
                            Fragment,
                            { key: 5 },
                            [
                              createCommentVNode(" 说明 "),
                              createElementVNode("div", _hoisted_28, [
                                createVNode(Icon, {
                                  name: "info",
                                  size: 13
                                }),
                                createElementVNode(
                                  "span",
                                  null,
                                  toDisplayString(row.label),
                                  1
                                  /* TEXT */
                                )
                              ])
                            ],
                            2112
                            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                          ))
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
          createCommentVNode(" 账号：随时可登录 / 粘贴 Cookie "),
          createElementVNode("section", _hoisted_29, [
            createElementVNode("button", {
              class: "group__head",
              onClick: _cache[0] || (_cache[0] = ($event) => toggle("account"))
            }, [
              createElementVNode("span", _hoisted_30, [
                createVNode(Icon, {
                  name: "user",
                  size: 14
                })
              ]),
              createElementVNode("span", _hoisted_31, [
                _cache[7] || (_cache[7] = createElementVNode(
                  "strong",
                  null,
                  "账号",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(accountSummary.value),
                  1
                  /* TEXT */
                )
              ]),
              createVNode(Icon, {
                name: open.account ? "chevronUp" : "chevronDown",
                size: 15,
                class: "dim"
              }, null, 8, ["name"])
            ]),
            open.account ? (openBlock(), createElementBlock("div", _hoisted_32, [
              (openBlock(), createElementBlock(
                Fragment,
                null,
                renderList(platforms, (p) => {
                  var _a, _b, _c, _d, _e;
                  return createElementVNode("div", {
                    key: p.id,
                    class: "account__row"
                  }, [
                    createElementVNode(
                      "span",
                      {
                        class: "account__dot",
                        style: normalizeStyle({ background: p.color })
                      },
                      null,
                      4
                      /* STYLE */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_33,
                      toDisplayString(p.name),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      {
                        class: normalizeClass(["account__state", { "is-on": (_a = statuses[p.id]) == null ? void 0 : _a.loggedIn }])
                      },
                      toDisplayString(((_b = statuses[p.id]) == null ? void 0 : _b.loggedIn) ? ((_c = statuses[p.id]) == null ? void 0 : _c.name) || "已登录" : "未登录"),
                      3
                      /* TEXT, CLASS */
                    ),
                    createElementVNode("button", {
                      class: "pill",
                      onClick: ($event) => openCookie(p.id)
                    }, toDisplayString(((_d = statuses[p.id]) == null ? void 0 : _d.loggedIn) ? "更新" : "登录"), 9, _hoisted_34),
                    ((_e = statuses[p.id]) == null ? void 0 : _e.loggedIn) ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      class: "pill pill--danger",
                      onClick: ($event) => logout(p.id)
                    }, "退出", 8, _hoisted_35)) : createCommentVNode("v-if", true)
                  ]);
                }),
                64
                /* STABLE_FRAGMENT */
              )),
              cookieFor.value ? (openBlock(), createElementBlock("div", _hoisted_36, [
                createElementVNode(
                  "label",
                  _hoisted_37,
                  "粘贴 " + toDisplayString(platformName(cookieFor.value)) + " 的 Cookie",
                  1
                  /* TEXT */
                ),
                withDirectives(createElementVNode(
                  "textarea",
                  {
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => cookieText.value = $event),
                    class: "account__input",
                    rows: "3",
                    placeholder: "整段 Cookie 或 JSON 都可以，会存进宿主 Keystore"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vModelText, cookieText.value]
                ]),
                createElementVNode("div", _hoisted_38, [
                  createElementVNode("button", {
                    class: "pill",
                    onClick: pasteCookie
                  }, [
                    createVNode(Icon, {
                      name: "copy",
                      size: 12
                    }),
                    _cache[8] || (_cache[8] = createTextVNode(
                      " 从剪贴板",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("button", {
                    class: "pill pill--primary",
                    disabled: saving.value,
                    onClick: saveCookie
                  }, toDisplayString(saving.value ? "保存中…" : "保存"), 9, _hoisted_39),
                  createElementVNode("button", {
                    class: "pill",
                    onClick: _cache[2] || (_cache[2] = ($event) => cookieFor.value = "")
                  }, "取消")
                ])
              ])) : createCommentVNode("v-if", true),
              _cache[9] || (_cache[9] = createElementVNode(
                "p",
                { class: "account__hint" },
                "游客最高 480P；登录后可取 720P。Cookie 只在本地加密保存。",
                -1
                /* CACHED */
              ))
            ])) : createCommentVNode("v-if", true)
          ]),
          createElementVNode("div", _hoisted_40, [
            createElementVNode("div", _hoisted_41, [
              createVNode(Icon, {
                name: "sparkles",
                size: 14
              }),
              _cache[10] || (_cache[10] = createElementVNode(
                "strong",
                null,
                "流光 ShortFlow",
                -1
                /* CACHED */
              )),
              createElementVNode(
                "span",
                _hoisted_42,
                "v" + toDisplayString(version.value),
                1
                /* TEXT */
              )
            ]),
            _cache[14] || (_cache[14] = createElementVNode(
              "p",
              { class: "about__text" },
              " B 站信息流直连；抖音 / 快手支持分享链接解析。所有 Cookie 存放在宿主 Keystore，不写明文。 ",
              -1
              /* CACHED */
            )),
            createElementVNode("div", _hoisted_43, [
              createElementVNode("button", {
                class: "pill",
                onClick: copyConfig
              }, [
                createVNode(Icon, {
                  name: "copy",
                  size: 12
                }),
                _cache[11] || (_cache[11] = createTextVNode(
                  " 复制配置",
                  -1
                  /* CACHED */
                ))
              ]),
              createElementVNode("button", {
                class: "pill",
                onClick: _cache[3] || (_cache[3] = ($event) => unref(ui).sheet = "diag")
              }, [
                createVNode(Icon, {
                  name: "terminal",
                  size: 12
                }),
                _cache[12] || (_cache[12] = createTextVNode(
                  " 网络诊断",
                  -1
                  /* CACHED */
                ))
              ]),
              createElementVNode("button", {
                class: "pill",
                onClick: _cache[4] || (_cache[4] = ($event) => unref(ui).sheet = "history")
              }, [
                createVNode(Icon, {
                  name: "clock",
                  size: 12
                }),
                _cache[13] || (_cache[13] = createTextVNode(
                  " 观看记录",
                  -1
                  /* CACHED */
                ))
              ])
            ])
          ])
        ])
      ]);
    };
  }
});
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-04712227"]]);
createApp(App).mount("#app");
