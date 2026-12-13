import { d as defineComponent, a as ref, m as computed, o as onMounted, l as onBeforeUnmount, w as watch, b as openBlock, c as createElementBlock, j as normalizeClass, u as unref, q as createCommentVNode, e as createElementVNode, F as Fragment, t as toDisplayString, g as createTextVNode, h as createVNode, n as normalizeStyle, i as renderList, v as createBlock, z as withDirectives, A as withKeys, p as withModifiers, B as vModelText } from "./_aicode-vue-global-CU8ROXQu.js";
import { I as Icon, _ as _export_sfc } from "./defaults-CZ_1IBGt.js";
import { a as ai, f as focusSession, m as markdown, s as sendToAi, r as resolveApproval } from "./index-DD8qOHiw.js";
import { s as settings, u as ui, C as patchSettings, H as pushToast } from "./state-C4N70wH9.js";
/* empty css              */
const _hoisted_1 = { class: "mini__text" };
const _hoisted_2 = { class: "mini__action" };
const _hoisted_3 = { class: "ellipsis" };
const _hoisted_4 = { class: "mini__action" };
const _hoisted_5 = {
  key: 0,
  class: "mini__count num"
};
const _hoisted_6 = { class: "panel__head" };
const _hoisted_7 = { class: "panel__title" };
const _hoisted_8 = {
  key: 0,
  class: "panel__live"
};
const _hoisted_9 = {
  key: 1,
  class: "panel__idle"
};
const _hoisted_10 = { class: "panel__tools" };
const _hoisted_11 = {
  key: 0,
  class: "chips hide-scroll"
};
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "chip__title" };
const _hoisted_14 = {
  key: 0,
  class: "chip__unread"
};
const _hoisted_15 = { class: "panel__body hide-scroll" };
const _hoisted_16 = { class: "status" };
const _hoisted_17 = {
  key: 0,
  class: "dots"
};
const _hoisted_18 = { class: "status__text" };
const _hoisted_19 = { class: "status__meta" };
const _hoisted_20 = { class: "todo__ring" };
const _hoisted_21 = { viewBox: "0 0 36 36" };
const _hoisted_22 = ["stroke-dasharray"];
const _hoisted_23 = { class: "num" };
const _hoisted_24 = { class: "todo__now" };
const _hoisted_25 = { class: "ellipsis" };
const _hoisted_26 = {
  key: 0,
  class: "todo__list"
};
const _hoisted_27 = { class: "todo__mark" };
const _hoisted_28 = {
  key: 1,
  class: "todo__spin"
};
const _hoisted_29 = { class: "todo__subject" };
const _hoisted_30 = {
  key: 1,
  class: "stream"
};
const _hoisted_31 = { class: "stream__label" };
const _hoisted_32 = {
  key: 0,
  class: "stream__live"
};
const _hoisted_33 = ["innerHTML"];
const _hoisted_34 = {
  key: 1,
  class: "stream__ghost"
};
const _hoisted_35 = {
  key: 2,
  class: "approve"
};
const _hoisted_36 = { class: "approve__head" };
const _hoisted_37 = { class: "approve__summary" };
const _hoisted_38 = {
  key: 0,
  class: "approve__detail"
};
const _hoisted_39 = { class: "approve__actions" };
const _hoisted_40 = ["disabled", "onClick"];
const _hoisted_41 = ["disabled", "onClick"];
const _hoisted_42 = {
  key: 3,
  class: "think"
};
const _hoisted_43 = {
  key: 0,
  class: "think__body"
};
const _hoisted_44 = {
  key: 4,
  class: "stream"
};
const _hoisted_45 = { class: "stream__label" };
const _hoisted_46 = {
  key: 0,
  class: "stream__live"
};
const _hoisted_47 = ["innerHTML"];
const _hoisted_48 = {
  key: 1,
  class: "stream__ghost"
};
const _hoisted_49 = {
  key: 5,
  class: "empty"
};
const _hoisted_50 = {
  key: 1,
  class: "empty"
};
const _hoisted_51 = { class: "composer" };
const _hoisted_52 = { class: "composer__quick hide-scroll" };
const _hoisted_53 = ["onClick"];
const _hoisted_54 = { class: "composer__field" };
const _hoisted_55 = ["onKeydown"];
const _hoisted_56 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AiHud",
  setup(__props, { expose: __expose }) {
    const open = ref(false);
    const showThink = ref(false);
    const quick = ["继续", "先停下", "解释一下", "换个思路"];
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
    const panelHeight = ref(360);
    const panelOpacity = computed(() => 0.55 + (settings.aiPanelOpacity - 0.3) * 0.55);
    const todoOpen = ref(false);
    const currentTodo = computed(() => {
      var _a, _b;
      const list = ((_a = active.value) == null ? void 0 : _a.todos) || [];
      return ((_b = list.find((item) => item.status === "in_progress") || list.find((item) => item.status === "pending") || list[list.length - 1]) == null ? void 0 : _b.subject) || "";
    });
    function syncHeight() {
      panelHeight.value = Math.round(window.innerHeight * settings.aiPanelHeight);
    }
    onMounted(() => {
      syncHeight();
      syncHudOffset();
      window.addEventListener("resize", syncHeight);
      if (!settings.aiDockCollapsed && ai.sessions.some((item) => item.running)) {
        open.value = true;
        ui.aiExpanded = true;
      }
    });
    onBeforeUnmount(() => {
      window.removeEventListener("resize", syncHeight);
      document.documentElement.style.removeProperty("--sf-hud-bottom");
    });
    watch(
      () => ai.sessions.filter((item) => item.running).length,
      (count) => {
        if (count > 0 && !open.value && !settings.aiDockCollapsed) expand();
      }
    );
    function syncHudOffset() {
      const root = document.documentElement;
      if (open.value) {
        root.style.setProperty("--sf-hud-bottom", "".concat(Math.round(panelHeight.value + 66), "px"));
      } else {
        root.style.setProperty("--sf-hud-bottom", "104px");
      }
    }
    function expand() {
      open.value = true;
      syncHudOffset();
      ui.aiExpanded = true;
      syncHeight();
      if (!ai.activeId && ai.sessions[0]) focusSession(ai.sessions[0].id);
    }
    function collapse() {
      open.value = false;
      ui.aiExpanded = false;
      syncHudOffset();
      patchSettings({ aiDockCollapsed: true }, true);
    }
    function focus(id) {
      focusSession(id);
      showThink.value = false;
    }
    function render(text) {
      return markdown(text);
    }
    function elapsed(since) {
      if (!since) return "刚刚";
      const seconds = Math.max(0, Math.floor((Date.now() - since) / 1e3));
      if (seconds < 60) return "".concat(seconds, "s");
      return "".concat(Math.floor(seconds / 60), "m ").concat(seconds % 60, "s");
    }
    function useQuick(prompt) {
      ai.composer = prompt;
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
    async function resolve(approval, allow) {
      await resolveApproval(approval, allow);
    }
    function autoGrow(event) {
      const el = event.target;
      el.style.height = "auto";
      el.style.height = "".concat(Math.min(96, el.scrollHeight), "px");
    }
    let startY = 0;
    let startHeight = 0;
    let resizing = false;
    function startResize(event) {
      resizing = true;
      startY = event.clientY;
      startHeight = panelHeight.value;
      const move = (e) => {
        if (!resizing) return;
        const delta = settings.aiPosition === "top" ? e.clientY - startY : startY - e.clientY;
        const next = Math.max(160, Math.min(window.innerHeight * 0.76, startHeight + delta));
        panelHeight.value = next;
        syncHudOffset();
        patchSettings({ aiPanelHeight: Number((next / window.innerHeight).toFixed(3)) });
      };
      const up = () => {
        resizing = false;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    }
    __expose({ expand, collapse });
    return (_ctx, _cache) => {
      var _a, _b;
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["hud", ["hud--".concat(unref(settings).aiPosition), { "hud--open": open.value }]])
        },
        [
          createCommentVNode(" 收起态：一条不会挡视线的胶囊 "),
          !open.value ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "mini glass",
            onClick: expand
          }, [
            createElementVNode(
              "span",
              {
                class: normalizeClass(["mini__pulse", "is-".concat(((_a = active.value) == null ? void 0 : _a.status) || "idle")])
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
            createElementVNode("span", _hoisted_1, [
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
                    _hoisted_2,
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
                    _hoisted_3,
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
                    _hoisted_4,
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
            unref(ai).sessions.length ? (openBlock(), createElementBlock(
              "span",
              _hoisted_5,
              toDisplayString(unref(ai).sessions.length),
              1
              /* TEXT */
            )) : createCommentVNode("v-if", true),
            createVNode(Icon, {
              name: "chevronUp",
              size: 14,
              class: "mini__chev"
            })
          ])) : (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createCommentVNode(" 展开态 "),
              createElementVNode(
                "section",
                {
                  class: normalizeClass(["panel glass", { "glass--no-blur": !unref(settings).aiPanelBlur }]),
                  style: normalizeStyle({ height: "".concat(panelHeight.value, "px"), maxHeight: "78vh", "--panel-o": panelOpacity.value })
                },
                [
                  createElementVNode("header", _hoisted_6, [
                    createElementVNode("div", _hoisted_7, [
                      createVNode(Icon, {
                        name: "sparkles",
                        size: 15
                      }),
                      _cache[7] || (_cache[7] = createElementVNode(
                        "strong",
                        null,
                        "AI 工作台",
                        -1
                        /* CACHED */
                      )),
                      runningCount.value ? (openBlock(), createElementBlock("span", _hoisted_8, [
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
                      ])) : (openBlock(), createElementBlock("span", _hoisted_9, "空闲"))
                    ]),
                    createElementVNode("div", _hoisted_10, [
                      createElementVNode("button", {
                        class: "icon-btn icon-btn--sm",
                        title: "打开会话",
                        onClick: openChat
                      }, [
                        createVNode(Icon, {
                          name: "external",
                          size: 16
                        })
                      ]),
                      createElementVNode("button", {
                        class: "icon-btn icon-btn--sm",
                        title: "收起",
                        onClick: collapse
                      }, [
                        createVNode(Icon, {
                          name: "chevronDown",
                          size: 16
                        })
                      ])
                    ])
                  ]),
                  unref(ai).sessions.length ? (openBlock(), createElementBlock("div", _hoisted_11, [
                    (openBlock(true), createElementBlock(
                      Fragment,
                      null,
                      renderList(unref(ai).sessions, (session) => {
                        return openBlock(), createElementBlock("button", {
                          key: session.id,
                          class: normalizeClass(["chip", { "is-on": session.id === unref(ai).activeId }]),
                          onClick: ($event) => focus(session.id)
                        }, [
                          createElementVNode(
                            "i",
                            {
                              class: normalizeClass(["chip__dot", "is-".concat(session.status)])
                            },
                            null,
                            2
                            /* CLASS */
                          ),
                          createElementVNode(
                            "span",
                            _hoisted_13,
                            toDisplayString(session.title),
                            1
                            /* TEXT */
                          ),
                          session.unread ? (openBlock(), createElementBlock("span", _hoisted_14)) : createCommentVNode("v-if", true)
                        ], 10, _hoisted_12);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ])) : createCommentVNode("v-if", true),
                  createElementVNode("div", _hoisted_15, [
                    active.value ? (openBlock(), createElementBlock(
                      Fragment,
                      { key: 0 },
                      [
                        createElementVNode("div", _hoisted_16, [
                          createElementVNode(
                            "span",
                            {
                              class: normalizeClass(["status__badge", "is-".concat(active.value.status)])
                            },
                            [
                              active.value.status === "thinking" ? (openBlock(), createElementBlock("i", _hoisted_17, [..._cache[8] || (_cache[8] = [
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
                                size: 13
                              })) : active.value.status === "working" ? (openBlock(), createBlock(Icon, {
                                key: 2,
                                name: "terminal",
                                size: 13
                              })) : active.value.status === "done" ? (openBlock(), createBlock(Icon, {
                                key: 3,
                                name: "check",
                                size: 13
                              })) : active.value.status === "error" ? (openBlock(), createBlock(Icon, {
                                key: 4,
                                name: "alert",
                                size: 13
                              })) : (openBlock(), createBlock(Icon, {
                                key: 5,
                                name: "clock",
                                size: 13
                              }))
                            ],
                            2
                            /* CLASS */
                          ),
                          createElementVNode("div", _hoisted_18, [
                            createElementVNode(
                              "strong",
                              null,
                              toDisplayString(active.value.action),
                              1
                              /* TEXT */
                            ),
                            createElementVNode("span", _hoisted_19, [
                              active.value.running ? (openBlock(), createElementBlock(
                                Fragment,
                                { key: 0 },
                                [
                                  createTextVNode(
                                    "已运行 " + toDisplayString(elapsed(active.value.runSince)),
                                    1
                                    /* TEXT */
                                  )
                                ],
                                64
                                /* STABLE_FRAGMENT */
                              )) : (openBlock(), createElementBlock(
                                Fragment,
                                { key: 1 },
                                [
                                  createTextVNode(
                                    toDisplayString(active.value.messages) + " 条消息",
                                    1
                                    /* TEXT */
                                  )
                                ],
                                64
                                /* STABLE_FRAGMENT */
                              )),
                              active.value.toolName && active.value.status === "working" ? (openBlock(), createElementBlock(
                                Fragment,
                                { key: 2 },
                                [
                                  createTextVNode(
                                    " · " + toDisplayString(active.value.toolName),
                                    1
                                    /* TEXT */
                                  )
                                ],
                                64
                                /* STABLE_FRAGMENT */
                              )) : createCommentVNode("v-if", true)
                            ])
                          ]),
                          active.value.running ? (openBlock(), createElementBlock("button", {
                            key: 0,
                            class: "stop-btn",
                            onClick: stop
                          }, [
                            createVNode(Icon, {
                              name: "stop",
                              size: 11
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
                              createElementVNode("span", _hoisted_20, [
                                (openBlock(), createElementBlock("svg", _hoisted_21, [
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
                                  }, null, 8, _hoisted_22)
                                ])),
                                createElementVNode(
                                  "span",
                                  _hoisted_23,
                                  toDisplayString(doneCount.value) + "/" + toDisplayString(active.value.todos.length),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              createElementVNode("span", _hoisted_24, [
                                _cache[11] || (_cache[11] = createElementVNode(
                                  "strong",
                                  null,
                                  "任务清单",
                                  -1
                                  /* CACHED */
                                )),
                                createElementVNode(
                                  "em",
                                  _hoisted_25,
                                  toDisplayString(currentTodo.value || "".concat(doneCount.value, " 项已完成")),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              createVNode(Icon, {
                                name: todoOpen.value ? "chevronUp" : "chevronDown",
                                size: 13,
                                class: "dim"
                              }, null, 8, ["name"])
                            ]),
                            todoOpen.value ? (openBlock(), createElementBlock("ul", _hoisted_26, [
                              (openBlock(true), createElementBlock(
                                Fragment,
                                null,
                                renderList(active.value.todos.slice(0, 8), (todo, index) => {
                                  return openBlock(), createElementBlock(
                                    "li",
                                    {
                                      key: index,
                                      class: normalizeClass("is-".concat(todo.status))
                                    },
                                    [
                                      createElementVNode("span", _hoisted_27, [
                                        todo.status === "completed" ? (openBlock(), createBlock(Icon, {
                                          key: 0,
                                          name: "check",
                                          size: 11
                                        })) : todo.status === "in_progress" ? (openBlock(), createElementBlock("span", _hoisted_28)) : createCommentVNode("v-if", true)
                                      ]),
                                      createElementVNode(
                                        "span",
                                        _hoisted_29,
                                        toDisplayString(todo.subject),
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
                        active.value.stream || active.value.status === "thinking" ? (openBlock(), createElementBlock("div", _hoisted_30, [
                          createElementVNode("div", _hoisted_31, [
                            _cache[12] || (_cache[12] = createElementVNode(
                              "span",
                              null,
                              "正文",
                              -1
                              /* CACHED */
                            )),
                            active.value.status === "writing" ? (openBlock(), createElementBlock("span", _hoisted_32, "流式输出中")) : createCommentVNode("v-if", true)
                          ]),
                          active.value.stream ? (openBlock(), createElementBlock("div", {
                            key: 0,
                            class: normalizeClass(["stream__body", { "is-live": active.value.status === "writing" }]),
                            innerHTML: render(active.value.stream)
                          }, null, 10, _hoisted_33)) : (openBlock(), createElementBlock("div", _hoisted_34, [..._cache[13] || (_cache[13] = [
                            createElementVNode(
                              "span",
                              { class: "shimmer-text" },
                              "正在组织语言…",
                              -1
                              /* CACHED */
                            )
                          ])]))
                        ])) : createCommentVNode("v-if", true),
                        unref(settings).aiShowApprovals && unref(ai).approvals.length ? (openBlock(), createElementBlock("div", _hoisted_35, [
                          (openBlock(true), createElementBlock(
                            Fragment,
                            null,
                            renderList(unref(ai).approvals, (approval) => {
                              return openBlock(), createElementBlock("div", {
                                key: approval.id,
                                class: "approve__card"
                              }, [
                                createElementVNode("div", _hoisted_36, [
                                  createVNode(Icon, {
                                    name: "lock",
                                    size: 13
                                  }),
                                  createElementVNode(
                                    "strong",
                                    null,
                                    toDisplayString(approval.title),
                                    1
                                    /* TEXT */
                                  )
                                ]),
                                createElementVNode(
                                  "p",
                                  _hoisted_37,
                                  toDisplayString(approval.summary),
                                  1
                                  /* TEXT */
                                ),
                                approval.details ? (openBlock(), createElementBlock(
                                  "pre",
                                  _hoisted_38,
                                  toDisplayString(approval.details.slice(0, 240)),
                                  1
                                  /* TEXT */
                                )) : createCommentVNode("v-if", true),
                                createElementVNode("div", _hoisted_39, [
                                  createElementVNode("button", {
                                    class: "btn-ghost approve__deny",
                                    disabled: unref(ai).approvalBusy,
                                    onClick: ($event) => resolve(approval, false)
                                  }, "拒绝", 8, _hoisted_40),
                                  createElementVNode("button", {
                                    class: "btn-primary",
                                    disabled: unref(ai).approvalBusy,
                                    onClick: ($event) => resolve(approval, true)
                                  }, "允许本次", 8, _hoisted_41)
                                ])
                              ]);
                            }),
                            128
                            /* KEYED_FRAGMENT */
                          ))
                        ])) : createCommentVNode("v-if", true),
                        unref(settings).aiShowReasoning && active.value.reasoning ? (openBlock(), createElementBlock("div", _hoisted_42, [
                          createElementVNode("button", {
                            class: "think__toggle",
                            onClick: _cache[1] || (_cache[1] = ($event) => showThink.value = !showThink.value)
                          }, [
                            createVNode(Icon, {
                              name: "brain",
                              size: 13
                            }),
                            _cache[14] || (_cache[14] = createElementVNode(
                              "span",
                              null,
                              "思考过程",
                              -1
                              /* CACHED */
                            )),
                            createVNode(Icon, {
                              name: showThink.value ? "chevronUp" : "chevronDown",
                              size: 12
                            }, null, 8, ["name"])
                          ]),
                          showThink.value ? (openBlock(), createElementBlock(
                            "p",
                            _hoisted_43,
                            toDisplayString(active.value.reasoning.slice(-1200)),
                            1
                            /* TEXT */
                          )) : createCommentVNode("v-if", true)
                        ])) : createCommentVNode("v-if", true),
                        active.value.stream || active.value.status === "thinking" ? (openBlock(), createElementBlock("div", _hoisted_44, [
                          createElementVNode("div", _hoisted_45, [
                            _cache[15] || (_cache[15] = createElementVNode(
                              "span",
                              null,
                              "正文",
                              -1
                              /* CACHED */
                            )),
                            active.value.status === "writing" ? (openBlock(), createElementBlock("span", _hoisted_46, "流式输出中")) : createCommentVNode("v-if", true)
                          ]),
                          active.value.stream ? (openBlock(), createElementBlock("div", {
                            key: 0,
                            class: normalizeClass(["stream__body", { "is-live": active.value.status === "writing" }]),
                            innerHTML: render(active.value.stream)
                          }, null, 10, _hoisted_47)) : (openBlock(), createElementBlock("div", _hoisted_48, [..._cache[16] || (_cache[16] = [
                            createElementVNode(
                              "span",
                              { class: "shimmer-text" },
                              "正在组织语言…",
                              -1
                              /* CACHED */
                            )
                          ])]))
                        ])) : createCommentVNode("v-if", true),
                        !active.value.stream && active.value.status === "idle" ? (openBlock(), createElementBlock("div", _hoisted_49, [
                          createVNode(Icon, {
                            name: "brain",
                            size: 20
                          }),
                          _cache[17] || (_cache[17] = createElementVNode(
                            "p",
                            null,
                            "这个会话在等你。发一句话让它继续。",
                            -1
                            /* CACHED */
                          ))
                        ])) : createCommentVNode("v-if", true)
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    )) : (openBlock(), createElementBlock("div", _hoisted_50, [
                      createVNode(Icon, {
                        name: "sparkles",
                        size: 22
                      }),
                      _cache[18] || (_cache[18] = createElementVNode(
                        "p",
                        null,
                        "还没有 AI 会话。去聊天页发第一条消息，这里会实时显示它在做什么。",
                        -1
                        /* CACHED */
                      ))
                    ]))
                  ]),
                  createElementVNode("footer", _hoisted_51, [
                    createElementVNode("div", _hoisted_52, [
                      (openBlock(), createElementBlock(
                        Fragment,
                        null,
                        renderList(quick, (prompt) => {
                          return createElementVNode("button", {
                            key: prompt,
                            class: "quick",
                            onClick: ($event) => useQuick(prompt)
                          }, toDisplayString(prompt), 9, _hoisted_53);
                        }),
                        64
                        /* STABLE_FRAGMENT */
                      ))
                    ]),
                    createElementVNode("div", _hoisted_54, [
                      withDirectives(createElementVNode("textarea", {
                        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(ai).composer = $event),
                        rows: "1",
                        placeholder: "追加要求，例如：先别改样式，只修数据",
                        onKeydown: withKeys(withModifiers(send, ["exact", "prevent"]), ["enter"]),
                        onInput: autoGrow
                      }, null, 40, _hoisted_55), [
                        [vModelText, unref(ai).composer]
                      ]),
                      createElementVNode("button", {
                        class: "send",
                        disabled: !unref(ai).composer.trim() || unref(ai).sending || !active.value,
                        onClick: send
                      }, [
                        createVNode(Icon, {
                          name: "send",
                          size: 16
                        })
                      ], 8, _hoisted_56)
                    ])
                  ]),
                  createElementVNode(
                    "div",
                    {
                      class: "grip",
                      onPointerdown: withModifiers(startResize, ["prevent"])
                    },
                    [..._cache[19] || (_cache[19] = [
                      createElementVNode(
                        "span",
                        null,
                        null,
                        -1
                        /* CACHED */
                      )
                    ])],
                    32
                    /* NEED_HYDRATION */
                  )
                ],
                6
                /* CLASS, STYLE */
              )
            ],
            2112
            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
          ))
        ],
        2
        /* CLASS */
      );
    };
  }
});
const AiHud = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0196d606"]]);
export {
  AiHud as default
};
