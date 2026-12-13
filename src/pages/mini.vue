<template>
  <div class="mini" :class="{ 'mini--ready': Boolean(url) }">
    <video
      ref="videoRef"
      class="mini__video"
      :src="url"
      :muted="muted"
      loop
      autoplay
      playsinline
      preload="auto"
      @error="onError"
      @loadeddata="onLoaded"
    />

    <div class="mini__grad" />

    <div class="mini__drag" />

    <div class="mini__title" v-if="title">
      <span class="mini__index num">{{ index + 1 }}/{{ total }}</span>
      <span class="mini__text">{{ title }}</span>
    </div>

    <div class="mini__controls">
      <button class="mini__btn" title="上一个" @click.stop="send('prev')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M6 14.5l6-6 6 6" />
        </svg>
      </button>
      <button class="mini__btn" :title="muted ? '打开声音' : '静音'" @click.stop="toggleMute">
        <svg v-if="muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4 9.5h3.5L13 5v14L7.5 14.5H4z" />
          <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4 9.5h3.5L13 5v14L7.5 14.5H4z" />
          <path d="M16.5 8.5a5 5 0 0 1 0 7" />
        </svg>
      </button>
      <button class="mini__btn mini__btn--refresh" title="刷新" @click.stop="send('refresh')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19.6 12a7.6 7.6 0 1 1-2.2-5.4" />
          <path d="M19.8 4.4v4.2h-4.2" />
        </svg>
      </button>
      <button class="mini__btn" title="下一个" @click.stop="send('next')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M6 9.5l6 6 6-6" />
        </svg>
      </button>
    </div>

    <button class="mini__close" title="关闭" @click.stop="send('close')">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
        <path d="M7 7l10 10M17 7L7 17" />
      </svg>
    </button>

    <div v-if="!url && !error" class="mini__state">取流中…</div>
    <div v-else-if="error" class="mini__state mini__state--err">{{ error }}</div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

interface OverlayItem {
  id: string;
  title: string;
  author: string;
}

interface OverlayPayload {
  item: OverlayItem | null;
  play: { url: string } | null;
  index: number;
  total: number;
  error?: string | null;
}

const url = ref('');
const title = ref('');
const index = ref(0);
const total = ref(0);
const error = ref('');
/** 浮层默认静音起播（浏览器策略），点喇叭可开声音。 */
const muted = ref(true);
const videoRef = ref<HTMLVideoElement | null>(null);

let pollTimer: number | null = null;
let offMessage: (() => void) | null = null;

/**
 * 浮层页不能用 aicode.invoke。
 *
 * 宿主的浮层桥只提供 overlay.*、app.isForeground 与 permissions.*，
 * 调 plugin.invoke 会直接返回 `unknown method: plugin.invoke`，
 * 所以这里统一走 overlay.postMessage 把请求交给插件进程，
 * 进程处理完再用 host.overlay.postMessage 把结果推回来。
 */
function ask(type: string, extra: Record<string, unknown> = {}): void {
  void window.aicode.overlay
    .postMessage({ type, ...extra })
    .catch(() => undefined);
}

function apply(state: OverlayPayload | null): void {
  if (!state) return;
  if (!state.item) {
    error.value = state.error || '主页面还没有播放队列';
    return;
  }
  error.value = state.error || '';
  title.value = state.item.title;
  index.value = state.index;
  total.value = state.total;
  if (state.play?.url && state.play.url !== url.value) {
    url.value = state.play.url;
    window.setTimeout(() => void videoRef.value?.play().catch(() => undefined), 120);
  }
}

/** 主动拉一次完整状态；进程收到 state.request 会回推 overlay:item。 */
function requestState(): void {
  ask('state.request');
}

function toggleMute(): void {
  muted.value = !muted.value;
  const video = videoRef.value;
  if (video) video.muted = muted.value;
}

