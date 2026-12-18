<template>
  <div class="player" :class="{ 'is-immersive': !p.showChrome }">
    <!-- 舞台 -->
    <div class="stage" @wheel.prevent="onWheel">
      <div v-if="settings.ambientGlow && item?.cover" class="ambient" :style="{ backgroundImage: `url('${item.cover}')` }" />
      <div class="veil" />

      <transition name="swap">
        <div
          :key="item ? item.id : 'empty'"
          class="frame"
          :class="[frameClass, { 'is-dragging': dragging }]"
          :style="{ transform: dragY ? `translate3d(0, ${dragY}px, 0)` : undefined }"
        >
          <img v-if="item?.cover" class="poster" :src="item.cover" alt="" />
          <div v-if="item?.cover" class="poster-veil" />
          <video
            :ref="setVideo"
            class="video"
            :class="{ 'is-ready': ready }"
            :poster="item?.cover || undefined"
            :src="p.play?.url || undefined"
            playsinline
            webkit-playsinline
            preload="auto"
            :muted="p.muted"
            :loop="settings.loop"
            @loadedmetadata="onMeta"
            @timeupdate="onTime"
            @progress="onProgress"
            @play="p.playing = true"
            @pause="onPause"
            @waiting="p.waiting = true"
            @playing="onPlaying"
            @ended="onEnded"
            @error="onError"
          />
          <div v-if="!p.playing && !p.playLoading && !p.playError" class="hint">
            <span class="hint__play"><Icon name="play" :size="26" /></span>
            <span class="hint__text">{{ p.play ? '点击播放' : settings.autoplay ? '正在取流…' : '点击播放' }}</span>
          </div>
        </div>
      </transition>

      <DanmakuLayer v-if="p.danmakuOn && p.danmaku.length" :items="p.danmaku" :video="videoEl" />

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
        <div v-if="p.gestureFlash" class="flash" :class="`flash--${p.gestureFlash}`">
          <div class="flash__disc">
            <Icon :name="flashIcon" :size="30" />
            <span v-if="p.gestureFlash === 'speed'" class="flash__text">2× 快进中</span>
            <span v-else-if="p.gestureFlash === 'like'" class="flash__text">已点赞</span>
          </div>
        </div>
      </transition>

      <div v-if="p.playLoading" class="state">
        <span class="loader"><i /><i /></span>
        <p>正在取流…</p>
      </div>

      <div v-else-if="p.playError" class="state state--card">
        <span class="state__icon"><Icon name="alert" :size="18" /></span>
        <strong>这个视频播不了</strong>
        <p>{{ p.playError }}</p>
        <div class="state__btns">
          <button class="btn-ghost" @click="retry">重试</button>
          <button class="btn-primary" @click="nextVideo">换一个</button>
        </div>
      </div>
    </div>

    <!-- 顶部栏 -->
    <header class="top" :style="{ opacity: chromeOn ? settings.topOpacity : 0 }">
      <button class="top__btn" @click="closePlayer">
        <Icon name="chevronLeft" :size="22" />
      </button>
      <div class="top__watch">
        <Icon name="eye" :size="13" />
        <span class="num">{{ watching }}</span>
        <span>人正在看</span>
      </div>
      <span class="top__spacer" />
      <button class="top__btn" @click="searchSame">
        <Icon name="search" :size="19" />
      </button>
      <button class="top__btn" @click="openMore">
        <Icon name="moreVertical" :size="19" />
      </button>
    </header>

    <AiDock v-if="settings.aiHud && chromeOn" />

    <!-- 右侧操作栏 -->
    <aside class="rail" :class="{ 'rail--tuck': ui.aiOpen }" :style="{ opacity: chromeOn ? 1 : 0 }">
      <button class="rail__btn" :class="{ 'is-on': p.liked }" @click="toggleLike">
        <span class="rail__icon"><Icon :name="p.liked ? 'heartFill' : 'thumbUp'" :size="24" /></span>
        <span class="num">{{ fmtCount(item?.stats.like || 0) }}</span>
      </button>
      <button class="rail__btn" @click="openComments">
        <span class="rail__icon"><Icon name="comment" :size="23" /></span>
        <span class="num">{{ fmtCount(item?.stats.comment || 0) }}</span>
      </button>
      <button class="rail__btn" :class="{ 'is-on': p.coined }" @click="giveCoin">
        <span class="rail__icon"><Icon name="coin" :size="23" /></span>
        <span class="num">{{ fmtCount(item?.stats.coin || 0) }}</span>
      </button>
      <button class="rail__btn" :class="{ 'is-on': p.faved }" @click="toggleFav">
        <span class="rail__icon"><Icon :name="p.faved ? 'starFill' : 'star'" :size="23" /></span>
        <span class="num">{{ fmtCount(item?.stats.fav || 0) }}</span>
      </button>
      <button class="rail__btn" @click="shareCurrent">
        <span class="rail__icon"><Icon name="share" :size="22" /></span>
        <span class="num">{{ fmtCount(item?.stats.share || 0) }}</span>
      </button>
    </aside>

    <!-- 底部信息 -->
    <footer class="bottom" :style="{ opacity: chromeOn ? 1 : 0 }" @pointerdown.stop>
      <div class="author">
        <div class="author__avatar">
          <img v-if="item?.avatar" :src="item.avatar" alt="" />
          <span v-else>{{ (item?.author || '?').slice(0, 1) }}</span>
        </div>
        <div class="author__text">
          <strong>{{ item?.author || '未知 UP 主' }}</strong>
          <span>{{ item ? timeAgo(item.publishedAt || 0) : '' }}</span>
        </div>
        <button class="follow" :class="{ 'is-on': p.followed }" @click="toggleFollow">
          {{ p.followed ? '已关注' : '+ 关注' }}
        </button>
      </div>

      <h2 class="title" :class="{ 'is-open': p.expandedTitle }" @click="p.expandedTitle = !p.expandedTitle">
        {{ item?.title || '还没有视频' }}
      </h2>
      <p v-if="p.expandedTitle && item?.desc" class="desc">{{ item.desc }}</p>

      <div class="meta num">
        <span><Icon name="play" :size="11" /> {{ fmtCount(item?.stats.view || 0) }}</span>
        <span><Icon name="comment" :size="11" /> {{ fmtCount(item?.stats.comment || 0) }}</span>
        <span v-if="item?.tags && item.tags[0]" class="meta__tag">{{ item.tags[0] }}</span>
        <span class="meta__idx">{{ p.index + 1 }} / {{ p.items.length }}</span>
      </div>

      <div class="controls">
        <button class="ctl" :class="{ 'is-on': p.danmakuOn }" @click="toggleDanmaku">
          <Icon name="comment" :size="13" />
          {{ p.danmakuOn ? '弹幕开' : '弹幕关' }}
        </button>
        <button class="ctl" :class="{ 'is-on': !p.muted }" @click="toggleMute">
          <Icon :name="p.muted ? 'volumeOff' : 'volumeOn'" :size="13" />
          {{ p.muted ? '静音' : '有声' }}
        </button>
        <button class="ctl" @click="cycleRate">
          <span class="num">{{ p.rate }}×</span>
        </button>
        <button class="ctl" @click="openMore">
          <Icon name="quality" :size="13" />
          {{ qualityShort }}
        </button>
        <button class="ctl" :class="{ 'is-on': flow.overlayOpen }" @click="toggleOverlay">
          <Icon :name="flow.overlayOpen ? 'minimize' : 'pip'" :size="13" />
          {{ flow.overlayOpen ? '关悬浮窗' : '悬浮窗' }}
        </button>
        <button class="ctl" @click="toggleImmersion">
          <Icon :name="p.showChrome ? 'fullscreen' : 'minimize'" :size="13" />
          {{ p.showChrome ? '沉浸' : '退出' }}
        </button>
      </div>

      <div class="dmbar">
        <div class="dmbar__input">
          <Icon name="comment" :size="13" />
          <input v-model="danmakuDraft" placeholder="发个友善的弹幕吧" maxlength="60" @keydown.enter="sendDanmaku" />
          <button v-if="danmakuDraft" class="dmbar__send" @click="sendDanmaku"><Icon name="send" :size="13" /></button>
        </div>
      </div>
      <div class="scrub" @pointerdown.prevent="scrubStart">
        <div class="scrub__track">
          <div class="scrub__buffer" :style="{ width: `${p.buffered * 100}%` }" />
          <div class="scrub__fill" :style="{ width: `${progress * 100}%` }">
            <i class="scrub__head" />
          </div>
        </div>
        <div class="scrub__times num">
          <span>{{ fmtTime(p.currentTime) }}</span>
          <span class="dim">{{ fmtTime(p.duration || item?.duration || 0) }}</span>
        </div>
      </div>

    </footer>

  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import Icon from './Icon.vue';
