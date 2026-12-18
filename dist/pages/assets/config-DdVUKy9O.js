import { d as defineComponent, o as onMounted, a as openBlock, c as createElementBlock, b as createVNode, _ as _export_sfc, e as createApp } from "./_plugin-vue_export-helper-B_Li4dLD.js";
import { a as applyTheme, r as rpc, s as settings, S as SettingsTab } from "./base-BuX28dj9.js";
const _hoisted_1 = { class: "cfg" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "config",
  setup(__props) {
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
    onMounted(async () => {
      let host = document.documentElement.dataset.hostTheme || "dark";
      try {
        if (window.aicode && window.aicode.context) {
          const context = await withTimeout(window.aicode.context(), 2200);
          if (context && typeof context.theme === "string") {
            host = context.theme || host;
          }
        }
      } catch (e) {
      }
      applyTheme(host);
      try {
        const data = await withTimeout(rpc("state.load"), 6e3);
        if (data && data.state && data.state.settings) Object.assign(settings, data.state.settings);
        applyTheme(host);
      } catch (e) {
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(SettingsTab, { standalone: "" })
      ]);
    };
  }
});
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-074e0470"]]);
function showBootError(error) {
  const text = error instanceof Error ? error.message || error.stack || "未知错误" : String(error);
  const boot = document.getElementById("boot");
  if (boot) {
    boot.textContent = "流光设置加载失败：" + text;
    boot.style.color = "#fca5a5";
    return;
  }
  const panel = document.createElement("div");
  panel.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;background:#0a0b11;color:#fca5a5;font:12px/1.6 ui-monospace,monospace;padding:20px;overflow:auto;white-space:pre-wrap;word-break:break-all";
  panel.textContent = "流光设置加载失败\n\n" + text;
  document.body.appendChild(panel);
}
window.addEventListener("error", (event) => {
  if (event && event.message) showBootError(event.message);
});
try {
  const app = createApp(App);
  app.config.errorHandler = (error) => {
    console.error(error);
    showBootError(error);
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
  showBootError(error);
}