function send(action: string): void {
  if (action === 'close') {
    // 双保险：先让进程按 overlayId 关窗，再用浮层自带 close 兜底。
    ask('action', { action: 'close' });
    window.setTimeout(() => {
      void window.aicode.overlay.close().catch(() => undefined);
    }, 120);
    return;
  }
  ask('action', { action });
}

function onError(): void {
  // 有封面或已经出画时不判失败，避免临时抖动误报。
  const video = videoRef.value;
  if (video && (video.readyState >= 2 || video.currentTime > 0)) return;
  error.value = '视频加载失败';
}

function onLoaded(): void {
  error.value = '';
  void videoRef.value?.play().catch(() => undefined);
}

onMounted(async () => {
  // 顶部整条都可以拖动窗口；按钮区域在下方，不会被拖拽层吃掉点击。
  try {
    const width = Math.max(120, window.innerWidth || 216);
    await window.aicode.overlay.setDragRegion({ left: 0, top: 0, width, height: 26 });
  } catch {
    /* 非浮层上下文 */
  }

  // 进程推来的状态：overlay:item 是插件事件，overlay.message 是进程主动推送。
  try {
    offMessage = window.aicode.overlay.onMessage((message) => {
      const payload = message as { type?: string; state?: OverlayPayload };
      if (payload?.type === 'overlay:item' && payload.state) apply(payload.state);
      else if (payload?.type === 'state' && payload.state) apply(payload.state);
    });
  } catch {
    /* ignore */
  }

  requestState();
  pollTimer = window.setInterval(requestState, 3200);
});

onBeforeUnmount(() => {
  if (pollTimer) window.clearInterval(pollTimer);
  offMessage?.();
});
</script>

<style>
* {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mini {
  position: relative;
  width: 100vw;
  height: 100vh;
  border-radius: 18px;
  overflow: hidden;
  background: #0a0c12;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 16px 40px -18px rgba(0, 0, 0, 0.9);
}
.mini__video {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #000;
}
.mini__grad {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.78) 0%, transparent 42%);
  pointer-events: none;
}
.mini__drag {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  height: 26px;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.34), transparent);
}
.mini__title {
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 4px;
  display: flex;
  align-items: center;
  gap: 5px;
  pointer-events: none;
  padding: 3px 6px;
  border-radius: 10px;
  background: rgba(6, 8, 12, 0.5);
  backdrop-filter: blur(6px);
}
.mini__index {
  font-size: 8px;
  color: rgba(255, 255, 255, 0.6);
  background: rgba(0, 0, 0, 0.4);
  padding: 1px 4px;
  border-radius: 4px;
  flex: none;
}
.mini__text {
  font-size: 9.5px;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
  color: rgba(255, 255, 255, 0.92);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: system-ui, -apple-system, 'PingFang SC', sans-serif;
}
.mini__controls {
  position: absolute;
  right: 6px;
  top: 50%;
  gap: 6px;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.mini__btn {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(10, 12, 18, 0.52);
  color: rgba(255, 255, 255, 0.88);
  display: grid;
  place-items: center;
  padding: 0;
  backdrop-filter: blur(6px);
}
.mini__btn:active {
  background: rgba(255, 255, 255, 0.22);
}
.mini__btn svg {
  width: 15px;
  height: 15px;
}
.mini__btn--refresh svg {
  width: 13px;
  height: 13px;
}
.mini__close {
  position: absolute;
  right: 5px;
  top: 4px;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  border: none;
  background: rgba(10, 12, 18, 0.5);
  color: rgba(255, 255, 255, 0.7);
  display: grid;
  place-items: center;
  padding: 0;
}
.mini__close svg {
  width: 11px;
  height: 11px;
}
.mini__state {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  display: grid;
  place-items: center;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.6);
  font-family: system-ui, -apple-system, 'PingFang SC', sans-serif;
  text-align: center;
  padding: 10px;
}
.mini__state--err {
  color: #fca5a5;
}
</style>
