import { d as defineComponent, a as ref, r as reactive, o as onMounted, b as openBlock, c as createElementBlock, e as createElementVNode, h as createVNode, F as Fragment, i as renderList, t as toDisplayString, q as createCommentVNode, j as normalizeClass, u as unref, n as normalizeStyle, z as withDirectives, B as vModelText, g as createTextVNode, k as createApp } from "./_aicode-vue-global-CU8ROXQu.js";
import { I as Icon, _ as _export_sfc } from "./defaults-CZ_1IBGt.js";
import { s as settings, C as patchSettings, H as pushToast, G as rpc } from "./state-C4N70wH9.js";
const _hoisted_1 = { class: "sf-page" };
const _hoisted_2 = { class: "sf-page__bar" };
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
const _hoisted_12 = {
  key: 1,
  class: "row-item row-item--stack"
};
const _hoisted_13 = { class: "row-item__text" };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = { class: "segmented seg--wrap" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = {
  key: 2,
  class: "row-item row-item--stack"
};
const _hoisted_18 = { class: "row-item__label" };
const _hoisted_19 = { class: "row-item__value num" };
const _hoisted_20 = ["min", "max", "step", "value", "onInput"];
const _hoisted_21 = {
  key: 3,
  class: "row-item"
};
const _hoisted_22 = { class: "row-item__text" };
const _hoisted_23 = { key: 0 };
const _hoisted_24 = ["onClick"];
const _hoisted_25 = {
  key: 4,
  class: "row-item row-item--info"
};
const _hoisted_26 = { class: "group account" };
const _hoisted_27 = { class: "group__icon" };
const _hoisted_28 = { class: "group__title" };
const _hoisted_29 = {
  key: 0,
  class: "group__body"
};
const _hoisted_30 = { class: "account__name" };
const _hoisted_31 = ["onClick"];
const _hoisted_32 = ["onClick"];
const _hoisted_33 = {
  key: 0,
  class: "account__editor"
};
const _hoisted_34 = { class: "account__label" };
const _hoisted_35 = { class: "account__actions" };
const _hoisted_36 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "settings",
  setup(__props) {
    ref("1.10.0");
    const open = reactive({ account: true });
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
    function toggle(id) {
      open[id] = !open[id];
    }
    function toggleSwitch(key) {
      patchSettings({ [key]: !settings[key] });
    }
    function set(key, value) {
      patchSettings({ [key]: value });
    }
    function onRange(key, event) {
      const value = Number(event.target.value);
      patchSettings({ [key]: value });
    }
    function formatValue(row) {
      const v = settings[row.key];
      return typeof v === "number" ? "".concat(v).concat(row.unit || "") : String(v != null ? v : "");
    }
    function runAction(row) {
      pushToast("已执行：" + (row.action || "操作"), "ok");
    }
    async function loadAuthStatus() {
      try {
        const result = await rpc("auth.status");
        for (const id of Object.keys((result == null ? void 0 : result.statuses) || {})) statuses[id] = result.statuses[id];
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
    function goBack() {
      try {
        void window.aicode.ui.close();
      } catch (e) {
        window.history.back();
      }
    }
    onMounted(() => {
      void loadAuthStatus();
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
          _cache[3] || (_cache[3] = createElementVNode(
            "div",
            { class: "sf-page__title" },
            [
              createElementVNode("strong", null, "设置"),
              createElementVNode("span", null, "改动即时生效，自动保存")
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
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(_ctx.groups, (group) => {
              return openBlock(), createElementBlock("section", {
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
                            }, [..._cache[4] || (_cache[4] = [
                              createElementVNode(
                                "i",
                                null,
                                null,
                                -1
                                /* CACHED */
                              )
                            ])], 10, _hoisted_11)
                          ])) : row.type === "segment" ? (openBlock(), createElementBlock("div", _hoisted_12, [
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
                          ])) : row.type === "range" ? (openBlock(), createElementBlock("div", _hoisted_17, [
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
                          ])) : row.type === "action" ? (openBlock(), createElementBlock("div", _hoisted_21, [
                            createElementVNode("div", _hoisted_22, [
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
                                _hoisted_23,
                                toDisplayString(row.desc),
                                1
                                /* TEXT */
                              )) : createCommentVNode("v-if", true)
                            ]),
                            createElementVNode("button", {
                              class: normalizeClass(["pill", { "pill--danger": row.danger }]),
                              onClick: ($event) => runAction(row)
                            }, "执行", 10, _hoisted_24)
                          ])) : (openBlock(), createElementBlock("div", _hoisted_25, [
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
                          ]))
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
            128
            /* KEYED_FRAGMENT */
          )),
          createElementVNode("section", _hoisted_26, [
            createElementVNode("button", {
              class: "group__head",
              onClick: _cache[0] || (_cache[0] = ($event) => toggle("account"))
            }, [
              createElementVNode("span", _hoisted_27, [
                createVNode(Icon, {
                  name: "user",
                  size: 14
                })
              ]),
              createElementVNode("span", _hoisted_28, [
                _cache[5] || (_cache[5] = createElementVNode(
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
            open.account ? (openBlock(), createElementBlock("div", _hoisted_29, [
              (openBlock(), createElementBlock(
                Fragment,
                null,
                renderList(platforms, (p) => {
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
                      _hoisted_30,
                      toDisplayString(p.name),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      {
                        class: normalizeClass(["account__state", { "is-on": statuses[p.id] && statuses[p.id].loggedIn }])
                      },
                      toDisplayString(statuses[p.id] && statuses[p.id].loggedIn ? statuses[p.id].name || "已登录" : "未登录"),
                      3
                      /* TEXT, CLASS */
                    ),
                    createElementVNode("button", {
                      class: "pill",
                      onClick: ($event) => openCookie(p.id)
                    }, toDisplayString(statuses[p.id] && statuses[p.id].loggedIn ? "更新" : "登录"), 9, _hoisted_31),
                    statuses[p.id] && statuses[p.id].loggedIn ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      class: "pill pill--danger",
                      onClick: ($event) => logout(p.id)
                    }, "退出", 8, _hoisted_32)) : createCommentVNode("v-if", true)
                  ]);
                }),
                64
                /* STABLE_FRAGMENT */
              )),
              cookieFor.value ? (openBlock(), createElementBlock("div", _hoisted_33, [
                createElementVNode(
                  "label",
                  _hoisted_34,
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
                createElementVNode("div", _hoisted_35, [
                  createElementVNode("button", {
                    class: "pill",
                    onClick: pasteCookie
                  }, [
                    createVNode(Icon, {
                      name: "copy",
                      size: 12
                    }),
                    _cache[6] || (_cache[6] = createTextVNode(
                      " 从剪贴板",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("button", {
                    class: "pill pill--primary",
                    disabled: saving.value,
                    onClick: saveCookie
                  }, toDisplayString(saving.value ? "保存中…" : "保存"), 9, _hoisted_36),
                  createElementVNode("button", {
                    class: "pill",
                    onClick: _cache[2] || (_cache[2] = ($event) => cookieFor.value = "")
                  }, "取消")
                ])
              ])) : createCommentVNode("v-if", true),
              _cache[7] || (_cache[7] = createElementVNode(
                "p",
                { class: "account__hint" },
                "游客最高 480P；登录后可取 720P。Cookie 只在本地加密保存。",
                -1
                /* CACHED */
              ))
            ])) : createCommentVNode("v-if", true)
          ])
        ])
      ]);
    };
  }
});
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b9570aa1"]]);
createApp(App).mount("#app");
