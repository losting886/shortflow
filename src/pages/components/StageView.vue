<template>
  <div class="stage" @wheel.prevent="onWheel">
    <div
      v-if="settings.ambientGlow && item?.cover"
      class="ambient"
      :style="{ backgroundImage: `url('${item.cover}')` }"
    />
    <div class="veil" />

    <transition name="swap">
      <div
        :key="item ? `${item.platform}:${item.id}` : 'empty'"
        class="frame"
        :class="[frameClass, { 'is-dragging': dragging }]"
        :style="{ transform: dragY ? `translate3d(0, ${dragY}px, 0)` : undefined }"
      >
        <img v-if="item?.cover" class="poster" :src="item.cover" alt="" @error="posterFailed = true" />
        <div v-if="item?.cover" class="poster-veil" />
        <video
          :ref="setVideo"
          class="video"
          :poster="item?.cover || undefined"
          playsinline
          webkit-playsinline
          preload="auto"
          :muted="flow.muted"
          :loop="settings.loop"
          :src="currentSrc || undefined"
          :class="{ 'is-ready': ready }"
          @loadedmetadata="onMeta"
          @timeupdate="onTime"
          @progress="onProgress"
          @play="onPlay"
          @pause="onPause"
          @waiting="flow.waiting = true"
          @playing="onPlaying"
          @ended="onEnded"
          @error="onError"
        />
        <div v-if="!flow.playing && !flow.playLoading && !flow.playError" class="poster-hint">
          <span class="poster-hint__play"><Icon name="play" :size="26" /></span>
          <span class="poster-hint__text">{{ flow.play ? '点击播放' : settings.autoplay ? '正在取流…' : '点击播放' }}</span>
        </div>
      </div>
    </transition>

    <DanmakuLayer v-if="flow.danmakuOn && flow.danmaku.length" />

    <div
      class="hit"
      @touchstart.passive="onDown"
      @touchmove.prevent="onMove"
      @touchend="onUp"
      @touchcancel="onUp"
      @mousedown="onDownMouse"
    >
      <div class="zone zone--l" />
      <div class="zone zone--c" />
      <div class="zone zone--r" />
    </div>

    <transition name="flash">
      <div v-if="ui.gestureFlash" class="flash" :class="`flash--${ui.gestureFlash}`">
        <div class="flash__disc">
          <Icon :name="flashIcon" :size="34" />
          <span v-if="ui.gestureFlash === 'speed'" class="flash__text">2× 快进中</span>
          <span v-else-if="ui.gestureFlash === 'like'" class="flash__text">已点赞</span>
        </div>
      </div>
    </transition>

    <div v-if="flow.playLoading" class="center-state">
      <div class="loader">
        <span class="loader__ring" />
        <span class="loader__ring loader__ring--b" />
      </div>
      <p class="center-state__text">正在取流…</p>
      <p class="center-state__sub">{{ item?.title }}</p>
    </div>

    <div v-else-if="flow.playError" class="center-state center-state--card">
      <div class="err-badge"><Icon name="alert" :size="18" /></div>
      <p class="center-state__title">这个视频播不了</p>
      <p class="center-state__text">{{ flow.playError }}</p>
      <div class="center-state__actions">
        <button class="btn-ghost" @click="retry">重试</button>
        <button class="btn-primary" @click="skip">换一个</button>
      </div>
    </div>

    <div v-else-if="!flow.items.length && !flow.loading" class="center-state center-state--card">
      <div class="err-badge"><Icon name="film" :size="18" /></div>
      <p class="center-state__title">这个频道还没内容</p>
      <p class="center-state__text">{{ flow.notes[0] || flow.error || '换一个频道，或粘贴一个视频链接。' }}</p>
      <div class="center-state__actions">
        <button class="btn-ghost" @click="emit('paste')">粘贴链接</button>
        <button class="btn-primary" @click="retry">重新加载</button>
      </div>
    </div>

    <transition name="fade">
      <div v-if="flow.resumeHint" class="resume-pill glass">
        <Icon name="replay" :size="14" />
        <span>{{ flow.resumeHint }}</span>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import Icon from './Icon.vue';
import DanmakuLayer from './DanmakuLayer.vue';
import {
  currentItem,
  flash,
  flow,
  nextVideo,
  playCurrent,
  prevVideo,
  saveProgress,
  seekBy,
  selectIndex,
  settings,
  toggleLike,
  togglePlay,
  ui,
  videoEl
} from '../lib/state';

const emit = defineEmits<{ (e: 'paste'): void }>();

const item = currentItem;
const dragY = ref(0);
const dragging = ref(false);
const ready = ref(false);
const posterFailed = ref(false);

const frameClass = computed(() => ({
  'frame--portrait': item.value?.shape === 'portrait',
  'frame--square': item.value?.shape === 'square',
  'frame--wide': !item.value || item.value.shape === 'landscape'
}));