import AiDock from './AiDock.vue';
import DanmakuLayer from './DanmakuLayer.vue';
import {
  authed,
  backPage,
  closePlayer,
  currentItem,
  doSearch,
  flow,
  flushProgress,
  fmtCount,
  fmtTime,
  giveCoin,
  flash,
  nextVideo,
  openPage,
  patchSettings,
  prevVideo,
  pushError,
  pushToast,
  refreshOverlayStatus,
  requireLogin,
  rpc,
  saveProgress,
  seekBy,
  seekTo,
  selectPlayerIndex,
  setQuality,
  setView,
  settings,
  shareCurrent,
  startCurrent,
  timeAgo,
  toggleDanmaku,
  toggleFav,
  toggleFollow,
  toggleLike,
  toggleOverlay,
  togglePlay,
  ui,
  videoEl
} from '../lib/state';

const props = withDefaults(defineProps<{ active?: boolean }>(), { active: true });
const p = flow.player;
const item = currentItem;

const ready = ref(false);
const dragY = ref(0);
const dragging = ref(false);
const danmakuDraft = ref('');

const qualities: Array<{ label: string; value: typeof settings.quality }> = [
  { label: '自动', value: 'auto' },
  { label: '省流', value: 'low' },
  { label: '标准', value: 'std' },
  { label: '高清', value: 'high' }
];
const rates = [0.75, 1, 1.25, 1.5, 2];

