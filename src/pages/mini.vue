<template>
  <div class="mini" :class="{ 'mini--ready': Boolean(url), 'mini--drag': dragging }" @pointerdown="startDrag" @pointermove="moveDrag" @pointerup="endDrag" @pointercancel="endDrag">
    <img v-if="cover && !url" class="mini__cover" :src="cover" alt="" />

    <video
      ref="videoRef"
      class="mini__video"
      :src="url || undefined"
      :muted="muted"
      autoplay
      playsinline
      webkit-playsinline
      preload="auto"
      @error="onError"
      @loadeddata="onLoaded"
      @ended="onEnded"
    />

    <div class="mini__grad" />

    <!-- 顶部拖拽条：宿主原生拖动层覆盖在这里，右侧留出关闭按钮 -->
    <div class="mini__dragbar">
      <span class="mini__grip"><i /><i /><i /><i /><i /><i /></span>
      <span v-if="total" class="mini__idx num">{{ index + 1 }}/{{ total }}</span>
    </div>

    <button class="mini__close" aria-label="关闭悬浮窗" @click.stop="closeOverlay">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
        <path d="M7 7l10 10M17 7L7 17" />
      </svg>
    </button>

    <div class="mini__controls">
      <button class="mini__btn" :disabled="busy" aria-label="上一个" @click.stop="send('prev')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 14.5l6-6 6 6" />
        </svg>
      </button>
      <button class="mini__btn" :class="{ 'is-on': !muted }" aria-label="声音" @click.stop="toggleSound">
        <svg v-if="muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4.8 9.6h2.9L11.6 6.4v11.2L7.7 14.4H4.8z" />
          <path d="M15.6 9.4l4.8 5.2M20.4 9.4l-4.8 5.2" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4.8 9.6h2.9L11.6 6.4v11.2L7.7 14.4H4.8z" />
          <path d="M15.2 9a4.4 4.4 0 0 1 0 6" />
          <path d="M17.8 6.6a8 8 0 0 1 0 10.8" />
        </svg>
      </button>
      <button class="mini__btn" :disabled="busy" aria-label="刷新" @click.stop="send('refresh')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19.6 12a7.6 7.6 0 1 1-2.2-5.4" />
          <path d="M19.8 4.4v4.2h-4.2" />
        </svg>
      </button>
      <button class="mini__btn" :disabled="busy" aria-label="下一个" @click.stop="send('next')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 9.5l6 6 6-6" />
        </svg>
      </button>
    </div>

    <div v-if="title" class="mini__title">
      <span class="mini__text">{{ title }}</span>
    </div>

    <div v-if="!url && !error" class="mini__state">
      <span class="mini__spinner" />
      <span>取流中…</span>
    </div>
    <div v-else-if="error" class="mini__state mini__state--err" @click.stop="send('refresh')">
      <span>{{ error }}</span>
      <em>点击重试</em>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';

interface OverlayItem {
  id: string;
  title: string;
  cover?: string;
}

interface OverlayState {
  type?: string;
  item?: OverlayItem | null;
  play?: { url?: string } | null;
  index?: number;
  total?: number;
  error?: string;
}

const url = ref('');
const cover = ref('');
const title = ref('');
const index = ref(0);
const total = ref(0);
const error = ref('');
const muted = ref(true);
const busy = ref(false);
const dragging = ref(false);
const videoRef = ref<HTMLVideoElement | null>(null);

let stateTimer: number | null = null;
let busyTimer: number | null = null;
let closing = false;
let removeMessage: (() => void) | null = null;

let dragActive = false;
let lastX = 0;
let lastY = 0;
let accX = 0;
let accY = 0;
let dragRaf = 0;

function startDrag(event: PointerEvent): void {
  const target = event.target as HTMLElement | null;
  if (target && target.closest && target.closest('button')) return;
  dragActive = true;
  lastX = event.clientX;
  lastY = event.clientY;
  accX = 0;
  accY = 0;
  const el = event.currentTarget as HTMLElement | null;
  if (el && el.setPointerCapture) {
    try {
      el.setPointerCapture(event.pointerId);
    } catch {
      /* ignore */
    }
  }
}

