<template>
  <div class="sf-page">
    <header class="sf-page__bar">
      <button class="sf-page__back" title="返回" @click="goBack">
        <Icon name="chevronLeft" :size="18" />
      </button>
      <div class="sf-page__title">
        <strong>搜索</strong>
        <span>B 站全站视频搜索</span>
      </div>
      <button class="sf-page__close" title="关闭" @click="goBack">
        <Icon name="close" :size="16" />
      </button>
    </header>
    <div class="search">
'">
    <div class="search">
      <div class="field">
        <Icon name="search" :size="16" />
        <input v-model="keyword" :placeholder="isLinkMode ? '粘贴分享链接或文案' : '搜视频、UP 主、关键词'" @keydown.enter="submit" />
        <button v-if="keyword" class="icon-btn clear" @click="keyword = ''"><Icon name="close" :size="14" /></button>
      </div>

      <div class="row quick-row">
        <button class="pill" @click="paste"><Icon name="copy" :size="12" /> 从剪贴板解析</button>
        <button class="pill" @click="keyword = '猫咪'">猫咪</button>
        <button class="pill" @click="keyword = '编程'">编程</button>
        <button class="pill" @click="keyword = '旅行'">旅行</button>
      </div>

      <div v-if="searchState.history.length && !searchState.items.length" class="history">
        <span class="history__label">最近搜索</span>
        <div class="history__chips">
          <button v-for="word in searchState.history" :key="word" class="chip" @click="quick(word)">{{ word }}</button>
        </div>
      </div>

      <div v-if="searchState.loading" class="skeleton">
        <div v-for="i in 4" :key="i" class="sk-row">
          <div class="skel sk-thumb" />
          <div class="grow">
            <div class="skel sk-line" style="width: 82%" />
            <div class="skel sk-line" style="width: 46%" />
          </div>
        </div>
      </div>

      <div v-else-if="searchState.error" class="err">
        <Icon name="alert" :size="18" />
        <p>{{ searchState.error }}</p>
        <button class="btn-ghost" @click="submit">重试</button>
      </div>

      <ul v-else-if="searchState.items.length" class="results">
        <li v-for="item in searchState.items" :key="item.id">
          <button class="result" @click="play(item)">
            <div class="result__cover">
              <img :src="item.cover" alt="" loading="lazy" @error="hideImg" />
              <span class="result__dur num">{{ fmtTime(item.duration) }}</span>
            </div>
            <div class="result__body">
              <p class="result__title">{{ item.title }}</p>
              <span class="result__author">{{ item.author }}</span>
              <div class="result__stats">
                <span class="num"><Icon name="play" :size="9" /> {{ fmtCount(item.stats.view) }}</span>
                <span class="num"><Icon name="comment" :size="9" /> {{ fmtCount(item.stats.comment) }}</span>
              </div>
            </div>
          </button>
        </li>
      </ul>

      <div v-else class="empty">
        <div class="empty__icon"><Icon name="compass" :size="22" /></div>
        <p class="empty__title">{{ isLinkMode ? '粘贴链接直接播' : '搜点什么' }}</p>
        <p class="empty__text">
          {{ isLinkMode
            ? '在抖音/快手点「分享 → 复制链接」，回来粘贴即可。插件会在容器里跟随跳转并解析直链。'
            : 'B 站搜索不需要登录，输入关键词回车即可。' }}
        </p>
      </div>
    </div>
    </div>
  </div>
</template>

<script setup lang="ts">

/** 独立页面：关闭交给宿主回到打开前的位置。 */
function goBack(): void {
  try {
    void window.aicode.ui.close();
  } catch {
    window.history.back();
  }
}
import { computed, onMounted, ref } from 'vue';
import Icon from './components/Icon.vue';
import type { FeedItem } from '../lib/types';
import {
  flow,
  fmtCount,
  fmtTime,
  playSearchItem,
  pushError,
  pushToast,
  resolveAndPlay,
  runSearch,
  searchState,
  ui
} from './lib/state';