const chromeOn = computed(() => p.showChrome || !settings.autoHideChrome);
const watching = computed(() => {
  const view = item.value?.stats.view || 0;
  return view > 1000 ? `${fmtCount(Math.max(1, Math.round(view / 5000)))}` : '1';
});
const qualityShort = computed(() => {
  if (!p.play) return '画质';
  return p.play.label.replace('高清 ', '').replace('清晰 ', '').replace('流畅 ', '');
});
const frameClass = computed(() => ({
  'frame--portrait': item.value?.shape === 'portrait',
  'frame--square': item.value?.shape === 'square',
  'frame--wide': !item.value || item.value.shape === 'landscape'
}));
const flashIcon = computed(() => {
  if (p.gestureFlash === 'play') return 'play';
  if (p.gestureFlash === 'pause') return 'pause';
  if (p.gestureFlash === 'like') return 'heartFill';
  if (p.gestureFlash === 'speed') return 'bolt';
  return p.gestureFlash === 'seek-f' ? 'chevronRight' : 'chevronLeft';
});

function setVideo(el: unknown): void {
  videoEl.value = (el as HTMLVideoElement) || null;
}

function onMeta(): void {
  const video = videoEl.value;
  if (!video) return;
  p.duration = video.duration || item.value?.duration || 0;
  if (p.currentTime > 1 && video.currentTime < 1) {
    try {
      video.currentTime = Math.min(p.currentTime, Math.max(0, (video.duration || 0) - 0.5));
    } catch {
      /* ignore */
    }
  }
  if (settings.autoplay) void video.play().catch(() => undefined);
}

