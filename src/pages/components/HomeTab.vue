<template>
  <div class="home">
    <header class="head">
      <button class="searchbar" @click="setView('search')">
        <Icon name="search" :size="16" />
        <span>{{ flow.search.keyword || '搜索视频、UP 主' }}</span>
      </button>
      <button class="head__btn" title="刷新" @click="refresh">
        <Icon name="refresh" :size="18" :class="{ spin: flow.feed.loading }" />
      </button>
      <button class="ava" @click="setView('me')">
        <img v-if="flow.status?.avatar" :src="flow.status.avatar" alt="" />
        <Icon v-else name="user" :size="17" />
      </button>
    </header>

    <div class="channels">
      <button
        v-for="ch in channels"
        :key="ch.id"
        class="channel"
        :class="{ 'is-on': flow.channel === ch.id }"
        @click="switchChannel(ch.id)"
      >
        {{ ch.name }}
      </button>
      <span class="channels__spacer" />
      <button class="channels__toggle" :title="settings.feedColumns === 2 ? '单列' : '双列'" @click="toggleCols">
        <Icon name="grid" :size="15" />
        <span>{{ settings.feedColumns === 2 ? '双列' : '单列' }}</span>
      </button>
    </div>

    <div ref="scrollRef" class="scroll" @scroll.passive="onScroll">
      <div v-if="flow.feed.notes.length && !flow.feed.error" class="notice">
        <Icon name="info" :size="12" />
        <span>{{ flow.feed.notes[0] }}</span>
      </div>

      <button v-if="flow.resume && flow.feed.loaded" class="resume" @click="continueWatch">
        <div class="resume__cover">
          <img :src="flow.resume.item.cover" alt="" />
          <span class="resume__play"><Icon name="play" :size="18" /></span>
        </div>
        <div class="resume__text">
          <span class="resume__tag">继续观看</span>
          <strong>{{ flow.resume.item.title }}</strong>
          <span class="resume__meta">上次看到 {{ fmtTime(flow.resume.position) }}</span>
        </div>
      </button>

      <div v-if="flow.feed.loading && !flow.feed.items.length" class="grid" :class="gridClass">
        <div v-for="i in 8" :key="i" class="skeleton">
          <div class="skel skeleton__cover" />
          <div class="skel skeleton__line" style="width: 88%" />
          <div class="skel skeleton__line" style="width: 52%" />
        </div>
      </div>

      <div v-else-if="flow.feed.error && !flow.feed.items.length" class="error">
        <span class="error__icon"><Icon name="wifiOff" :size="22" /></span>
        <strong>内容没加载出来</strong>
        <p>{{ flow.feed.error }}</p>
        <button class="btn-primary" @click="refresh">重新加载</button>
      </div>

      <div v-else-if="!flow.feed.items.length && flow.feed.loaded" class="error">
        <span class="error__icon"><Icon name="film" :size="22" /></span>
        <strong>这个频道暂时没有内容</strong>
        <p>换一个频道看看，或稍后再刷新。</p>
      </div>

      <div v-else class="grid" :class="gridClass">
        <article v-for="(item, index) in flow.feed.items" :key="item.id" class="card" @click="openItem(item)">
          <div class="card__cover">
            <img :src="item.cover" alt="" loading="lazy" @error="hideImg" />
            <span class="card__dur num">{{ fmtTime(item.duration) }}</span>
            <span v-if="item.tname" class="card__tag">{{ item.tname }}</span>
            <button class="card__more" @click.stop="menuFor = menuFor === item.id ? '' : item.id">
              <Icon name="moreVertical" :size="15" />
            </button>
            <transition name="fade">
              <div v-if="menuFor === item.id" class="card__menu" @click.stop>
                <button @click="act(item, 'share')"><Icon name="share" :size="13" /> 分享</button>
                <button @click="act(item, 'hide')"><Icon name="eyeOff" :size="13" /> 不感兴趣</button>
              </div>
            </transition>
          </div>
          <h3 class="card__title">{{ item.title }}</h3>
          <div class="card__meta">
            <span class="card__up">{{ item.author }}</span>
          </div>
          <div class="card__stats num">
            <span><Icon name="play" :size="10" /> {{ fmtCount(item.stats.view) }}</span>
            <span><Icon name="comment" :size="10" /> {{ fmtCount(item.stats.comment) }}</span>
          </div>
        </article>
      </div>

      <div class="foot">
        <button v-if="flow.feed.next" class="btn-ghost" :disabled="flow.feed.loadingMore" @click="loadMoreFeed">
          <Icon v-if="flow.feed.loadingMore" name="loader" :size="14" class="spin" />
          <span>{{ flow.feed.loadingMore ? '加载中…' : '加载更多' }}</span>
        </button>
        <span v-else-if="flow.feed.items.length" class="dim">没有更多了</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import Icon from './Icon.vue';
import {
  flow,
  fmtCount,
  fmtTime,
  loadFeed,
  loadMoreFeed,
  openDetail,
  patchSettings,
  pushError,
  pushToast,
  rpc,
  setView,
  settings,
  switchChannel
} from '../lib/state';
import type { FeedItem } from '../../lib/types';

const channels = [
  { id: 'popular', name: '推荐' },
  { id: 'ranking', name: '热门' },
  { id: 'weekly', name: '每周必看' }
];

const scrollRef = ref<HTMLElement | null>(null);
const menuFor = ref('');

const gridClass = computed(() => (settings.feedColumns === 1 ? 'grid--one' : 'grid--two'));

function refresh(): void {
  void loadFeed(true);
}

function toggleCols(): void {
  patchSettings({ feedColumns: settings.feedColumns === 2 ? 1 : 2 }, true);
}

