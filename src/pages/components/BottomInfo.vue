<template>
  <div class="bottom" :class="{ 'bottom--hidden': !ui.showChrome }" @pointerdown.stop>
    <!-- 进度条 -->
    <div v-if="settings.showProgress" class="scrub" @pointerdown.prevent="scrubStart">
      <div class="scrub__track">
        <div class="scrub__buffer" :style="{ width: `${flow.buffered * 100}%` }" />
        <div class="scrub__fill" :style="{ width: `${progress * 100}%` }">
          <i class="scrub__head" />
        </div>
      </div>
      <div class="scrub__time">
        <span class="num">{{ fmtTime(flow.currentTime) }}</span>
        <span class="num dim">{{ fmtTime(flow.duration || item?.duration || 0) }}</span>
      </div>
    </div>

    <!-- 作者行 -->
    <div class="author">
      <div class="author__avatar">
        <img v-if="item?.avatar" :src="item.avatar" alt="" @error="hideAvatar" />
        <span v-else>{{ (item?.author || '?').slice(0, 1) }}</span>
        <i class="author__ring" />
      </div>
      <div class="author__meta">
        <div class="author__name">
          <strong>{{ item?.author || '未知作者' }}</strong>
          <span v-if="item?.platform === 'bilibili'" class="author__badge">
            <Icon name="check" :size="9" />
          </span>
        </div>
        <div class="author__sub">
          <span>{{ item ? timeAgo(item.publishedAt || 0) : '' }}</span>
          <span v-if="settings.showStats && item" class="dot-sep">·</span>
          <span v-if="settings.showStats && item" class="num">{{ fmtCount(item.stats.view) }} 播放</span>
        </div>
      </div>
      <div class="author__tools">
        <button class="tool" :class="{ 'is-on': !flow.muted }" @click="toggleMute">
          <Icon :name="flow.muted ? 'volumeOff' : 'volumeOn'" :size="16" />
        </button>
        <button class="tool" @click="cycleRate">
          <span class="num">{{ flow.rate }}×</span>
        </button>
        <button class="tool" @click="emit('quality')">
          <span>{{ qualityLabel }}</span>
        </button>
      </div>
    </div>

    <!-- 标题 -->
    <h2 class="title" :class="{ 'is-open': expanded }" @click="expanded = !expanded">
      {{ item?.title || '还没有视频' }}
      <span v-if="item?.desc" class="title__more">{{ expanded ? '收起' : '展开' }}</span>
    </h2>
    <p v-if="expanded && item?.desc" class="desc">{{ item.desc }}</p>

    <!-- 标签与操作 -->
    <div class="tags">
      <span v-if="item" class="tag tag--plat" :style="{ '--c': platformAccent(item.platform) }">
        {{ platformName(item.platform) }}
      </span>
      <span v-if="item?.channel" class="tag tag--soft">{{ channelName }}</span>
      <span v-for="tag in (item?.tags || []).slice(0, 3)" :key="tag" class="tag tag--soft">#{{ tag }}</span>
      <span v-if="settings.showIndex && flow.items.length" class="tag tag--index num">
        {{ flow.index + 1 }} / {{ flow.items.length }}{{ flow.next ? '+' : '' }}
      </span>
    </div>

    <div class="actions">
      <button class="act" :class="{ 'is-on': flow.danmakuOn }" @click="toggleDanmaku">
        <Icon name="comment" :size="14" />
        弹幕{{ flow.danmakuOn ? '开' : '关' }}
      </button>
      <button class="act" @click="openOverlay">
        <Icon name="pip" :size="14" />
        悬浮窗
      </button>
      <button class="act" @click="emit('note')">
        <Icon name="todo" :size="14" />
        记笔记
      </button>
      <button class="act" @click="emit('save')">
        <Icon name="download" :size="14" />
        保存
      </button>
      <button class="act act--ghost" @click="emit('more')">
        <Icon name="grid" :size="14" />
        全部
      </button>
    </div>

    <div v-if="flow.notes.length" class="notes">
      <Icon name="info" :size="11" />
      <span class="ellipsis">{{ flow.notes[0] }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import Icon from './Icon.vue';
import {
  currentItem,
  flow,
  fmtCount,
  fmtTime,
  openOverlay,
  patchSettings,
  platformAccent,
  platformName,
  progress,
  saveProgress,
  seekTo,
  settings,
  timeAgo,
  toggleDanmaku,
  ui
} from '../lib/state';

const emit = defineEmits<{
  (e: 'more'): void;
  (e: 'quality'): void;
  (e: 'note'): void;
  (e: 'save'): void;
}>();

const item = currentItem;
const expanded = ref(false);

const qualityLabel = computed(() => {
  if (flow.playLoading) return '取流中';
  if (!flow.play) return '画质';
  return flow.play.label.replace('高清 ', '').replace('清晰 ', '').replace('流畅 ', '');
});

const channelName = computed(() => {
  const list = flow.channels[flow.platform] || [];
  return list.find((row) => row.id === item.value?.channel)?.name || item.value?.channel || '';
});

function hideAvatar(event: Event): void {
  (event.target as HTMLImageElement).style.display = 'none';
}

function toggleMute(): void {
  patchSettings({ muted: !flow.muted }, true);
  flow.muted = !flow.muted;
  if (flow.muted) {
    // 静音时顺便把音量归零，避免部分机型仍然外放
    const video = document.querySelector('video');
    if (video) video.volume = 1;
  }
}

function cycleRate(): void {
  const list = [1, 1.25, 1.5, 2, 0.75];
  const index = list.indexOf(flow.rate);
  const next = list[(index + 1) % list.length];
  flow.rate = next;
  patchSettings({ playbackRate: next });
}

let scrubbing = false;
let rectLeft = 0;
let rectWidth = 1;

function scrubStart(event: PointerEvent): void {
  const target = event.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  rectLeft = rect.left;
  rectWidth = rect.width;
  scrubbing = true;
  applyScrub(event.clientX);
  const move = (e: PointerEvent) => {
    if (scrubbing) applyScrub(e.clientX);
  };
  const up = () => {
    scrubbing = false;
    saveProgress(120);
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
}

function applyScrub(clientX: number): void {
  const ratio = Math.max(0, Math.min(1, (clientX - rectLeft) / rectWidth));
  const total = flow.duration || item.value?.duration || 0;
  void seekTo(ratio * total);
}
</script>

<style scoped>
.bottom {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 24;
  /* calc 里嵌 env 在旧 WebView 会整条失效，拆成两条：先给静态兜底，再叠加安全区。 */
  padding: 30px 76px 14px 14px;
  padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px));
  background: linear-gradient(to top, rgba(3, 4, 8, 0.92) 12%, rgba(3, 4, 8, 0.6) 55%, transparent);
  transition: transform var(--sf-t) var(--sf-ease), opacity var(--sf-t);
}
.bottom--hidden {
  transform: translateY(24px);
  opacity: 0;
  pointer-events: none;
}