function onTime(): void {
  const video = videoEl.value;
  if (!video) return;
  p.currentTime = video.currentTime;
  if (video.duration && isFinite(video.duration)) p.duration = video.duration;
  if (Math.floor(video.currentTime) % 5 === 0) saveProgress(400);
}

function onProgress(): void {
  const video = videoEl.value;
  if (!video || !video.buffered.length || !video.duration) return;
  p.buffered = video.buffered.end(video.buffered.length - 1) / video.duration;
}

function onPause(): void {
  p.playing = false;
  saveProgress(200);
  p.showChrome = true;
}

function onPlaying(): void {
  p.waiting = false;
  p.playing = true;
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

function onError(): void {
  if (!p.play) return;
  p.playError = '视频源加载失败，可能是直链过期或被限制。';
}

function retry(): void {
  p.playError = '';
  void startCurrent(p.currentTime);
}

function toggleMute(): void {
  p.muted = !p.muted;
  patchSettings({ muted: p.muted }, true);
}

function cycleRate(): void {
  const list = [1, 1.25, 1.5, 2, 0.75];
  const next = list[(list.indexOf(p.rate) + 1) % list.length];
  setRate(next);
}

function setRate(rate: number): void {
  p.rate = rate;
  patchSettings({ playbackRate: rate }, true);
}

function openComments(): void {
  openPage('comments', { item: item.value || undefined });
}

function openMore(): void {
  if (item.value) openPage('more', { item: item.value });
}

function searchSame(): void {
  const author = item.value?.author;
  if (!author) return;
  setView('search');
  flow.search.keyword = author;
  void doSearch(author);
}

function toggleImmersion(): void {
  p.showChrome = !p.showChrome;
}

async function sendDanmaku(): Promise<void> {
  const text = danmakuDraft.value.trim();
  if (!text || !item.value) return;
  if (!requireLogin('发弹幕')) return;
  try {
    await rpc('feed.danmaku.send', { item: item.value, text, timeMs: Math.round(p.currentTime * 1000) });
    danmakuDraft.value = '';
    pushToast('弹幕已发送', 'ok');
  } catch (error) {
    pushError(error, '弹幕发送失败');
  }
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
  p.showChrome = true;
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
  if (longActive || !settings.gestureSwipe) return;
  if (!swiped && Math.abs(dy) > Math.max(46, settings.swipeThreshold)) {
    swiped = true;
    dragY.value = dy > 0 ? Math.min(110, dy * 0.38) : Math.max(-110, dy * 0.38);
  } else if (Math.abs(dy) > 6) {
    dragY.value = Math.max(-110, Math.min(110, dy * 0.26));
  }
}

function end(x: number, y: number): void {
  dragging.value = false;
  if (longTimer) window.clearTimeout(longTimer);
  const dy = y - startY;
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

  const ratio = x / window.innerWidth;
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
      flash(p.playing ? 'pause' : 'play');
    } else if (tapCount >= 2 && settings.gestureDoubleTapLike) {
      void toggleLike();
    }
    tapCount = 0;
  }, 240);
}