const keyword = ref(searchState.keyword || '');
const isLinkMode = computed(() => flow.platform !== 'bilibili');

function submit(): void {
  const text = keyword.value.trim();
  if (!text) return;
  if (/^https?:\/\//i.test(text) || /douyin|kuaishou|bilibili/i.test(text)) {
    void resolveAndPlay(text);
    return;
  }
  void runSearch(text);
}

function quick(word: string): void {
  keyword.value = word;
  void runSearch(word);
}

async function paste(): Promise<void> {
  try {
    const result = await window.aicode.clipboard.read();
    const text = (result.text || '').trim();
    if (!text) {
      pushToast('剪贴板是空的', 'info');
      return;
    }
    keyword.value = text.slice(0, 80);
    await resolveAndPlay(text);
  } catch (error) {
    pushError(error);
  }
}

function play(item: FeedItem): void {
  playSearchItem(item);
}

function hideImg(event: Event): void {
  (event.target as HTMLImageElement).style.display = 'none';
}

onMounted(() => {
  if (searchState.items.length === 0 && searchState.keyword) keyword.value = searchState.keyword;
});
</script>

<style scoped>
.search {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 6px;
}
.clear {
  width: 26px;
  height: 26px;
}
.quick-row {
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
}
.quick-row .pill {
  height: 28px;
  font-size: 10.5px;
  flex: none;
}

.history__label {
  font-size: 9.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--sf-text-3);
}
.history__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 7px;
}
.chip {
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--sf-line);
  font-size: 10.5px;
  color: var(--sf-text-2);
}

.skeleton {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sk-row {
  display: flex;
  gap: 10px;
}
.sk-thumb {
  width: 104px;
  height: 60px;
  border-radius: 10px;
  flex: none;
}
.sk-line {
  height: 10px;
  margin-bottom: 6px;
}

.results {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.result {
  width: 100%;
  display: flex;
  gap: 10px;
  text-align: left;
}
.result:active {
  opacity: 0.8;
}
.result__cover {
  width: 108px;
  height: 62px;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  flex: none;
  background: rgba(255, 255, 255, 0.06);
}
.result__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.result__dur {
  position: absolute;
  right: 4px;
  bottom: 4px;
  font-size: 9px;
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
}
.result__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 2px 0;
}
.result__title {
  margin: 0;
  font-size: 12px;
  line-height: 1.4;
  font-weight: 550;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.result__author {
  font-size: 10px;
  color: var(--sf-text-3);
}
.result__stats {
  display: flex;
  gap: 10px;
  font-size: 9.5px;
  color: var(--sf-text-3);
  margin-top: auto;
}
.result__stats span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 34px 16px;
  text-align: center;
}
.empty__icon {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.05);
  color: var(--sf-text-3);
}
.empty__title {
  margin: 4px 0 0;
  font-size: 13px;
  font-weight: 600;
}
.empty__text {
  margin: 0;
  font-size: 10.5px;
  color: var(--sf-text-3);
  line-height: 1.55;
  max-width: 280px;
}
.err {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 28px 16px;
  color: #fca5a5;
  text-align: center;
}
.err p {
  margin: 0;
  font-size: 11px;
  color: var(--sf-text-2);
}

.sf-page {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--sf-bg, #0a0b11);
  color: var(--sf-text, #eef1f8);
  padding-bottom: calc(20px + env(safe-area-inset-bottom, 0px));
}
.sf-page__bar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 10px;
  background: rgba(10, 11, 17, 0.82);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--sf-line, rgba(255, 255, 255, 0.08));
}
.sf-page__back,
.sf-page__close {
  width: 32px;
  height: 32px;
  flex: none;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.06);
  color: inherit;
}
.sf-page__back:active,
.sf-page__close:active { background: rgba(255, 255, 255, 0.16); }
.sf-page__title { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.sf-page__title strong { font-size: 15px; font-weight: 650; }
.sf-page__title span { font-size: 10.5px; color: var(--sf-text-3, rgba(238,241,248,.5)); }
</style>
