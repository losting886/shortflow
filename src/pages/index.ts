import { createApp } from 'vue';
import App from './index.vue';
import './styles/base.css';

/** 任何阶段崩掉都要有可见反馈，绝对不能只剩黑屏。 */
function showFatal(error: unknown): void {
  const text = error instanceof Error ? error.stack || error.message : String(error);
  const box = document.getElementById('boot-error');
  if (!box) {
    const panel = document.createElement('div');
    panel.setAttribute('id', 'sf-fatal');
    panel.style.cssText =
      'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;background:#0a0b11;color:#fca5a5;' +
      'font:11px/1.6 ui-monospace,monospace;padding:18px;overflow:auto;white-space:pre-wrap;word-break:break-all';
    panel.textContent = '流光启动失败\n\n' + text + '\n\n把这段信息发给开发者即可定位。';
    document.body.appendChild(panel);
    const boot = document.getElementById('boot');
    if (boot) boot.remove();
    return;
  }
  box.style.display = 'block';
  box.textContent += '✕ ' + text + '\n';
  const hint = document.getElementById('boot-hint');
  if (hint) hint.textContent = '页面脚本执行出错。把上面的信息发给开发者即可定位。';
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
    } catch {
      /* 宿主组件库注册失败不影响自有组件 */
    }
  }
  app.mount('#app');
  // 确认真的渲染出东西了再撤掉启动页
  requestAnimationFrame(() => {
    const root = document.getElementById('app');
    const boot = document.getElementById('boot');
    if (root && root.childElementCount > 0 && boot) boot.remove();
  });
} catch (error) {
  showFatal(error);
}