function onDown(event: TouchEvent): void {
  const t = event.touches[0];
  if (t) begin(t.clientX, t.clientY);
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
  const t = event.touches[0];
  if (t) move(t.clientX, t.clientY);
}
function onUp(event: TouchEvent): void {
  const t = event.changedTouches[0];
  if (t) end(t.clientX, t.clientY);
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

/* ── 进度条拖拽 ── */
let scrubbing = false;
let rectLeft = 0;
let rectWidth = 1;

function scrubStart(event: PointerEvent): void {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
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
  const total = p.duration || item.value?.duration || 0;
  void seekTo(ratio * total);
}

/* ── 自动隐藏控件 ── */
let hideTimer: number | null = null;
function armHide(): void {
  if (hideTimer) window.clearTimeout(hideTimer);
  if (!settings.autoHideChrome) return;
  if (!p.playing || !p.showChrome) return;
  hideTimer = window.setTimeout(() => {
    if (p.playing && ui.pages.length <= 1) p.showChrome = false;
  }, Math.max(2, settings.chromeDelay) * 1000);
}

watch(
  () => p.playing,
  (val) => {
    if (val) armHide();
    else p.showChrome = true;
  }
);

watch(
  () => p.showChrome,
  () => armHide()
);

watch(
  () => p.play?.url,
  async (url) => {
    ready.value = false;
    if (!url) return;
    const video = videoEl.value;
    if (!video) return;
    video.muted = p.muted;
    video.playbackRate = p.rate;
    if (settings.autoplay) {
      await new Promise((r) => window.setTimeout(r, 60));
      void video.play().catch(() => undefined);
    }
  }
);

watch(
  () => settings.muted,
  (val) => {
    if (videoEl.value) videoEl.value.muted = val;
  }
);

watch(
  () => settings.playbackRate,
  (val) => {
    if (videoEl.value) videoEl.value.playbackRate = val;
    p.rate = val;
  }
);

let escTimer: number | null = null;
function onKey(event: KeyboardEvent): void {
  const target = event.target as HTMLElement;
  if (target && /INPUT|TEXTAREA/.test(target.tagName)) return;
  const key = event.key;
  if (key === ' ') {
    event.preventDefault();
    void togglePlay();
  } else if (key === 'ArrowDown') nextVideo();
  else if (key === 'ArrowUp') prevVideo();
  else if (key === 'ArrowLeft') seekBy(-settings.seekStep);
  else if (key === 'ArrowRight') seekBy(settings.seekStep);
  else if (key === 'Escape') {
    if (ui.pages.length > 1) backPage();
    else if (p.showChrome && !settings.autoHideChrome) void closePlayer();
    else p.showChrome = true;
  }
}

let wasPlayingBeforeCover = false;
watch(
  () => props.active,
  (on) => {
    const video = videoEl.value;
    if (!video) return;
    if (!on) {
      wasPlayingBeforeCover = !video.paused;
      video.pause();
    } else if (wasPlayingBeforeCover) {
      void video.play().catch(() => undefined);
    }
  }
);

onMounted(() => {
  window.addEventListener('keydown', onKey);
  document.addEventListener('pointerdown', onAnyTouch, { passive: true });
  armHide();
  void refreshOverlayStatus();
});

function onAnyTouch(): void {
  if (!p.showChrome) p.showChrome = true;
  armHide();
}

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey);
  document.removeEventListener('pointerdown', onAnyTouch);
  if (hideTimer) window.clearTimeout(hideTimer);
  if (longTimer) window.clearTimeout(longTimer);
  if (tapTimer) window.clearTimeout(tapTimer);
  if (escTimer) window.clearTimeout(escTimer);
  void flushProgress();
});

void selectPlayerIndex;
void authed;
</script>

<style scoped>
.player {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 60;
  background: #05060a;
  overflow: hidden;
  animation: playerIn 240ms var(--sf-ease) both;
}
@keyframes playerIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.stage {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  overflow: hidden;
  isolation: isolate;
}
.ambient {
  position: absolute;
  top: -22%;
  right: -22%;
  bottom: -22%;
  left: -22%;
  background-size: cover;
  background-position: center;
  filter: blur(44px) saturate(180%) brightness(0.5);
  transform: scale(1.16);
  opacity: 0.7;
}
.veil {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: linear-gradient(
    180deg,
    rgba(3, 4, 8, 0.6) 0%,
    rgba(3, 4, 8, 0.06) 26%,
    rgba(3, 4, 8, 0.1) 56%,
    rgba(3, 4, 8, 0.84) 100%
  );
  pointer-events: none;
}

