<template>
  <div class="page">
    <PageHeader title="播放设置与更多" :subtitle="item ? item.title.slice(0, 30) : ''" @back="backPage" />
    <div class="page__scroll">
      <section v-if="!item" class="empty-card">
        <Icon name="film" :size="22" />
        <strong>当前没有视频</strong>
      </section>
      <template v-else>
        <section class="target">
          <div class="target__cover">
            <img v-if="item.cover" :src="item.cover" alt="" />
            <span v-if="item.duration" class="target__dur num">{{ fmtTime(item.duration) }}</span>
          </div>
          <div class="target__text">
            <strong class="clamp-2">{{ item.title }}</strong>
            <span>{{ item.author }} · {{ fmtCount(item.stats.view) }} 播放</span>
          </div>
        </section>

        <section class="card">
          <div class="card__label"><Icon name="quality" :size="14" /><span>画质</span></div>
          <div class="seg">
            <button v-for="q in qualities" :key="q.value" :class="{ 'is-on': settings.quality === q.value }" @click="setQuality(q.value)">
              {{ q.label }}
            </button>
          </div>
          <p class="hint">游客最高 480P，登录后 720P；直链约 25 分钟过期。</p>
        </section>

        <section class="card">
          <div class="card__label"><Icon name="speed" :size="14" /><span>倍速（沉浸播放页）</span></div>
          <div class="seg">
            <button v-for="r in rates" :key="r" :class="{ 'is-on': settings.playbackRate === r }" @click="setRate(r)">{{ r }}×</button>
          </div>
        </section>

        <section class="grid">
          <button class="cell" :class="{ 'is-on': flow.overlayOpen }" @click="overlay">
            <Icon :name="flow.overlayOpen ? 'minimize' : 'pip'" :size="18" />
            <span>{{ flow.overlayOpen ? '关闭悬浮窗' : '悬浮窗播放' }}</span>
          </button>
          <button class="cell" @click="save"><Icon name="download" :size="18" /><span>保存到工作区</span></button>
          <button class="cell" @click="copy"><Icon name="link" :size="18" /><span>复制链接</span></button>
          <button class="cell" @click="openBrowser"><Icon name="external" :size="18" /><span>浏览器打开</span></button>
          <button class="cell" @click="note"><Icon name="todo" :size="18" /><span>记一条笔记</span></button>
          <button class="cell" @click="diag"><Icon name="terminal" :size="18" /><span>网络诊断</span></button>
          <button class="cell" :class="{ 'is-on': settings.loop }" @click="toggle('loop')">
            <Icon name="replay" :size="18" /><span>单集循环</span>
          </button>
          <button class="cell" :class="{ 'is-on': settings.autoNext }" @click="toggle('autoNext')">
            <Icon name="chevronRight" :size="18" /><span>自动连播</span>
          </button>
          <button class="cell" @click="immersive">
            <Icon name="tv" :size="18" /><span>沉浸播放</span>
          </button>
          <button class="cell" @click="shareAuthor"><Icon name="user" :size="18" /><span>看 UP 主</span></button>
        </section>

        <section class="card meta">
          <div><span>视频号</span><strong class="num">{{ item.id }}</strong></div>
          <div v-if="item.tname"><span>分区</span><strong>{{ item.tname }}</strong></div>
          <div v-if="play"><span>当前画质</span><strong>{{ play.label }} · {{ play.guest ? '游客' : '已登录' }}</strong></div>
          <div><span>悬浮窗</span><strong>{{ flow.overlayOpen ? '已开启' : '未开启' }}</strong></div>
        </section>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import PageHeader from './PageHeader.vue';
import Icon from './Icon.vue';
import type { FeedItem } from '../../lib/types';
import {
  actShare,
  backPage,
  currentItem,
  doSearch,
  flow,
  fmtCount,
  fmtTime,
  openPage,
  openPlayer,
  patchSettings,
  pushError,
  pushToast,
  refreshOverlayStatus,
  saveCurrentVideo,
  setQuality,
  setView,
  settings,
  toggleOverlay
} from '../lib/state';

const props = defineProps<{ route?: { item?: FeedItem } }>();

const item = computed<FeedItem | null>(() => props.route?.item || currentItem.value || null);
const play = computed(() => flow.player.play);