function moveDrag(event: PointerEvent): void {
  if (!dragActive) return;
  accX += event.clientX - lastX;
  accY += event.clientY - lastY;
  lastX = event.clientX;
  lastY = event.clientY;
  if (!dragRaf) {
    dragRaf = window.requestAnimationFrame(() => {
      dragRaf = 0;
      const api = overlayApi();
      if (!api || (!accX && !accY)) return;
      const dx = accX;
      const dy = accY;
      accX = 0;
      accY = 0;
      void api.moveBy(dx, dy).catch(() => undefined);
    });
  }
}

function endDrag(): void {
  dragActive = false;
  accX = 0;
  accY = 0;
}

function clearTimers(): void {
  if (stateTimer) window.clearInterval(stateTimer);
  if (busyTimer) window.clearTimeout(busyTimer);
  stateTimer = null;
  busyTimer = null;
}

function overlayApi(): typeof window.aicode.overlay | null {
  return (window.aicode && window.aicode.overlay) || null;
}

function apply(next: OverlayState | null): void {
  if (!next) return;
  if (next.type && next.type !== 'state') {
    if (next.type === 'dragStart') dragging.value = true;
    else if (next.type === 'dragEnd') dragging.value = false;
    return;
  }
  if (!next.item) {
    error.value = next.error || '主页面还没有播放队列';
    title.value = '';
    cover.value = '';
    url.value = '';
    return;
  }
  title.value = next.item.title || '';
  cover.value = next.item.cover || '';
  index.value = Number(next.index) || 0;
  total.value = Number(next.total) || 0;
  const nextUrl = next.play && next.play.url ? next.play.url : '';
  const nextError = next.error || '';
  if (nextUrl) {
    error.value = '';
    if (nextUrl !== url.value) {
      url.value = nextUrl;
      window.setTimeout(() => void tryPlay(), 60);
    }
  } else if (nextError) {
    error.value = nextError;
    url.value = '';
  }
}

async function tryPlay(): Promise<void> {
  const video = videoRef.value;
  if (!video) return;
  video.muted = muted.value;
  try {
    await video.play();
  } catch {
    if (!muted.value) {
      // 宿主要求手势才能出声：退回静音起播，用户点声音按钮再解除
      muted.value = true;
      video.muted = true;
      try {
        await video.play();
      } catch {
        /* 保持等待用户点击 */
      }
    }
  }
}

async function toggleSound(): Promise<void> {
  const video = videoRef.value;
  muted.value = !muted.value;
  if (video) {
    video.muted = muted.value;
    if (!muted.value) {
      try {
        await video.play();
      } catch {
        muted.value = true;
        video.muted = true;
      }
    }
  }
}

function markBusy(): void {
  busy.value = true;
  if (busyTimer) window.clearTimeout(busyTimer);
  busyTimer = window.setTimeout(() => {
    busy.value = false;
  }, 520);
}

function send(action: string): void {
  if (closing) return;
  const api = overlayApi();
  if (!api) return;
  if (action !== 'state' && action !== 'ready') markBusy();
  void api
    .postMessage({ action })
    .catch(() => {
      busy.value = false;
    });
}

async function closeOverlay(): Promise<void> {
  if (closing) return;
  closing = true;
  clearTimers();
  const video = videoRef.value;
  if (video) video.pause();
  const api = overlayApi();
  if (!api) return;
  try {
    void api.postMessage({ action: 'closed' }).catch(() => undefined);
  } catch {
    /* ignore */
  }
  try {
    await api.close();
  } catch {
    /* 宿主可能已关闭 */
  }
}

function onError(): void {
  error.value = '视频加载失败';
}

function onLoaded(): void {
  error.value = '';
  void tryPlay();
}

function onEnded(): void {
  send('next');
}

