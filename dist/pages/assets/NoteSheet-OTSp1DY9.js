import { d as defineComponent, a as ref, b as openBlock, x as createBlock, u as unref, v as withCtx, e as createElementVNode, C as withDirectives, E as vModelText, t as toDisplayString, c as createElementBlock, F as Fragment, i as renderList } from "./_aicode-vue-global-Dh-2zMaD.js";
import { S as SheetShell, u as ui, C as currentItem, y as fmtTime, e as flow, j as rpc, c as pushToast, k as pushError } from "./index-Ca31X1Vv.js";
import { I as Icon, _ as _export_sfc } from "./defaults-AJb0l3Y9.js";
const _hoisted_1 = { class: "note" };
const _hoisted_2 = { class: "note__row" };
const _hoisted_3 = { class: "note__count num" };
const _hoisted_4 = { class: "note__quick" };
const _hoisted_5 = ["onClick"];
const _hoisted_6 = ["disabled"];
const _hoisted_7 = { key: 1 };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "NoteSheet",
  setup(__props) {
    const item = currentItem;
    const text = ref("");
    const saving = ref(false);
    const tags = ["有启发", "回头看", "代码片段", "选题"];
    function append(tag) {
      text.value = "".concat(text.value).concat(text.value ? " " : "", "#").concat(tag);
    }
    async function save() {
      if (!text.value.trim()) return;
      saving.value = true;
      try {
        await rpc("feed.note.add", { text: text.value.trim() });
        pushToast("已保存", "ok");
        text.value = "";
        ui.sheet = "";
      } catch (error) {
        pushError(error);
      } finally {
        saving.value = false;
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(SheetShell, {
        title: "记一条笔记",
        subtitle: unref(item) ? "".concat(unref(item).title.slice(0, 24), " · ").concat(unref(fmtTime)(unref(flow).currentTime)) : "",
        icon: "todo",
        "max-height": "70vh",
        onClose: _cache[1] || (_cache[1] = ($event) => unref(ui).sheet = "")
      }, {
        footer: withCtx(() => [
          createElementVNode("button", {
            class: "btn-primary note__save",
            disabled: !text.value.trim() || saving.value,
            onClick: save
          }, [
            saving.value ? (openBlock(), createBlock(Icon, {
              key: 0,
              name: "loader",
              size: 14,
              class: "spin"
            })) : (openBlock(), createElementBlock("span", _hoisted_7, "保存笔记"))
          ], 8, _hoisted_6)
        ]),
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1, [
            withDirectives(createElementVNode(
              "textarea",
              {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => text.value = $event),
                class: "note__input",
                rows: "5",
                placeholder: "这一刻你想到什么？会带上当前播放时间一起存下来。",
                maxlength: "500"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vModelText, text.value]
            ]),
            createElementVNode("div", _hoisted_2, [
              createElementVNode(
                "span",
                _hoisted_3,
                toDisplayString(text.value.length) + "/500",
                1
                /* TEXT */
              ),
              createElementVNode("div", _hoisted_4, [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(tags, (tag) => {
                    return createElementVNode("button", {
                      key: tag,
                      class: "pill",
                      onClick: ($event) => append(tag)
                    }, toDisplayString(tag), 9, _hoisted_5);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])
            ])
          ])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["subtitle"]);
    };
  }
});
const NoteSheet = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6929ffe3"]]);
export {
  NoteSheet as default
};
