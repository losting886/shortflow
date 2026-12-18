<template>
  <div class="cfg">
    <SettingsTab standalone />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import SettingsTab from './components/SettingsTab.vue';
import { applyTheme, settings } from './lib/state';
import { rpc } from './lib/bridge';

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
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
  let host = document.documentElement.dataset.hostTheme || 'dark';
  try {
    if (window.aicode && window.aicode.context) {
      const context = await withTimeout(window.aicode.context(), 2200);
      if (context && typeof (context as { theme?: string }).theme === 'string') {
        host = (context as { theme?: string }).theme || host;
      }
    }
  } catch {
    /* 没有宿主上下文时用默认深色 */
  }
  applyTheme(host);
  try {
    const data = await withTimeout(rpc<{ state: { settings: Record<string, unknown> } }>('state.load'), 6000);
    if (data && data.state && data.state.settings) Object.assign(settings, data.state.settings);
    applyTheme(host);
  } catch {
    /* 设置页在运行时不可用时仍展示默认值 */
  }
});
</script>

<style scoped>
.cfg {
  height: 100%;
  background: var(--sf-bg);
  color: var(--sf-text);
}
</style>