.frame {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--sf-t) var(--sf-ease);
}
.frame.is-dragging {
  transition: none;
}
.frame--wide {
  padding: 0 0 96px;
}
.frame--portrait .poster,
.frame--portrait .video {
  object-fit: cover;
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
  filter: blur(1px) brightness(0.78);
  z-index: 0;
}
.poster-veil {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  background: rgba(4, 5, 9, 0.34);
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

.hint {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  pointer-events: none;
}
.hint__play {
  width: 56px;
  height: 56px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  padding-left: 3px;
  color: #fff;
  background: rgba(12, 14, 20, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.24);
}
.hint__text {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.66);
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.32);
}

.hit {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  z-index: 4;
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
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
  z-index: 6;
}
.flash__disc {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 999px;
  background: rgba(8, 10, 16, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #fff;
  animation: burst 520ms var(--sf-spring);
}
.flash--like .flash__disc {
  color: #ff6b93;
  background: rgba(255, 60, 110, 0.18);
  border-color: rgba(255, 107, 147, 0.4);
}
.flash__text {
  font-size: 12px;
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

.state {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 34%;
  z-index: 6;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #fff;
  text-align: center;
  padding: 0 24px;
}
.state p {
  margin: 0;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
  max-width: 260px;
  line-height: 1.5;
}
.state--card {
  padding: 18px;
  margin: 0 24px;
  border-radius: 16px;
  background: rgba(12, 14, 22, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.state__icon {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  background: rgba(248, 113, 113, 0.16);
  color: #fca5a5;
}
.state strong {
  font-size: 13px;
}
.state__btns {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}
.state__btns .btn-primary,
.state__btns .btn-ghost {
  height: 34px;
  font-size: 11.5px;
}
.loader {
  width: 34px;
  height: 34px;
  position: relative;
}
.loader i {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: 999px;
  border: 2px solid transparent;
  border-top-color: var(--sf-flow-1);
  border-right-color: var(--sf-flow-2);
  animation: spin 800ms linear infinite;
}

/* 顶部 */
.top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 32;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: calc(env(safe-area-inset-top, 0px) + 8px) 8px 6px;
  transition: opacity var(--sf-t) var(--sf-ease);
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.5), transparent);
  color: #fff;
}
.top__btn {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
}
.top__btn:active {
  background: rgba(255, 255, 255, 0.12);
}
.top__watch {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 9px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.34);
  font-size: 10px;
  color: rgba(255, 255, 255, 0.9);
}
.top__spacer {
  flex: 1;
}

/* 右侧操作栏 */
.rail {
  position: absolute;
  right: 8px;
  bottom: 218px;
  z-index: 31;
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;
  transition: opacity var(--sf-t);
  color: #fff;
}
.rail--tuck {
  opacity: 0 !important;
  transform: translateX(16px);
  pointer-events: none;
}
.rail__btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  color: #fff;
  font-size: 10px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
  transition: transform var(--sf-t-fast) var(--sf-ease);
}
.rail__btn:active {
  transform: scale(0.88);
}
.rail__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5));
}
.rail__btn.is-on {
  color: var(--sf-plat);
}
.rail__btn.is-on .rail__icon {
  animation: bump 420ms var(--sf-spring);
}
@keyframes bump {
  0% {
    transform: scale(1);
  }
  40% {
    transform: scale(1.24);
  }
  100% {
    transform: scale(1);
  }
}

/* 底部信息 */
.bottom {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 33;
  padding: 26px 12px calc(env(safe-area-inset-bottom, 0px) + 10px);
  background: linear-gradient(to top, rgba(3, 4, 8, 0.96) 22%, rgba(3, 4, 8, 0.72) 60%, transparent);
  color: #fff;
  transition: opacity var(--sf-t) var(--sf-ease);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.author {
  display: flex;
  align-items: center;
  gap: 8px;
}
.author__avatar {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  overflow: hidden;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.2);
  flex: none;
}
.author__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.author__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.author__text strong {
  font-size: 12.5px;
  font-weight: 650;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.author__text span {
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.5);
}
.follow {
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--sf-plat);
  color: #fff;
  font-size: 11px;
  font-weight: 650;
  flex: none;
}
.follow.is-on {
  background: rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.8);
}