const flashIcon = computed(() => {
  if (ui.gestureFlash === 'play') return 'play';
  if (ui.gestureFlash === 'pause') return 'pause';
  if (ui.gestureFlash === 'like') return 'heartFill';
  if (ui.gestureFlash === 'speed') return 'bolt';
  return ui.gestureFlash === 'seek-f' ? 'chevronRight' : 'chevronLeft';
});

function setVideo(el: unknown): void {
  videoEl.value = (el as HTMLVideoElement) || null;
}

function onMeta(): void {
  const video = videoEl.value;
  if (!video) return;
  flow.duration = video.duration || item.value?.duration || 0;
  if (flow.pendingSeek > 0) {
    try {
      video.currentTime = Math.min(flow.pendingSeek, Math.max(0, video.duration - 0.4));
    } catch {
      /* ignore */
    }
    flow.pendingSeek = 0;
  }
  if (settings.autoplay) void video.play().catch(() => undefined);
}

function onTime(): void {
  const video = videoEl.value;
  if (!video) return;
  flow.currentTime = video.currentTime;
  if (video.duration && Number.isFinite(video.duration)) flow.duration = video.duration;
  flow.watchedSeconds += 0.25;
  if (Math.floor(video.currentTime) % 5 === 0) saveProgress(400);
}

function onProgress(): void {
  const video = videoEl.value;
  if (!video || !video.buffered.length || !video.duration) return;
  flow.buffered = video.buffered.end(video.buffered.length - 1) / video.duration;
}

function onPlay(): void {
  flow.playing = true;
  flow.waiting = false;
}

function onPause(): void {
  flow.playing = false;
  saveProgress(200);
}

function onPlaying(): void {
  flow.waiting = false;
  flow.playing = true;
  ready.value = true;
}

function onEnded(): void {
  if (settings.loop) {
    const video = videoEl.value;
    if (video) {
      video.currentTime = 0;
      void video.play().catch(() => undefined);
    }
    return;
  }
  if (settings.autoNext) nextVideo();
}

let autoSkips = 0;

/**
 * 直链可能失效：B 站返回的 CDN 主机对 WebView 常 403，
 * 进程侧已为同一分片生成多个主机备选地址（play.backups）。
 * 这里按顺序换一个再试，全部试完才判失败。
 */
const srcIndex = ref(0);
const currentSrc = computed(() => {
  const play = flow.play;
  if (!play) return '';
  const list = [play.url, ...(play.backups || [])].filter(Boolean);
  return list[Math.min(srcIndex.value, list.length - 1)] || '';
});

function tryNextSource(): boolean {
  const play = flow.play;
  if (!play) return false;
  const total = 1 + (play.backups?.length || 0);
  if (srcIndex.value + 1 >= total) return false;
  srcIndex.value += 1;
  ready.value = false;
  return true;
}

function onError(): void {
  if (!flow.play) return;
  const video = videoEl.value;
  // 已经出过画就说明能播，忽略临时抖动。
  if (video && (video.currentTime > 0 || video.readyState >= 3)) return;
  // 先换备选地址。
  if (tryNextSource()) return;
  flow.playError = '视频源加载失败，可能是直链过期或被限制。';
  maybeAutoSkip();
}

function maybeAutoSkip(): void {
  if (!settings.autoNext || autoSkips >= 2) return;
  autoSkips += 1;
  window.setTimeout(() => {
    if (flow.playError) {
      flow.playError = '';
      nextVideo();
    }
  }, 900);
}

function retry(): void {
  flow.playError = '';
  void playCurrent(true);
}

function skip(): void {
  flow.playError = '';
  nextVideo();
}

/* ── 手势 ── */

let startX = 0;
let startY = 0;
let startAt = 0;
let moved = false;
let swiped = false;
let longActive = false;
let longTimer: number | null = null;
let tapCount = 0;
let tapTimer: number | null = null;
let lastRate = 1;

function begin(x: number, y: number): void {
  startX = x;
  startY = y;
  startAt = Date.now();
  moved = false;
  swiped = false;
  longActive = false;
  dragging.value = true;
  if (longTimer) window.clearTimeout(longTimer);
  if (settings.gestureLongPressSpeed) {
    longTimer = window.setTimeout(() => {
      if (moved || swiped) return;
      const video = videoEl.value;
      if (!video || video.paused) return;
      longActive = true;
      lastRate = video.playbackRate;
      video.playbackRate = 2;
      flash('speed');
    }, 380);
  }
}

