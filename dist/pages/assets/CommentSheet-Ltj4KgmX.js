import { d as defineComponent, o as onMounted, b as openBlock, x as createBlock, u as unref, v as withCtx, c as createElementBlock, h as createVNode, e as createElementVNode, t as toDisplayString, q as createCommentVNode, F as Fragment, i as renderList, g as createTextVNode, C as withDirectives, D as withKeys, E as vModelText } from "./_aicode-vue-global-Dh-2zMaD.js";
import { d as commentsState, l as loadComments, S as SheetShell, u as ui, e as flow, t as timeAgo, g as fmtCount, h as authed, i as sendComment } from "./index-Ca31X1Vv.js";
import { I as Icon, _ as _export_sfc } from "./defaults-AJb0l3Y9.js";
const _hoisted_1 = {
  key: 0,
  class: "note"
};
const _hoisted_2 = {
  key: 1,
  class: "skeleton"
};
const _hoisted_3 = {
  key: 2,
  class: "empty"
};
const _hoisted_4 = { class: "empty__icon" };
const _hoisted_5 = { class: "empty__text" };
const _hoisted_6 = {
  key: 3,
  class: "list"
};
const _hoisted_7 = { class: "cmt__avatar" };
const _hoisted_8 = ["src"];
const _hoisted_9 = { key: 1 };
const _hoisted_10 = { class: "cmt__body" };
const _hoisted_11 = { class: "cmt__head" };
const _hoisted_12 = {
  key: 0,
  class: "up"
};
const _hoisted_13 = { class: "cmt__time" };
const _hoisted_14 = { class: "cmt__text" };
const _hoisted_15 = { class: "cmt__foot" };
const _hoisted_16 = {
  key: 0,
  class: "cmt__loc"
};
const _hoisted_17 = {
  key: 1,
  class: "cmt__reply"
};
const _hoisted_18 = { class: "cmt__like" };
const _hoisted_19 = ["disabled"];
const _hoisted_20 = {
  key: 0,
  class: "login-hint"
};
const _hoisted_21 = { class: "login-hint__text" };
const _hoisted_22 = {
  key: 1,
  class: "composer"
};
const _hoisted_23 = ["disabled"];
const _hoisted_24 = { key: 1 };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "CommentSheet",
  setup(__props) {
    function toggleSort() {
      commentsState.sort = commentsState.sort === "hot" ? "new" : "hot";
      void loadComments(true);
    }
    function loadMore() {
      void loadComments(false);
    }
    function send() {
      void sendComment();
    }
    function hideImg(event) {
      event.target.style.display = "none";
    }
    onMounted(() => {
      if (!commentsState.items.length) void loadComments(true);
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "评论",
        subtitle: unref(commentsState).total ? "".concat(unref(commentsState).total, " 条 · ").concat(unref(flow).guest ? "游客可读" : "已登录") : "还没有人说话",
        icon: "comment",
        "max-height": "92vh",
        full: "",
        onClose: _cache[2] || (_cache[2] = ($event) => unref(ui).sheet = "")
      }, {
        actions: withCtx(() => [
          createElementVNode("button", {
            class: "pill sort",
            onClick: toggleSort
          }, [
            createVNode(Icon, {
              name: unref(commentsState).sort === "hot" ? "flame" : "clock",
              size: 12
            }, null, 8, ["name"]),
            createTextVNode(
              " " + toDisplayString(unref(commentsState).sort === "hot" ? "热门" : "最新"),
              1
              /* TEXT */
            )
          ])
        ]),
        footer: withCtx(() => {
          var _a;
          return [
            !unref(authed) ? (openBlock(), createElementBlock("div", _hoisted_20, [
              createElementVNode("div", _hoisted_21, [
                _cache[5] || (_cache[5] = createElementVNode(
                  "strong",
                  null,
                  "登录后参与评论",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(((_a = unref(flow).statuses[unref(flow).platform]) == null ? void 0 : _a.loggedIn) ? "" : "扫码或粘贴 Cookie，10 秒完成"),
                  1
                  /* TEXT */
                )
              ]),
              createElementVNode("button", {
                class: "btn-primary",
                onClick: _cache[0] || (_cache[0] = ($event) => unref(ui).sheet = "login")
              }, "去登录")
            ])) : (openBlock(), createElementBlock("div", _hoisted_22, [
              withDirectives(createElementVNode(
                "input",
                {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(commentsState).draft = $event),
                  class: "composer__input",
                  placeholder: "说点什么…",
                  maxlength: "900",
                  onKeydown: withKeys(send, ["enter"])
                },
                null,
                544
                /* NEED_HYDRATION, NEED_PATCH */
              ), [
                [vModelText, unref(commentsState).draft]
              ]),
              createElementVNode("button", {
                class: "btn-primary composer__send",
                disabled: !unref(commentsState).draft.trim() || unref(commentsState).sending,
                onClick: send
              }, [
                unref(commentsState).sending ? (openBlock(), createBlock(Icon, {
                  key: 0,
                  name: "loader",
                  size: 14,
                  class: "spin"
                })) : (openBlock(), createElementBlock("span", _hoisted_24, "发送"))
              ], 8, _hoisted_23)
            ]))
          ];
        }),
        default: withCtx(() => [
          unref(commentsState).notes.length ? (openBlock(), createElementBlock("div", _hoisted_1, [
            createVNode(Icon, {
              name: "info",
              size: 12
            }),
            createElementVNode(
              "span",
              null,
              toDisplayString(unref(commentsState).notes[0]),
              1
              /* TEXT */
            )
          ])) : createCommentVNode("v-if", true),
          unref(commentsState).loading && !unref(commentsState).items.length ? (openBlock(), createElementBlock("div", _hoisted_2, [
            (openBlock(), createElementBlock(
              Fragment,
              null,
              renderList(5, (i) => {
                return createElementVNode("div", {
                  key: i,
                  class: "sk-row"
                }, [..._cache[3] || (_cache[3] = [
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
                        style: { "width": "32%" }
                      }),
                      createElementVNode("div", {
                        class: "skel sk-line",
                        style: { "width": "88%" }
                      }),
                      createElementVNode("div", {
                        class: "skel sk-line",
                        style: { "width": "62%" }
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
          ])) : !unref(commentsState).items.length ? (openBlock(), createElementBlock("div", _hoisted_3, [
            createElementVNode("div", _hoisted_4, [
              createVNode(Icon, {
                name: "comment",
                size: 22
              })
            ]),
            _cache[4] || (_cache[4] = createElementVNode(
              "p",
              { class: "empty__title" },
              "还没有评论",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "p",
              _hoisted_5,
              toDisplayString(unref(commentsState).notes[0] || "来做第一个评论的人。"),
              1
              /* TEXT */
            )
          ])) : (openBlock(), createElementBlock("ul", _hoisted_6, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(commentsState).items, (comment) => {
                return openBlock(), createElementBlock("li", {
                  key: comment.id,
                  class: "cmt"
                }, [
                  createElementVNode("div", _hoisted_7, [
                    comment.avatar ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      src: comment.avatar,
                      alt: "",
                      onError: hideImg
                    }, null, 40, _hoisted_8)) : (openBlock(), createElementBlock(
                      "span",
                      _hoisted_9,
                      toDisplayString(comment.user.slice(0, 1)),
                      1
                      /* TEXT */
                    ))
                  ]),
                  createElementVNode("div", _hoisted_10, [
                    createElementVNode("div", _hoisted_11, [
                      createElementVNode(
                        "strong",
                        null,
                        toDisplayString(comment.user),
                        1
                        /* TEXT */
                      ),
                      comment.isUp ? (openBlock(), createElementBlock("span", _hoisted_12, "UP")) : createCommentVNode("v-if", true),
                      createElementVNode(
                        "span",
                        _hoisted_13,
                        toDisplayString(unref(timeAgo)(comment.time)),
                        1
                        /* TEXT */
                      )
                    ]),
                    createElementVNode(
                      "p",
                      _hoisted_14,
                      toDisplayString(comment.content),
                      1
                      /* TEXT */
                    ),
                    createElementVNode("div", _hoisted_15, [
                      comment.location ? (openBlock(), createElementBlock(
                        "span",
                        _hoisted_16,
                        toDisplayString(comment.location),
                        1
                        /* TEXT */
                      )) : createCommentVNode("v-if", true),
                      comment.replies ? (openBlock(), createElementBlock(
                        "span",
                        _hoisted_17,
                        toDisplayString(comment.replies) + " 条回复",
                        1
                        /* TEXT */
                      )) : createCommentVNode("v-if", true),
                      createElementVNode("span", _hoisted_18, [
                        createVNode(Icon, {
                          name: "heart",
                          size: 11
                        }),
                        createTextVNode(
                          " " + toDisplayString(unref(fmtCount)(comment.likes)),
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])),
          unref(commentsState).next ? (openBlock(), createElementBlock("button", {
            key: 4,
            class: "more",
            disabled: unref(commentsState).loading,
            onClick: loadMore
          }, [
            unref(commentsState).loading ? (openBlock(), createBlock(Icon, {
              key: 0,
              name: "loader",
              size: 14,
              class: "spin"
            })) : createCommentVNode("v-if", true),
            createElementVNode(
              "span",
              null,
              toDisplayString(unref(commentsState).loading ? "加载中" : "查看更多评论"),
              1
              /* TEXT */
            )
          ], 8, _hoisted_19)) : createCommentVNode("v-if", true)
        ]),
        _: 1
        /* STABLE */
      }, 8, ["subtitle"]);
    };
  }
});
const CommentSheet = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2f27fec0"]]);
export {
  CommentSheet as default
};
