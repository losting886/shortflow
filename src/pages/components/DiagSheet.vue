<template>
  <SheetShell title="网络诊断" subtitle="每次请求的状态码与耗时" icon="terminal" max-height="86vh" @close="ui.sheet = ''">
    <template #actions>
      <button class="pill" @click="refresh"><Icon name="refresh" :size="12" /> 刷新</button>
      <button class="pill" @click="clear"><Icon name="trash" :size="12" /> 清空</button>
    </template>

    <div class="diag">
      <div v-if="!entries.length" class="empty">
        <Icon name="wifiOff" :size="22" />
        <p>还没有请求记录</p>
        <span>去刷一个视频，再回来看。</span>
      </div>

      <div v-for="entry in entries" :key="`${entry.at}-${entry.url}`" class="entry">
        <div class="entry__head">
          <span class="entry__status" :class="statusClass(entry.status)">{{ entry.status || 'ERR' }}</span>
          <span class="entry__method">{{ entry.method }}</span>
          <span class="entry__ms num">{{ entry.ms }}ms</span>
          <span class="entry__size num">{{ formatBytes(entry.bytes) }}</span>
        </div>
        <p class="entry__url">{{ shortUrl(entry.url) }}</p>
        <p v-if="entry.error" class="entry__err">{{ entry.error }}</p>
        <div class="entry__foot">
          <span class="entry__plat">{{ entry.platform }}</span>
          <span class="entry__time">{{ time(entry.at) }}</span>
        </div>
      </div>

      <div class="tips">
        <p class="tips__title">常见状态码</p>
        <div class="tips__row"><span class="entry__status is-ok">200</span><span>正常</span></div>
        <div class="tips__row"><span class="entry__status is-warn">302</span><span>重定向（插件会手动跟随）</span></div>
        <div class="tips__row"><span class="entry__status is-warn">412</span><span>被风控，需要登录或换网络</span></div>
        <div class="tips__row"><span class="entry__status is-err">403</span><span>直链过期，点「刷新取流」</span></div>
      </div>
    </div>
  </SheetShell>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import SheetShell from './SheetShell.vue';
import Icon from './Icon.vue';
import { ui } from '../lib/state';
import { rpc } from '../lib/bridge';

interface Entry {
  at: number;
  platform: string;
  method: string;
  url: string;
  status: number;
  ms: number;
  bytes: number;
  error?: string;
}

const entries = ref<Entry[]>([]);

async function refresh(): Promise<void> {
  try {
    const result = await rpc<{ entries: Entry[] }>('diag.list');
    entries.value = result.entries;
  } catch {
    entries.value = [];
  }
}

async function clear(): Promise<void> {
  await rpc('diag.clear').catch(() => undefined);
  entries.value = [];
}

function statusClass(status: number): string {
  if (!status) return 'is-err';
  if (status < 300) return 'is-ok';
  if (status < 400) return 'is-warn';
  return 'is-err';
}

function shortUrl(url: string): string {
  const match = /^https?:\/\/([^/]+)(\/[^?]*)?/.exec(url);
  if (!match) return url.slice(0, 60);
  return `${match[1]}${match[2] || ''}${url.includes('?') ? '?…' : ''}`;
}

function formatBytes(bytes: number): string {
  if (!bytes) return '0';
  if (bytes > 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)}M`;
  if (bytes > 1024) return `${Math.round(bytes / 1024)}K`;
  return `${bytes}B`;
}

function time(at: number): string {
  const date = new Date(at);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(
    date.getSeconds()
  ).padStart(2, '0')}`;
}

onMounted(() => void refresh());
</script>

<style scoped>
.diag {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 8px;
}
.entry {
  padding: 9px 10px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--sf-line);
}
.entry__head {
  display: flex;
  align-items: center;
  gap: 7px;
}
.entry__status {
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 5px;
  font-variant-numeric: tabular-nums;
}
.entry__status.is-ok {
  background: rgba(52, 211, 153, 0.16);
  color: #6ee7b7;
}
.entry__status.is-warn {
  background: rgba(251, 191, 36, 0.16);
  color: #fcd34d;
}
.entry__status.is-err {
  background: rgba(248, 113, 113, 0.16);
  color: #fca5a5;
}
.entry__method {
  font-size: 9px;
  letter-spacing: 0.08em;
  color: var(--sf-text-3);
}
.entry__ms,
.entry__size {
  font-size: 9px;
  color: var(--sf-text-3);
  margin-left: auto;
}
.entry__size {
  margin-left: 0;
}
.entry__url {
  margin: 5px 0 0;
  font-family: var(--aicode-font-mono, monospace);
  font-size: 9.5px;
  color: var(--sf-text-2);
  word-break: break-all;
  line-height: 1.45;
}
.entry__err {
  margin: 4px 0 0;
  font-size: 9.5px;
  color: #fca5a5;
  line-height: 1.45;
}
.entry__foot {
  display: flex;
  gap: 8px;
  margin-top: 5px;
  font-size: 8.5px;
  color: var(--sf-text-3);
}
.entry__plat {
  padding: 0 5px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.06);
}

.tips {
  margin-top: 6px;
  padding: 10px;
  border-radius: 11px;
  border: 1px dashed var(--sf-line-2);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.tips__title {
  margin: 0 0 2px;
  font-size: 9.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--sf-text-3);
}
.tips__row {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 9.5px;
  color: var(--sf-text-3);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 40px 16px;
  color: var(--sf-text-3);
  text-align: center;
}
.empty p {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--sf-text-2);
}
.empty span {
  font-size: 10px;
}
</style>