function move(x: number, y: number): void {
  const dx = x - startX;
  const dy = y - startY;
  if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
  if (longActive) return;
  if (!settings.gestureSwipe) return;
  if (!swiped && Math.abs(dy) > Math.max(46, settings.swipeThreshold)) {
    swiped = true;
    dragY.value = dy > 0 ? Math.min(120, dy * 0.4) : Math.max(-120, dy * 0.4);
  } else if (Math.abs(dy) > 6) {
    dragY.value = Math.max(-120, Math.min(120, dy * 0.28));
  }
}

function end(x: number, y: number): void {
  dragging.value = false;
  if (longTimer) window.clearTimeout(longTimer);
  const dy = y - startY;
  const dx = x - startX;
  const dt = Date.now() - startAt;

  if (longActive) {
    longActive = false;
    const video = videoEl.value;
    if (video) video.playbackRate = lastRate;
    dragY.value = 0;
    return;
  }

  if (swiped) {
    dragY.value = 0;
    if (dy < 0) nextVideo();
    else prevVideo();
    return;
  }

  dragY.value = 0;
  if (moved || dt > 320) return;

  const width = window.innerWidth;
  const ratio = x / width;
  if (ratio < 0.26) {
    if (settings.gestureSideSeek) seekBy(-settings.seekStep);
    return;
  }
  if (ratio > 0.74) {
    if (settings.gestureSideSeek) seekBy(settings.seekStep);
    return;
  }

  tapCount += 1;
  if (tapTimer) window.clearTimeout(tapTimer);
  tapTimer = window.setTimeout(() => {
    if (tapCount === 1) {
      void togglePlay();
      flash(flow.playing ? 'pause' : 'play');
    } else if (tapCount >= 2 && settings.gestureDoubleTapLike) {
      void toggleLike();
    }
    tapCount = 0;
  }, 240);
  if (tapCount === 1 && dx === 0) flash(flow.playing ? 'pause' : 'play');
}

function onDown(event: TouchEvent): void {
  const touch = event.touches[0];
  if (!touch) return;
  begin(touch.clientX, touch.clientY);
}

function onDownMouse(event: MouseEvent): void {
  begin(event.clientX, event.clientY);
  const up = (e: MouseEvent) => {
    end(e.clientX, e.clientY);
    window.removeEventListener('mouseup', up);
  };
  window.addEventListener('mouseup', up);
}

function onMove(event: TouchEvent): void {
  const touch = event.touches[0];
  if (!touch) return;
  move(touch.clientX, touch.clientY);
}

function onUp(event: TouchEvent): void {
  const touch = event.changedTouches[0];
  if (!touch) return;
  end(touch.clientX, touch.clientY);
}

let wheelAt = 0;
function onWheel(event: WheelEvent): void {
  const now = Date.now();
  if (now - wheelAt < 720) return;
  if (Math.abs(event.deltaY) < 12) return;
  wheelAt = now;
  if (event.deltaY > 0) nextVideo();
  else prevVideo();
}

watch(
  () => settings.muted,
  (value) => {
    if (videoEl.value) videoEl.value.muted = value;
  }
);

watch(
  () => settings.playbackRate,
  (value) => {
    if (videoEl.value) videoEl.value.playbackRate = value;
    flow.rate = value;
  }
);

watch(
  () => flow.playError,
  (value) => {
    if (!value) {
      autoSkips = 0;
      return;
    }
    if (/取不到|播不了|BILI_PLAY|没有可直链|源加载失败/.test(value)) maybeAutoSkip();
  }
);

watch(
  () => flow.play?.url,
  async (url) => {
    srcIndex.value = 0;
    ready.value = false;
    posterFailed.value = false;
    if (!url) return;
    const video = videoEl.value;
    if (!video) return;
    video.muted = flow.muted;
    video.playbackRate = settings.playbackRate;
    if (settings.autoplay) {
      await new Promise((resolve) => window.setTimeout(resolve, 60));
      void video.play().catch(() => {
        /* 需要用户手势，点击即可播放 */
      });
    }
  }
);

onBeforeUnmount(() => {
  if (longTimer) window.clearTimeout(longTimer);
  if (tapTimer) window.clearTimeout(tapTimer);
});

defineExpose({ retry, skip });
</script>

<style scoped>
.stage {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  overflow: hidden;
  background: #05060a;
  isolation: isolate;
}

.ambient {
  position: absolute;
  top: -22%; right: -22%; bottom: -22%; left: -22%;
  background-size: cover;
  background-position: center;
  filter: blur(44px) saturate(180%) brightness(0.52);
  transform: scale(1.18);
  opacity: 0.72;
  transition: opacity var(--sf-t-slow) var(--sf-ease);
}

.veil {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  background:
    radial-gradient(120% 70% at 50% 0%, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.55) 70%),
    linear-gradient(180deg, rgba(3, 4, 8, 0.72) 0%, rgba(3, 4, 8, 0.08) 26%, rgba(3, 4, 8, 0.12) 62%, rgba(3, 4, 8, 0.86) 100%);
  pointer-events: none;
}

