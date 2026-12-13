import { d as defineComponent, l as computed, b as openBlock, x as createBlock, u as unref, v as withCtx, e as createElementVNode, c as createElementBlock, F as Fragment, i as renderList, j as normalizeClass, t as toDisplayString, h as createVNode, q as createCommentVNode } from "./_aicode-vue-global-Dh-2zMaD.js";
import { e as flow, S as SheetShell, u as ui, C as currentItem, D as setQuality, s as settings, E as toggleDanmaku, p as patchSettings, F as openOverlay, c as pushToast, j as rpc, k as pushError, G as shareCurrent, H as toggleFav, I as playCurrent, J as loadHistory, K as nextVideo, L as refreshAi, a as ai, f as focusSession, M as saveProgress } from "./index-Ca31X1Vv.js";
import { I as Icon, _ as _export_sfc } from "./defaults-AJb0l3Y9.js";
const _hoisted_1 = { class: "quick" };
const _hoisted_2 = { class: "block" };
const _hoisted_3 = { class: "segmented seg--wrap" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "block" };
const _hoisted_6 = { class: "segmented seg--wrap" };
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "toggles" };
const _hoisted_9 = { class: "grid" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = { class: "cell__icon" };
const _hoisted_12 = { class: "cell__text" };
const _hoisted_13 = {
  key: 0,
  class: "meta"
};
const _hoisted_14 = { class: "meta__row" };
const _hoisted_15 = { class: "num" };
const _hoisted_16 = { class: "meta__row" };
const _hoisted_17 = { class: "meta__row" };
const _hoisted_18 = { class: "meta__row" };
const _hoisted_19 = { class: "meta__row" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "QuickSheet",
  setup(__props) {
    const item = currentItem;
    const qualities = [
      { label: "自动", value: "auto" },
      { label: "省流", value: "low" },
      { label: "标准", value: "std" },
      { label: "高清", value: "high" }
    ];
    const rates = [0.75, 1, 1.25, 1.5, 2];
    const actions = [
      { id: "overlay", label: "悬浮窗", desc: "在其他应用上层继续刷", icon: "copy", accent: true },
      { id: "ai", label: "让 AI 看这个视频", desc: "把标题与简介发给当前会话", icon: "sparkles", accent: true },
      { id: "save", label: "保存到工作区", desc: "Downloads/shortflow", icon: "download" },
      { id: "note", label: "记一条笔记", desc: "带时间戳存到本地", icon: "todo" },
      { id: "copy", label: "复制链接", desc: "标题 + 作者 + 原页面", icon: "link" },
      { id: "open", label: "浏览器打开", desc: "交给系统浏览器", icon: "external" },
      { id: "fav", label: "收藏", desc: "B 站默认收藏夹", icon: "star" },
      { id: "reload", label: "刷新取流", desc: "直链过期时用", icon: "refresh" },
      { id: "search", label: "搜索同类", desc: "按作者名搜索", icon: "search" },
      { id: "history", label: "观看记录", desc: "最近看过与统计", icon: "clock" },
      { id: "skip", label: "不感兴趣", desc: "直接下一个", icon: "chevronDown" },
      { id: "diag", label: "网络诊断", desc: "看每次请求的状态码", icon: "terminal" }
    ];
    const host = computed(() => {
      var _a;
      const url = ((_a = flow.play) == null ? void 0 : _a.url) || "";
      const match = /^https?:\/\/([^/]+)/.exec(url);
      return match ? match[1] : "—";
    });
    const expiry = computed(() => {
      var _a;
      const at = ((_a = flow.play) == null ? void 0 : _a.expiresAt) || 0;
      if (!at) return "—";
      const left = Math.max(0, Math.round((at - Date.now()) / 6e4));
      return "约 ".concat(left, " 分钟");
    });
    function mute() {
      flow.muted = !flow.muted;
      patchSettings({ muted: flow.muted }, true);
    }
    function setRate(rate) {
      flow.rate = rate;
      patchSettings({ playbackRate: rate }, true);
    }
    async function run(id) {
      const video = item.value;
      if (id === "overlay") return void openOverlay();
      if (!video) return;
      if (id === "save") {
        pushToast("开始下载，稍后到 Downloads/shortflow 查看", "info");
        try {
          const result = await rpc("tools.saveVideo", {
            platform: video.platform,
            id: video.id
          });
          pushToast("已保存：".concat(result.path), "ok");
        } catch (error) {
          pushError(error);
        }
        return;
      }
      if (id === "note") {
        ui.sheet = "note";
        return;
      }
      if (id === "copy") {
        await shareCurrent();
        return;
      }
      if (id === "open") {
        await window.aicode.ui.openUrl(video.pageUrl).catch(() => pushToast("打开失败", "error"));
        return;
      }
      if (id === "fav") {
        await toggleFav();
        return;
      }
      if (id === "reload") {
        await playCurrent(false);
        pushToast("已重新取流", "ok");
        return;
      }
      if (id === "search") {
        ui.sheet = "search";
        return;
      }
      if (id === "history") {
        await loadHistory();
        ui.sheet = "history";
        return;
      }
      if (id === "skip") {
        ui.sheet = "";
        nextVideo();
        return;
      }
      if (id === "diag") {
        ui.sheet = "diag";
        return;
      }
      if (id === "ai") {
        await askAi();
      }
    }
    async function askAi() {
      const video = item.value;
      if (!video) return;
      const text = "我在流光里看到一个视频：\n标题：".concat(video.title, "\n作者：").concat(video.author, "\n链接：").concat(video.pageUrl, "\n简介：").concat(video.desc || "（无）", "\n\n请用三句话提炼它讲了什么，再给一个适合发在评论区的观点。");
      try {
        await refreshAi(true);
        let session = ai.sessions[0];
        if (!session) {
          const created = await window.aicode.chat.createSession({ title: "流光 · 视频观察" });
          await refreshAi(true);
          session = ai.sessions.find((row) => row.id === created.session.id) || ai.sessions[0];
        }
        if (!session) throw new Error("没有可用会话");
        await window.aicode.chat.sendMessage(session.id, text);
        focusSession(session.id);
        ui.sheet = "";
        pushToast("已发给 AI，顶部可以看到它的思考过程", "ok");
        await saveProgress(0);
      } catch (error) {
        pushError(error);
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "更多",
        subtitle: unref(item) ? unref(item).platform === "bilibili" ? unref(item).id : unref(item).author : "",
        icon: "grid",
        "max-height": "86vh",
        onClose: _cache[3] || (_cache[3] = ($event) => unref(ui).sheet = "")
      }, {
        default: withCtx(() => {
          var _a;
          return [
            createElementVNode("div", _hoisted_1, [
              createElementVNode("div", _hoisted_2, [
                _cache[4] || (_cache[4] = createElementVNode(
                  "span",
                  { class: "block__label" },
                  "画质",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_3, [
                  (openBlock(), createElementBlock(
                    Fragment,
                    null,
                    renderList(qualities, (option) => {
                      return createElementVNode("button", {
                        key: option.value,
                        class: normalizeClass({ "is-on": unref(settings).quality === option.value }),
                        onClick: ($event) => unref(setQuality)(option.value)
                      }, toDisplayString(option.label), 11, _hoisted_4);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ])
              ]),
              createElementVNode("div", _hoisted_5, [
                _cache[5] || (_cache[5] = createElementVNode(
                  "span",
                  { class: "block__label" },
                  "倍速",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_6, [
                  (openBlock(), createElementBlock(
                    Fragment,
                    null,
                    renderList(rates, (rate) => {
                      return createElementVNode("button", {
                        key: rate,
                        class: normalizeClass({ "is-on": unref(flow).rate === rate }),
                        onClick: ($event) => setRate(rate)
                      }, toDisplayString(rate) + "×", 11, _hoisted_7);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ])
              ]),
              createElementVNode("div", _hoisted_8, [
                createElementVNode(
                  "button",
                  {
                    class: normalizeClass(["toggle", { "is-on": unref(flow).danmakuOn }]),
                    onClick: _cache[0] || (_cache[0] = //@ts-ignore
                    (...args) => unref(toggleDanmaku) && unref(toggleDanmaku)(...args))
                  },
                  [
                    createVNode(Icon, {
                      name: "comment",
                      size: 14
                    }),
                    _cache[6] || (_cache[6] = createElementVNode(
                      "span",
                      null,
                      "弹幕",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "i",
                      null,
                      toDisplayString(unref(flow).danmakuOn ? "".concat(unref(flow).danmaku.length, " 条") : "关"),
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
                    class: normalizeClass(["toggle", { "is-on": unref(settings).loop }]),
                    onClick: _cache[1] || (_cache[1] = ($event) => unref(patchSettings)({ loop: !unref(settings).loop }, true))
                  },
                  [
                    createVNode(Icon, {
                      name: "refresh",
                      size: 14
                    }),
                    _cache[7] || (_cache[7] = createElementVNode(
                      "span",
                      null,
                      "循环",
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
                    class: normalizeClass(["toggle", { "is-on": unref(settings).autoNext }]),
                    onClick: _cache[2] || (_cache[2] = ($event) => unref(patchSettings)({ autoNext: !unref(settings).autoNext }, true))
                  },
                  [
                    createVNode(Icon, {
                      name: "chevronDown",
                      size: 14
                    }),
                    _cache[8] || (_cache[8] = createElementVNode(
                      "span",
                      null,
                      "自动下一个",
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
                    class: normalizeClass(["toggle", { "is-on": unref(flow).muted }]),
                    onClick: mute
                  },
                  [
                    createVNode(Icon, {
                      name: unref(flow).muted ? "volumeOff" : "volumeOn",
                      size: 14
                    }, null, 8, ["name"]),
                    createElementVNode(
                      "span",
                      null,
                      toDisplayString(unref(flow).muted ? "已静音" : "有声"),
                      1
                      /* TEXT */
                    )
                  ],
                  2
                  /* CLASS */
                )
              ]),
              createElementVNode("div", _hoisted_9, [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(actions, (action) => {
                    return createElementVNode("button", {
                      key: action.id,
                      class: normalizeClass(["cell", { "cell--accent": action.accent }]),
                      onClick: ($event) => run(action.id)
                    }, [
                      createElementVNode("span", _hoisted_11, [
                        createVNode(Icon, {
                          name: action.icon,
                          size: 17
                        }, null, 8, ["name"])
                      ]),
                      createElementVNode("span", _hoisted_12, [
                        createElementVNode(
                          "strong",
                          null,
                          toDisplayString(action.label),
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "span",
                          null,
                          toDisplayString(action.desc),
                          1
                          /* TEXT */
                        )
                      ])
                    ], 10, _hoisted_10);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                ))
              ]),
              unref(item) ? (openBlock(), createElementBlock("div", _hoisted_13, [
                createElementVNode("div", _hoisted_14, [
                  _cache[9] || (_cache[9] = createElementVNode(
                    "span",
                    null,
                    "视频 ID",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    _hoisted_15,
                    toDisplayString(unref(item).id),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode("div", _hoisted_16, [
                  _cache[10] || (_cache[10] = createElementVNode(
                    "span",
                    null,
                    "直链域名",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(host.value),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode("div", _hoisted_17, [
                  _cache[11] || (_cache[11] = createElementVNode(
                    "span",
                    null,
                    "画质",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(((_a = unref(flow).play) == null ? void 0 : _a.label) || "—"),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode("div", _hoisted_18, [
                  _cache[12] || (_cache[12] = createElementVNode(
                    "span",
                    null,
                    "链接有效期",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(expiry.value),
                    1
                    /* TEXT */
                  )
                ]),
                createElementVNode("div", _hoisted_19, [
                  _cache[13] || (_cache[13] = createElementVNode(
                    "span",
                    null,
                    "播放状态",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(unref(flow).playing ? "播放中" : "暂停"),
                    1
                    /* TEXT */
                  )
                ])
              ])) : createCommentVNode("v-if", true)
            ])
          ];
        }),
        _: 1
        /* STABLE */
      }, 8, ["subtitle"]);
    };
  }
});
const QuickSheet = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9d982381"]]);
export {
  QuickSheet as default
};