const qualities: Array<{ label: string; value: typeof settings.quality }> = [
  { label: '自动', value: 'auto' },
  { label: '省流', value: 'low' },
  { label: '标准', value: 'std' },
  { label: '高清', value: 'high' }
];
const rates = [0.75, 1, 1.25, 1.5, 2];

function setRate(rate: number): void {
  patchSettings({ playbackRate: rate }, true);
  pushToast(`默认倍速 ${rate}×`, 'ok');
}

async function overlay(): Promise<void> {
  await toggleOverlay();
}

async function save(): Promise<void> {
  if (!item.value) return;
  await saveCurrentVideo(item.value);
}

async function copy(): Promise<void> {
  if (!item.value) return;
  try {
    await actShare(item.value);
    pushToast('链接已复制', 'ok');
  } catch (error) {
    pushError(error);
  }
}

async function openBrowser(): Promise<void> {
  if (!item.value) return;
  await window.aicode.ui.openUrl(item.value.pageUrl).catch(() => pushToast('打开失败', 'error'));
}

function note(): void {
  if (!item.value) return;
  openPage('note', { item: item.value, position: flow.player.currentTime || 0 });
}

function diag(): void {
  openPage('diag');
}

function toggle(key: 'loop' | 'autoNext'): void {
  patchSettings({ [key]: !settings[key] } as never, true);
  pushToast(`${key === 'loop' ? '单集循环' : '自动连播'}已${settings[key] ? '开启' : '关闭'}`, 'ok');
}

function immersive(): void {
  if (!item.value) return;
  openPlayer([item.value], 0, flow.player.from || 'home', flow.player.currentTime || 0);
}

function shareAuthor(): void {
  if (!item.value) return;
  const author = item.value.author;
  if (!author) return;
  setView('search');
  flow.search.keyword = author;
  void doSearch(author);
}
onMounted(() => {
  void refreshOverlayStatus();
});
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--sf-bg);
  color: var(--sf-text);
}
.page__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 12px 12px calc(env(safe-area-inset-bottom, 0px) + 24px);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.empty-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 40px 16px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-2);
}
.target {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 10px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
}
.target__cover {
  position: relative;
  width: 96px;
  height: 56px;
  border-radius: 8px;
  overflow: hidden;
  background: var(--sf-card-2);
  flex: none;
}
.target__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.target__dur {
  position: absolute;
  right: 4px;
  bottom: 4px;
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.65);
  color: #fff;
  font-size: 8.5px;
}
.target__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.target__text strong {
  font-size: 12.5px;
  line-height: 1.4;
}
.target__text span {
  font-size: 10px;
  color: var(--sf-text-3);
}
.card {
  padding: 12px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.card__label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--sf-text);
}
.card__label svg {
  color: var(--sf-flow-1);
}
.seg {
  display: flex;
  gap: 3px;
  padding: 3px;
  border-radius: 10px;
  background: var(--sf-card-2);
}
.seg button {
  flex: 1;
  height: 30px;
  border-radius: 8px;
  font-size: 11px;
  color: var(--sf-text-2);
}
.seg button.is-on {
  background: var(--sf-text);
  color: var(--sf-bg);
  font-weight: 650;
}
.hint {
  margin: 0;
  font-size: 10px;
  color: var(--sf-text-3);
  line-height: 1.5;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 76px;
  padding: 10px 4px;
  border-radius: 12px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-2);
  font-size: 10.5px;
}
.cell span {
  text-align: center;
  line-height: 1.3;
}
.cell.is-on {
  border-color: var(--sf-flow-1);
  color: var(--sf-flow-1);
  background: var(--sf-flow-soft);
}
.cell:active {
  transform: scale(0.97);
}
.meta {
  gap: 0;
}
.meta div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 0;
  border-top: 1px solid var(--sf-line);
  font-size: 11px;
}
.meta div:first-child {
  border-top: none;
  padding-top: 0;
}
.meta div:last-child {
  padding-bottom: 0;
}
.meta span {
  color: var(--sf-text-3);
}
.meta strong {
  font-weight: 550;
  color: var(--sf-text);
  text-align: right;
  word-break: break-all;
}
</style>