.scrub {
  /* 加大可点区域，手指更容易按住拖动进度。 */
  padding: 8px 0 6px;
  cursor: pointer;
  touch-action: none;
}
.scrub__track {
  position: relative;
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  overflow: visible;
}
.scrub__buffer {
  position: absolute;
  top: 0; bottom: 0; left: 0;
  background: rgba(255, 255, 255, 0.24);
  border-radius: 999px;
}
.scrub__fill {
  position: absolute;
  top: 0; bottom: 0; left: 0;
  background: linear-gradient(90deg, var(--sf-flow-1), var(--sf-flow-3));
  border-radius: 999px;
}
.scrub__head {
  position: absolute;
  right: -5px;
  top: 50%;
  width: 11px;
  height: 11px;
  border-radius: 999px;
  background: #fff;
  transform: translateY(-50%) scale(0.6);
  opacity: 0;
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.18);
  transition: all var(--sf-t-fast);
}
.scrub:active .scrub__head {
  transform: translateY(-50%) scale(1);
  opacity: 1;
}
.scrub__time {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.62);
}

.author {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 4px;
}
.author__avatar {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  position: relative;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  flex: none;
}
.author__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.author__ring {
  position: absolute;
  top: -3px; right: -3px; bottom: -3px; left: -3px;
  border-radius: 999px;
  border: 1.5px solid transparent;
  border-top-color: var(--sf-flow-1);
  border-right-color: var(--sf-flow-2);
  animation: spin 6s linear infinite;
  opacity: 0.7;
}
.author__meta {
  flex: 1;
  min-width: 0;
}
.author__name {
  display: flex;
  align-items: center;
  gap: 5px;
}
.author__name strong {
  font-size: 12.5px;
  font-weight: 650;
  color: #fff;
}
.author__badge {
  width: 13px;
  height: 13px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: var(--sf-flow-1);
  color: #fff;
}
.author__sub {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 1px;
}
.dot-sep {
  opacity: 0.5;
}
.author__tools {
  display: flex;
  align-items: center;
  gap: 4px;
}
.tool {
  height: 26px;
  min-width: 26px;
  padding: 0 8px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 10px;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 600;
}
.tool.is-on {
  color: #fff;
  background: rgba(255, 255, 255, 0.16);
}

.title {
  margin: 10px 0 0;
  font-size: 15px;
  line-height: 1.4;
  font-weight: 650;
  letter-spacing: -0.01em;
  color: #fff;
  display: -webkit-box;
  /* 默认只占 1 行：长标题不会把整块内容顶到画面中央。 */
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.5);
}
.title.is-open {
  -webkit-line-clamp: 4;
}
.title__more {
  font-size: 10px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.5);
  margin-left: 6px;
}
.desc {
  margin: 6px 0 0;
  font-size: 11px;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.62);
  white-space: pre-wrap;
}

.tags {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 8px;
  overflow-x: auto;
  scrollbar-width: none;
}
.tags::-webkit-scrollbar {
  display: none;
}
.tag {
  flex: none;
  height: 19px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 9.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.tag--plat {
  background: var(--c);
  color: #0b0f17;
  font-weight: 700;
  border: 1px solid transparent;
}
.tag--soft {
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.7);
  font-weight: 500;
}
.tag--index {
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.55);
}

.actions {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 10px;
  overflow-x: auto;
  scrollbar-width: none;
}
.actions::-webkit-scrollbar {
  display: none;
}
.act {
  flex: none;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.82);
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all var(--sf-t-fast);
}
.act:active {
  background: rgba(255, 255, 255, 0.16);
}
.act.is-on {
  color: #fff;
  background: var(--sf-flow-soft);
  border-color: var(--sf-flow-1);
}
.act--ghost {
  background: transparent;
}
.notes {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 8px;
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.42);
}
</style>