.title {
  margin: 2px 0 0;
  font-size: 14px;
  line-height: 1.42;
  font-weight: 650;
  letter-spacing: -0.01em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5);
}
.title.is-open {
  -webkit-line-clamp: unset;
  max-height: 19vh;
  overflow-y: auto;
}
.desc {
  margin: 4px 0 0;
  font-size: 11px;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.6);
  max-height: 17vh;
  overflow-y: auto;
  white-space: pre-wrap;
}

.meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.55);
}
.meta span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.meta__tag {
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
}
.meta__idx {
  margin-left: auto;
}

.controls {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 2px 0;
}
.controls::-webkit-scrollbar {
  display: none;
}
.ctl {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.86);
  font-size: 10.5px;
}
.ctl.is-on {
  background: var(--sf-flow-soft);
  border-color: var(--sf-flow-1);
  color: #fff;
}

.scrub {
  padding: 2px 0 0;
  cursor: pointer;
}
.scrub__track {
  position: relative;
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
}
.scrub__buffer {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  background: rgba(255, 255, 255, 0.26);
  border-radius: 999px;
}
.scrub__fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  background: var(--sf-plat);
  border-radius: 999px;
}
.scrub__head {
  position: absolute;
  right: -4px;
  top: 50%;
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: #fff;
  transform: translateY(-50%);
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.2);
}
.scrub__times {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.68);
}

.dmbar__input {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.5);
}
.dmbar__input input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  outline: none;
  font-size: 11.5px;
  color: #fff;
}
.dmbar__input input::placeholder {
  color: rgba(255, 255, 255, 0.45);
}
.dmbar__send {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--sf-plat);
  color: #fff;
  display: grid;
  place-items: center;
  flex: none;
}

/* 更多面板 */
.more {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 70;
  display: flex;
  align-items: flex-end;
}
.more__scrim {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: rgba(3, 4, 8, 0.5);
  border: none;
}
.more__panel {
  position: relative;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  padding: 8px 14px calc(env(safe-area-inset-bottom, 0px) + 16px);
  border-radius: 22px 22px 0 0;
  background: var(--sf-glass-strong);
  border: 1px solid var(--sf-line);
}
.more__grab {
  display: grid;
  place-items: center;
  padding-bottom: 6px;
}
.more__grab i {
  width: 34px;
  height: 4px;
  border-radius: 999px;
  background: var(--sf-line-2);
}
.more__title {
  margin: 2px 0 10px;
  font-size: 13px;
  font-weight: 650;
}
.more__block {
  margin-bottom: 12px;
}
.more__label {
  display: block;
  font-size: 9.5px;
  letter-spacing: 0.08em;
  color: var(--sf-text-3);
  margin-bottom: 6px;
}
.more__seg {
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: 999px;
  background: var(--sf-card-2);
}
.more__seg button {
  flex: 1;
  height: 28px;
  border-radius: 999px;
  font-size: 11px;
  color: var(--sf-text-2);
}
.more__seg button.is-on {
  background: var(--sf-text);
  color: var(--sf-bg);
  font-weight: 650;
}
.more__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
}
.more__cell {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 10px;
  border-radius: 12px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  color: var(--sf-text);
  font-size: 11.5px;
  text-align: left;
}
.more__cell.is-on {
  border-color: var(--sf-flow-1);
  background: var(--sf-flow-soft);
}
.more__meta {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  font-size: 9.5px;
  color: var(--sf-text-3);
}

.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 200ms;
}
.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}

.swap-enter-active {
  transition: opacity 240ms var(--sf-ease), transform 380ms var(--sf-ease);
}
.swap-leave-active {
  transition: opacity 160ms var(--sf-ease);
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}
.swap-enter-from {
  opacity: 0;
  transform: scale(1.03);
}
.swap-leave-to {
  opacity: 0;
}
</style>
