<template>
  <div ref="layerRef" class="danmaku" aria-hidden="true">
    <div
      v-for="row in rows"
      :key="row.key"
      class="dm"
      :style="{ top: `${row.top}%`, color: row.color, fontSize: `${settings.captionSize}px` }"
      :ref="(el) => bindEl(row, el)"
    >
      {{ row.text }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { settings } from '../lib/state';

interface DanmakuRow {
  t: number;
  text: string;
  color: string;
  mode?: number;
}

const props = withDefaults(
  defineProps<{
    items: DanmakuRow[];
    video?: HTMLVideoElement | null;
  }>(),
  { video: null }
);

interface Row {
  key: string;
  text: string;
  color: string;
  lane: number;
  top: number;
  born: number;
  duration: number;
  width: number;
  el: HTMLElement | null;
  x: number;
}

const layerRef = ref<HTMLElement | null>(null);
const rows = ref<Row[]>([]);

let cursor = 0;
let raf = 0;
let lastTime = -1;
let lastFrame = 0;
let laneCursor = 0;

const MAX_ROWS = 22;
const LANES = 5;

function bindEl(row: Row, el: unknown): void {
  row.el = (el as HTMLElement) || null;
  if (row.el) {
    row.width = row.el.offsetWidth || 120;
    row.el.style.transform = `translate3d(${Math.round(row.x)}px, 0, 0)`;
  }
}

function spawn(text: string, color: string, index: number): Row {
  const lane = laneCursor++ % LANES;
  const width = Math.max(60, Math.min(360, text.length * (settings.captionSize * 0.62) + 24));
  return {
    key: `${index}-${Math.random().toString(36).slice(2, 6)}`,
    text,
    color: color || '#fff',
    lane,
    top: 8 + lane * 13,
    born: performance.now(),
    duration: 7600 + Math.random() * 2800,
    width,
    el: null,
    x: (layerRef.value?.clientWidth || 360) + 20
  };
}

function sortedItems(): DanmakuRow[] {
  return props.items || [];
}

function tick(): void {
  const video = props.video;
  const layer = layerRef.value;
  const now = performance.now();
  const delta = lastFrame ? Math.min(64, now - lastFrame) : 16;
  lastFrame = now;

  if (video && layer && !video.paused) {
    const time = video.currentTime;
    const list = sortedItems();
    if (time < lastTime - 1.2 || time > lastTime + 3) {
      cursor = 0;
      while (cursor < list.length && list[cursor].t < time) cursor += 1;
      rows.value = [];
    }
    lastTime = time;

    let guard = 0;
    while (cursor < list.length && list[cursor].t <= time + 0.4 && guard < 5) {
      const item = list[cursor];
      if (item.text && !/^[0-9\s]+$/.test(item.text)) {
        rows.value.push(spawn(item.text, item.color, cursor));
      }
      cursor += 1;
      guard += 1;
    }
    if (rows.value.length > MAX_ROWS) rows.value.splice(0, rows.value.length - MAX_ROWS);

    const width = layer.clientWidth;
    for (const row of rows.value) {
      const progress = (now - row.born) / row.duration;
      row.x = width - (width + row.width) * progress;
      if (row.el) row.el.style.transform = `translate3d(${Math.round(row.x)}px, 0, 0)`;
    }
    rows.value = rows.value.filter((row) => row.x > -row.width - 40);
  } else {
    for (const row of rows.value) row.born += delta;
    lastFrame = now;
  }
  raf = window.requestAnimationFrame(tick);
}

onMounted(() => {
  raf = window.requestAnimationFrame(tick);
});

onBeforeUnmount(() => window.cancelAnimationFrame(raf));
</script>

<style scoped>
.danmaku {
  position: absolute;
  top: var(--dm-top, calc(env(safe-area-inset-top, 0px) + 96px));
  left: 0;
  right: var(--dm-right, 62px);
  bottom: var(--dm-bottom, 250px);
  overflow: hidden;
  pointer-events: none;
  mask-image: linear-gradient(to bottom, transparent, #000 5%, #000 94%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 5%, #000 94%, transparent);
  z-index: 7;
}
.dm {
  position: absolute;
  left: 0;
  white-space: nowrap;
  font-weight: 650;
  letter-spacing: 0.01em;
  will-change: transform;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9), 0 0 2px rgba(0, 0, 0, 0.8);
  opacity: 0.94;
}
</style>
