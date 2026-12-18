import { createApp } from 'vue';
import App from './config.vue';
import './styles/base.css';

function showBootError(error: unknown): void {
  const text = error instanceof Error ? error.message || error.stack || '未知错误' : String(error);
  const boot = document.getElementById('boot');
  if (boot) {
    boot.textContent = '流光设置加载失败：' + text;
    boot.style.color = '#fca5a5';
    return;
  }
  const panel = document.createElement('div');
  panel.style.cssText =
    'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;background:#0a0b11;color:#fca5a5;' +
    'font:12px/1.6 ui-monospace,monospace;padding:20px;overflow:auto;white-space:pre-wrap;word-break:break-all';
  panel.textContent = '流光设置加载失败\n\n' + text;
  document.body.appendChild(panel);
}

window.addEventListener('error', (event) => {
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
    } catch {
      /* 宿主组件库注册失败不影响自有组件 */
    }
  }
  app.mount('#app');
  requestAnimationFrame(() => {
    const root = document.getElementById('app');
    const boot = document.getElementById('boot');
    if (root && root.childElementCount > 0 && boot) boot.remove();
  });
} catch (error) {
  showBootError(error);
}