function onScroll(): void {
  const el = scrollRef.value;
  if (!el) return;
  if (el.scrollTop + el.clientHeight > el.scrollHeight - 420 && flow.feed.next && !flow.feed.loadingMore) {
    void loadMoreFeed();
  }
  if (menuFor.value && el.scrollTop > 0) menuFor.value = '';
}

function continueWatch(): void {
  const resume = flow.resume;
  if (!resume) return;
  openDetail(resume.item, resume.position);
}

function openItem(item: FeedItem): void {
  openDetail(item);
}

async function act(item: FeedItem, action: string): Promise<void> {
  menuFor.value = '';
  if (action === 'share') {
    try {
      await rpc('feed.share', { item });
      pushToast('链接已复制', 'ok');
    } catch (error) {
      pushError(error);
    }
    return;
  }
  if (action === 'hide') {
    flow.feed.items = flow.feed.items.filter((row) => row.id !== item.id);
    pushToast('已减少此类推荐', 'info');
  }
}

function hideImg(event: Event): void {
  const img = event.target as HTMLImageElement;
  img.style.opacity = '0';
}

onMounted(() => {
  if (!flow.feed.loaded && !flow.feed.loading) void loadFeed(true);
});
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.head {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: calc(env(safe-area-inset-top, 0px) + 10px) 12px 6px;
}
.searchbar {
  flex: 1;
  min-width: 0;
  height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-3);
  font-size: 12.5px;
}
.searchbar span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.head__btn {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: var(--sf-text-2);
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
}
.ava {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-2);
  flex: none;
}
.ava img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.channels {
  flex: none;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 12px 8px;
  overflow-x: auto;
  scrollbar-width: none;
}
.channels::-webkit-scrollbar {
  display: none;
}
.channel {
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  font-size: 12.5px;
  color: var(--sf-text-2);
  white-space: nowrap;
}
.channel.is-on {
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  font-weight: 650;
}
.channels__spacer {
  flex: 1;
}
.channels__toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid var(--sf-line);
  color: var(--sf-text-3);
  font-size: 10.5px;
  white-space: nowrap;
}

.scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 10px 18px;
  -webkit-overflow-scrolling: touch;
}

.notice {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  margin-bottom: 10px;
  border-radius: 10px;
  background: var(--sf-flow-soft);
  color: var(--sf-text-2);
  font-size: 10.5px;
  line-height: 1.45;
}

.resume {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  margin-bottom: 12px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  text-align: left;
}
.resume__cover {
  width: 92px;
  height: 54px;
  border-radius: 9px;
  overflow: hidden;
  position: relative;
  flex: none;
  background: var(--sf-card-2);
}
.resume__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.resume__play {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.36);
  color: #fff;
}
.resume__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.resume__tag {
  font-size: 9.5px;
  color: var(--sf-flow-1);
  font-weight: 600;
}
.resume__text strong {
  font-size: 12px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.resume__meta {
  font-size: 10px;
  color: var(--sf-text-3);
}

.grid {
  display: grid;
  gap: 10px;
}
.grid--two {
  grid-template-columns: 1fr 1fr;
}
.grid--one {
  grid-template-columns: 1fr;
}

.card {
  min-width: 0;
  cursor: pointer;
}
.card__cover {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%;
  border-radius: 10px;
  overflow: hidden;
  background: var(--sf-card-2);
}
.card__cover img {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: opacity var(--sf-t);
}
.card__dur {
  position: absolute;
  right: 5px;
  bottom: 5px;
  padding: 1px 5px;
  border-radius: 5px;
  background: rgba(0, 0, 0, 0.72);
  color: #fff;
  font-size: 9.5px;
}
.card__more {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
  background: rgba(0, 0, 0, 0.36);
  opacity: 0.9;
}
.card__menu {
  position: absolute;
  top: 30px;
  right: 6px;
  width: 116px;
  padding: 4px;
  border-radius: 10px;
  background: var(--sf-glass-strong);
  border: 1px solid var(--sf-line);
  box-shadow: var(--sf-shadow);
  z-index: 3;
}
.card__menu button {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 8px;
  border-radius: 7px;
  font-size: 11px;
  color: var(--sf-text);
}
.card__menu button:active {
  background: rgba(255, 255, 255, 0.08);
}
.card__title {
  margin: 7px 0 0;
  font-size: 12.5px;
  line-height: 1.4;
  font-weight: 550;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card__meta {
  margin-top: 3px;
}
.card__up {
  font-size: 10px;
  color: var(--sf-text-3);
}
.card__stats {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 2px;
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.card__stats span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.skeleton__cover {
  height: 0;
  padding-bottom: 56.25%;
  border-radius: 10px;
  margin-bottom: 7px;
}
.skeleton__line {
  height: 9px;
  border-radius: 4px;
  margin-bottom: 6px;
}

.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 56px 20px;
  text-align: center;
}
.error__icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: var(--sf-card-2);
  color: var(--sf-text-3);
}
.error strong {
  font-size: 13px;
}
.error p {
  margin: 0 0 6px;
  font-size: 11px;
  color: var(--sf-text-3);
  line-height: 1.5;
  max-width: 260px;
}

.foot {
  display: flex;
  justify-content: center;
  padding: 18px 0 6px;
  font-size: 11px;
}
.foot .btn-ghost {
  height: 36px;
  font-size: 11.5px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 140ms;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (min-width: 520px) {
  .grid--two {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

<style scoped>
.card__tag {
  position: absolute;
  left: 6px;
  bottom: 6px;
  max-width: 62%;
  height: 18px;
  padding: 0 5px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: 9px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