.frame {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--sf-t) var(--sf-ease);
}
.frame.is-dragging {
  transition: none;
}
.frame--wide {
  padding: 58px 12px 172px;
}
.frame--square {
  padding: 54px 10px 168px;
}

.poster {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: blur(1px) brightness(0.82);
  transform: scale(1.02);
  z-index: 0;
}
.frame--portrait .poster {
  object-fit: cover;
  filter: blur(2px) brightness(0.72);
  transform: scale(1.06);
}
.poster-veil {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  background: radial-gradient(80% 60% at 50% 45%, rgba(4, 5, 9, 0.1), rgba(4, 5, 9, 0.55));
  pointer-events: none;
}

.video {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: transparent;
  opacity: 0;
  transition: opacity 320ms var(--sf-ease);
}
.video.is-ready {
  opacity: 1;
}
.frame--portrait .video {
  object-fit: cover;
}
.frame--square .video {
  object-fit: contain;
  border-radius: calc(var(--sf-r-lg) * var(--sf-rs));
  box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.9);
}
.frame--wide .video {
  border-radius: calc(var(--sf-r-md) * var(--sf-rs));
  box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.9);
  max-height: 100%;
}

.poster-hint {
  z-index: 3;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  pointer-events: none;
}
.poster-hint__play {
  width: 58px;
  height: 58px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  padding-left: 3px;
  color: #fff;
  background: rgba(12, 14, 20, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.24);
  backdrop-filter: blur(10px);
  box-shadow: 0 16px 40px -16px rgba(0, 0, 0, 0.9);
}
.poster-hint__text {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.62);
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.3);
}

.hit {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  display: flex;
  z-index: 3;
}
.zone {
  height: 100%;
}
.zone--l,
.zone--r {
  flex: 0 0 26%;
}
.zone--c {
  flex: 1;
}

.flash {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
  z-index: 5;
}
.flash__disc {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 20px;
  border-radius: 999px;
  background: rgba(8, 10, 16, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #fff;
  backdrop-filter: blur(8px);
  animation: burst 520ms var(--sf-spring);
}
.flash--like .flash__disc {
  color: #ff6b93;
  background: rgba(255, 60, 110, 0.16);
  border-color: rgba(255, 107, 147, 0.4);
}
.flash__text {
  font-size: 13px;
  font-weight: 600;
}
@keyframes burst {
  0% {
    transform: scale(0.6);
    opacity: 0;
  }
  40% {
    transform: scale(1.08);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
.flash-enter-active,
.flash-leave-active {
  transition: opacity 200ms;
}
.flash-leave-to {
  opacity: 0;
}

.center-state {
  position: absolute;
  right: 0;
  left: 0;
  /* 固定在底部信息栏上方，永远不会被顶部的 AI 面板压住 */
  bottom: 188px;
  top: auto;
  transform: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  z-index: 6;
  color: rgba(255, 255, 255, 0.9);
  text-align: center;
  padding: 0 24px;
}
.center-state--card {
  top: auto;
  padding: 22px;
  margin: 0 22px;
  border-radius: var(--sf-r-lg);
  background: rgba(12, 14, 22, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 30px 80px -30px #000;
  backdrop-filter: blur(18px);
}
.center-state__title {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
}
.center-state__text {
  margin: 0;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  max-width: 280px;
  line-height: 1.5;
}
.center-state__sub {
  margin: 0;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.36);
  max-width: 260px;
}
.center-state__actions {
  display: flex;
  gap: 10px;
  margin-top: 6px;
}
.err-badge {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: rgba(248, 113, 113, 0.16);
  color: #fca5a5;
}

.loader {
  width: 42px;
  height: 42px;
  position: relative;
}
.loader__ring {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  border-radius: 999px;
  border: 2px solid transparent;
  border-top-color: var(--sf-flow-1);
  border-right-color: var(--sf-flow-2);
  animation: spin 800ms linear infinite;
}
.loader__ring--b {
  top: 8px; right: 8px; bottom: 8px; left: 8px;
  border-top-color: rgba(255, 255, 255, 0.5);
  animation-duration: 1200ms;
  animation-direction: reverse;
}

.resume-pill {
  position: absolute;
  left: 50%;
  bottom: 196px;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.9);
  z-index: 7;
  animation: fadeUp 320ms var(--sf-ease) both;
}

.swap-enter-active {
  transition: opacity 260ms var(--sf-ease), transform 420ms var(--sf-ease);
}
.swap-leave-active {
  transition: opacity 180ms var(--sf-ease), transform 300ms var(--sf-ease);
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
}
.swap-enter-from {
  opacity: 0;
  transform: scale(1.04);
}
.swap-leave-to {
  opacity: 0;
  transform: scale(0.97);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 240ms;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
