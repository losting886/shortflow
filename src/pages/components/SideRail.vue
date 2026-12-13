<template>
  <div class="rail" :class="{ 'rail--ghost': settings.railStyle === 'ghost', 'rail--tuck': ui.aiExpanded }">
    <button class="rail__btn" :class="{ 'is-liked': flow.liked }" @click="toggleLike">
      <span class="rail__disc" :class="{ 'is-bump': bump === 'like' }">
        <Icon :name="flow.liked ? 'heartFill' : 'heart'" :size="22" />
      </span>
      <span class="rail__count num">{{ fmtCount(item?.stats.like || 0) }}</span>
    </button>

    <button class="rail__btn" :class="{ 'is-faved': flow.faved }" @click="toggleFav">
      <span class="rail__disc" :class="{ 'is-bump': bump === 'fav' }">
        <Icon :name="flow.faved ? 'starFill' : 'star'" :size="21" />
      </span>
      <span class="rail__count num">{{ fmtCount(item?.stats.fav || 0) }}</span>
    </button>

    <button class="rail__btn" :class="{ 'is-coined': flow.coined }" @click="giveCoin">
      <span class="rail__disc"><Icon name="coin" :size="21" /></span>
      <span class="rail__count num">{{ fmtCount(item?.stats.coin || 0) }}</span>
    </button>

    <button class="rail__btn" @click="openComments">
      <span class="rail__disc"><Icon name="comment" :size="21" /></span>
      <span class="rail__count num">{{ fmtCount(item?.stats.comment || 0) }}</span>
    </button>

    <button class="rail__btn" @click="shareCurrent">
      <span class="rail__disc"><Icon name="share" :size="20" /></span>
      <span class="rail__count">分享</span>
    </button>

    <button class="rail__btn" @click="emit('more')">
      <span class="rail__disc"><Icon name="more" :size="20" /></span>
      <span class="rail__count">更多</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import Icon from './Icon.vue';
import {
  commentsState,
  currentItem,
  flow,
  fmtCount,
  giveCoin,
  loadComments,
  settings,
  shareCurrent,
  toggleFav,
  toggleLike,
  ui
} from '../lib/state';

const emit = defineEmits<{ (e: 'more'): void }>();

const item = currentItem;
const bump = ref<'' | 'like' | 'fav'>('');

watch(
  () => flow.liked,
  (value) => {
    if (!value) return;
    bump.value = 'like';
    window.setTimeout(() => (bump.value = ''), 420);
  }
);
watch(
  () => flow.faved,
  (value) => {
    if (!value) return;
    bump.value = 'fav';
    window.setTimeout(() => (bump.value = ''), 420);
  }
);

function openComments(): void {
  ui.sheet = 'comments';
  if (commentsState.itemKey !== `${flow.platform}:${flow.items[flow.index]?.id}`) {
    void loadComments(true);
  }
}

void settings;
</script>

<style scoped>
.rail {
  position: absolute;
  right: 10px;
  bottom: 206px;
  z-index: 22;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
}
.rail__btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  transition: transform var(--sf-t) var(--sf-ease), opacity var(--sf-t);
}
.rail--tuck {
  opacity: 0;
  transform: translateY(18px) scale(0.96);
  pointer-events: none;
}
.rail__btn:active {
  transform: scale(0.9);
}
.rail__disc {
  width: 44px;
  height: 44px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
  background: rgba(12, 14, 20, 0.52);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(14px) saturate(140%);
  box-shadow: 0 10px 24px -12px rgba(0, 0, 0, 0.8);
  transition: all var(--sf-t-fast) var(--sf-ease);
}
.rail--ghost .rail__disc {
  background: rgba(12, 14, 20, 0.24);
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: none;
}
.rail__btn:active .rail__disc {
  background: rgba(255, 255, 255, 0.18);
}
.is-liked .rail__disc {
  color: #ff5c8a;
  border-color: rgba(255, 92, 138, 0.45);
  background: rgba(255, 60, 110, 0.16);
}
.is-faved .rail__disc {
  color: #ffd166;
  border-color: rgba(255, 209, 102, 0.45);
  background: rgba(255, 196, 60, 0.14);
}
.is-coined .rail__disc {
  color: #7ce3c4;
  border-color: rgba(124, 227, 196, 0.4);
}
.rail__count {
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.72);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
  letter-spacing: 0.01em;
}
.is-bump .rail__disc {
  animation: bump 420ms var(--sf-spring);
}
@keyframes bump {
  0% {
    transform: scale(1);
  }
  35% {
    transform: scale(1.28);
  }
  60% {
    transform: scale(0.94);
  }
  100% {
    transform: scale(1);
  }
}
</style>
