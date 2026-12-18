<template>
  <div class="hot">
    <header class="hot__head">
      <div>
        <h1>热门</h1>
        <p>全站排行榜 · 每小时更新</p>
      </div>
      <button class="hot__refresh" @click="refresh">
        <Icon name="refresh" :size="17" :class="{ spin: flow.hot.loading }" />
      </button>
    </header>

    <div class="hot__scroll">
      <div v-if="flow.hot.loading && !flow.hot.items.length" class="list">
        <div v-for="i in 6" :key="i" class="sk-row">
          <div class="skel sk-cover" />
          <div class="grow">
            <div class="skel sk-line" style="width: 86%" />
            <div class="skel sk-line" style="width: 44%" />
          </div>
        </div>
      </div>

      <div v-else-if="flow.hot.error && !flow.hot.items.length" class="state">
        <span class="state__icon"><Icon name="wifiOff" :size="22" /></span>
        <strong>排行榜没加载出来</strong>
        <p>{{ flow.hot.error }}</p>
        <button class="btn-primary" @click="refresh">重新加载</button>
      </div>

      <ul v-else class="list">
        <li v-for="(item, index) in flow.hot.items" :key="item.id" class="row" @click="open(item)">
          <span class="row__rank num" :class="`is-${index + 1}`">{{ index + 1 }}</span>
          <div class="row__cover">
            <img :src="item.cover" alt="" loading="lazy" />
            <span class="row__dur num">{{ fmtTime(item.duration) }}</span>
          </div>
          <div class="row__body">
            <h3 class="row__title">{{ item.title }}</h3>
            <span class="row__up">{{ item.author }}</span>
            <div class="row__stats num">
              <span><Icon name="play" :size="10" /> {{ fmtCount(item.stats.view) }}</span>
              <span><Icon name="comment" :size="10" /> {{ fmtCount(item.stats.comment) }}</span>
              <span v-if="item.tags && item.tags[0]" class="row__tag">{{ item.tags[0] }}</span>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import Icon from './Icon.vue';
import { flow, fmtCount, fmtTime, loadHot, openDetail } from '../lib/state';
import type { FeedItem } from '../../lib/types';

function refresh(): void {
  void loadHot();
}

function open(item: FeedItem): void {
  openDetail(item);
}

onMounted(() => {
  if (!flow.hot.loaded) void loadHot();
});
</script>

<style scoped>
.hot {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.hot__head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: calc(env(safe-area-inset-top, 0px) + 14px) 16px 10px;
}
.hot__head h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.hot__head p {
  margin: 2px 0 0;
  font-size: 10.5px;
  color: var(--sf-text-3);
}
.hot__refresh {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-2);
}

.hot__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 12px 18px;
}
.list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.row {
  display: flex;
  align-items: center;
  gap: 9px;
}
.row__rank {
  width: 20px;
  text-align: center;
  font-size: 15px;
  font-weight: 700;
  color: var(--sf-text-3);
  flex: none;
}
.row__rank.is-1 {
  color: var(--sf-plat);
}
.row__rank.is-2 {
  color: #ff9f43;
}
.row__rank.is-3 {
  color: #ffd166;
}
.row__cover {
  position: relative;
  width: 108px;
  height: 62px;
  border-radius: 9px;
  overflow: hidden;
  flex: none;
  background: var(--sf-card-2);
}
.row__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.row__dur {
  position: absolute;
  right: 4px;
  bottom: 4px;
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.72);
  color: #fff;
  font-size: 8.5px;
}
.row__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.row__title {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.4;
  font-weight: 550;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.row__up {
  font-size: 10px;
  color: var(--sf-text-3);
}
.row__stats {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.row__stats span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.row__tag {
  padding: 0 5px;
  border-radius: 4px;
  background: var(--sf-card-2);
}

.sk-row {
  display: flex;
  gap: 9px;
  align-items: center;
}
.sk-cover {
  width: 108px;
  height: 62px;
  border-radius: 9px;
  flex: none;
}
.sk-line {
  height: 10px;
  margin-bottom: 6px;
}
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 60px 20px;
  text-align: center;
}
.state__icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: var(--sf-card-2);
  color: var(--sf-text-3);
}
.state strong {
  font-size: 13px;
}
.state p {
  margin: 0 0 6px;
  font-size: 11px;
  color: var(--sf-text-3);
}
</style>