async function syncDragRegion(): Promise<void> {
  const api = overlayApi();
  if (!api) return;
  const width = Math.max(48, window.innerWidth - 36);
  const height = 26;
  try {
    await api.setDragRegion({ left: 0, top: 0, width, height });
  } catch {
    /* 非浮层上下文 */
  }
  try {
    const info = (await api.self()) as { draggable?: boolean };
    void info;
  } catch {
    /* ignore */
  }
}

onMounted(async () => {
  const api = overlayApi();
  if (api && typeof api.onMessage === 'function') {
    removeMessage = api.onMessage((message: OverlayState) => apply(message));
  }
  await nextTick();
  window.setTimeout(() => void syncDragRegion(), 80);

  send('ready');
  stateTimer = window.setInterval(() => send('state'), 4000);
  window.addEventListener('resize', syncDragRegion);
});

onBeforeUnmount(() => {
  clearTimers();
  window.removeEventListener('resize', syncDragRegion);
  removeMessage?.();
});
</script>

<style>
* {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
html,
body {
  margin: 0;
  height: 100%;
  background: transparent;
  overflow: hidden;
}
</style>

<style scoped>
.mini {
  position: relative;
  width: 100vw;
  height: 100vh;
  border-radius: 16px;
  overflow: hidden;
  background: #05070c;
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-family: system-ui, -apple-system, 'PingFang SC', sans-serif;
  color: #fff;
  user-select: none;
  touch-action: none;
}
.mini__cover {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.55;
}
.mini__video {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #000;
}
.mini__grad {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.78) 0%, transparent 46%, rgba(0, 0, 0, 0.28) 100%);
  pointer-events: none;
}
.mini__dragbar {
  position: absolute;
  left: 0;
  top: 0;
  width: calc(100% - 34px);
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  pointer-events: none;
}
.mini__grip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(6, 8, 12, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.16);
}
.mini__grip i {
  width: 2.5px;
  height: 2.5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.72);
}
.mini__idx {
  font-size: 8.5px;
  color: rgba(255, 255, 255, 0.85);
  background: rgba(6, 8, 12, 0.55);
  padding: 1px 5px;
  border-radius: 999px;
}
.mini__close {
  position: absolute;
  right: 3px;
  top: 2px;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(8, 10, 16, 0.72);
  color: #fff;
  display: grid;
  place-items: center;
  padding: 0;
  z-index: 20;
}
.mini__close svg {
  width: 12px;
  height: 12px;
}
.mini__close:active {
  background: rgba(251, 114, 153, 0.75);
}
.mini__controls {
  position: absolute;
  right: 5px;
  top: 30px;
  bottom: 6px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  z-index: 15;
}
.mini__btn {
  width: 29px;
  height: 29px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(8, 10, 16, 0.62);
  color: rgba(255, 255, 255, 0.94);
  display: grid;
  place-items: center;
  padding: 0;
  transition: transform 120ms ease, background 120ms ease;
}
.mini__btn svg {
  width: 14px;
  height: 14px;
}
.mini__btn:active {
  transform: scale(0.9);
  background: rgba(255, 255, 255, 0.26);
}
.mini__btn:disabled {
  opacity: 0.5;
}
.mini__btn.is-on {
  color: #fff;
  background: rgba(251, 114, 153, 0.68);
  border-color: rgba(251, 114, 153, 0.85);
}
.mini__title {
  position: absolute;
  left: 6px;
  right: 42px;
  bottom: 4px;
  z-index: 10;
  pointer-events: none;
}
.mini__text {
  display: block;
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.94);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
  padding: 3px 6px;
  border-radius: 8px;
  background: rgba(6, 8, 12, 0.48);
}
.mini__state {
  position: absolute;
  left: 10px;
  right: 40px;
  top: 46%;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
  z-index: 12;
}
.mini__spinner {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  border: 2px solid rgba(255, 255, 255, 0.28);
  border-top-color: #fb7299;
  animation: spin 800ms linear infinite;
  flex: none;
}
.mini__state--err {
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  color: #fecaca;
}
.mini__state--err em {
  font-style: normal;
  font-size: 8.5px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: underline;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
