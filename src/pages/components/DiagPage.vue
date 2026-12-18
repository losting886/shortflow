<template>
  <div class="page">
    <PageHeader title="网络诊断" :subtitle="`${flow.diag.entries.length} 条请求记录`" @back="backPage">
      <button class="ph-pill" @click="refresh"><Icon name="refresh" :size="12" /> 刷新</button>
      <button class="ph-pill" @click="clearAll"><Icon name="trash" :size="12" /> 清空</button>
    </PageHeader>

    <div class="page__scroll">
      <div v-if="!flow.diag.entries.length" class="empty">
        <span class="empty__icon"><Icon name="wifiOff" :size="22" /></span>
        <strong>还没有请求记录</strong>
        <p>去首页刷一个视频再回来看。</p>
      </div>

      <div v-for="(entry, index) in flow.diag.entries" :key="index" class="entry">
        <div class="entry__head">
          <span class="status" :class="statusClass(Number(entry.status || 0))">{{ entry.status || 'ERR' }}</span>
          <span class="method">{{ entry.method }}</span>
          <span class="ms num">{{ entry.ms }}ms</span>
          <span class="size num">{{ formatBytes(Number(entry.bytes || 0)) }}</span>
        </div>
        <p class="url">{{ shortUrl(String(entry.url || '')) }}</p>
        <p v-if="entry.error" class="err">{{ entry.error }}</p>
      </div>

      <div class="tips">
        <p class="tips__title">常见状态码</p>
        <div><span class="status is-ok">200</span> 正常</div>
        <div><span class="status is-warn">302</span> 重定向（插件会手动跟随）</div>
        <div><span class="status is-warn">412</span> 被风控，需要登录或换网络</div>
        <div><span class="status is-err">403</span> 直链过期，回到视频页重新取流</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import PageHeader from './PageHeader.vue';
import Icon from './Icon.vue';
import { backPage, flow, loadDiag, pushToast, rpc } from '../lib/state';

function refresh(): void {
  void loadDiag();
}
async function clearAll(): Promise<void> {
  await rpc('diag.clear').catch(() => undefined);
  await loadDiag();
  pushToast('诊断记录已清空', 'ok');
}
function statusClass(status: number): string {
  if (!status) return 'is-err';
  if (status < 300) return 'is-ok';
  if (status < 400) return 'is-warn';
  return 'is-err';
}
function shortUrl(url: string): string {
  const m = /^https?:\/\/([^/]+)(\/[^?]*)?/.exec(url);
  if (!m) return url.slice(0, 70);
  return `${m[1]}${m[2] || ''}${url.includes('?') ? '?…' : ''}`;
}
function formatBytes(bytes: number): string {
  if (!bytes) return '0';
  if (bytes > 1048576) return `${(bytes / 1048576).toFixed(1)}M`;
  if (bytes > 1024) return `${Math.round(bytes / 1024)}K`;
  return `${bytes}B`;
}

onMounted(() => void loadDiag());
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--sf-bg);
  color: var(--sf-text);
}
.ph-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 30px;
  padding: 0 9px;
  border-radius: 999px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-2);
  font-size: 10.5px;
}
.page__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 12px 12px calc(env(safe-area-inset-bottom, 0px) + 24px);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 44px 16px;
  color: var(--sf-text-3);
  font-size: 11px;
}
.empty__icon {
  width: 46px;
  height: 46px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: var(--sf-card-2);
}
.empty strong {
  font-size: 13px;
  color: var(--sf-text);
}
.empty p {
  margin: 0;
}
.entry {
  padding: 9px 10px;
  border-radius: 11px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
}
.entry__head {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 10px;
}
.status {
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 5px;
  font-variant-numeric: tabular-nums;
}
.status.is-ok {
  background: rgba(52, 211, 153, 0.16);
  color: #0f9d6b;
}
.status.is-warn {
  background: rgba(251, 191, 36, 0.18);
  color: #b7791f;
}
.status.is-err {
  background: rgba(248, 113, 113, 0.16);
  color: #d9534f;
}
.method {
  font-weight: 700;
  color: var(--sf-text-2);
}
.ms,
.size {
  color: var(--sf-text-3);
  margin-left: auto;
}
.size {
  margin-left: 0;
}
.url {
  margin: 5px 0 0;
  font-size: 10px;
  line-height: 1.45;
  color: var(--sf-text-2);
  word-break: break-all;
  font-family: ui-monospace, monospace;
}
.err {
  margin: 4px 0 0;
  font-size: 10px;
  color: var(--sf-err);
  word-break: break-all;
}
.tips {
  margin-top: 6px;
  padding: 11px 12px;
  border-radius: 12px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 10.5px;
  color: var(--sf-text-2);
}
.tips__title {
  margin: 0 0 2px;
  font-size: 11px;
  font-weight: 650;
  color: var(--sf-text);
}
.tips div {
  display: flex;
  align-items: center;
  gap: 7px;
}
</style>
