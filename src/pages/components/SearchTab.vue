<template>
  <div class="search">
    <header class="search__head">
      <div class="field">
        <Icon name="search" :size="16" />
        <input
          v-model="flow.search.keyword"
          placeholder="搜索视频、UP 主"
          enterkeyhint="search"
          confirm-type="search"
          @keydown.enter="submit()"
        />
        <button v-if="flow.search.keyword" class="field__clear" @click="flow.search.keyword = ''">
          <Icon name="close" :size="13" />
        </button>
      </div>
      <button class="search__btn" :disabled="!flow.search.keyword.trim()" @click="submit()">搜索</button>
    </header>

    <div class="search__scroll">
      <template v-if="!flow.search.results.length && !flow.search.loading && !flow.search.error">
        <div v-if="flow.search.history.length" class="block">
          <div class="block__head">
            <strong>搜索历史</strong>
            <button @click="flow.search.history = []">清空</button>
          </div>
          <div class="chips">
            <button v-for="word in flow.search.history" :key="word" class="chip" @click="submit(word)">{{ word }}</button>
          </div>
        </div>

        <div class="block">
          <div class="block__head"><strong>大家都在搜</strong></div>
          <div class="chips">
            <button v-for="word in hotWords" :key="word" class="chip chip--hot" @click="submit(word)">
              <Icon name="flame" :size="11" />
              {{ word }}
            </button>
          </div>
        </div>
      </template>

      <div v-if="flow.search.loading" class="list">
        <div v-for="i in 5" :key="i" class="sk-row">
          <div class="skel sk-cover" />
          <div class="grow">
            <div class="skel sk-line" style="width: 82%" />
            <div class="skel sk-line" style="width: 42%" />
          </div>
        </div>
      </div>

      <div v-else-if="flow.search.error" class="state">
        <span class="state__icon"><Icon name="alert" :size="22" /></span>
        <strong>搜索失败</strong>
        <p>{{ flow.search.error }}</p>
        <button class="btn-primary" @click="submit()">重试</button>
      </div>

      <ul v-else-if="flow.search.results.length" class="list">
        <li v-for="(item, index) in flow.search.results" :key="item.id" class="row" @click="open(item)">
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
            </div>
          </div>
        </li>
      </ul>

      <div v-else-if="searched" class="state">
        <span class="state__icon"><Icon name="compass" :size="22" /></span>
        <strong>没有找到相关视频</strong>
        <p>换个关键词试试。</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import Icon from './Icon.vue';
import { doSearch, flow, fmtCount, fmtTime, loadHotWords, openDetail } from '../lib/state';
import type { FeedItem } from '../../lib/types';

const fallbackWords = ['猫咪', '编程', '游戏', '科普', '音乐', '旅行', '美食', '手书'];
const hotWords = computed(() => (flow.search.hotWords.length ? flow.search.hotWords : fallbackWords));
const searched = computed(() => Boolean(flow.search.keyword) && !flow.search.loading && !flow.search.error && flow.search.results.length === 0);

function submit(word?: string): void {
  if (word) flow.search.keyword = word;
  void doSearch();
}

function open(item: FeedItem): void {
  openDetail(item);
}

onMounted(() => {
  if (!flow.search.hotLoaded) void loadHotWords();
});
</script>

<style scoped>
.search {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.search__head {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: calc(env(safe-area-inset-top, 0px) + 12px) 12px 8px;
}
.field {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-3);
}
.field:focus-within {
  border-color: var(--sf-flow-1);
}
.field input {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  color: var(--sf-text);
}
.field__clear {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: var(--sf-line);
  color: var(--sf-text-2);
}
.search__btn {
  height: 40px;
  padding: 0 14px;
  border-radius: 999px;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  font-size: 12.5px;
  font-weight: 650;
  flex: none;
}
.search__btn:disabled {
  background: var(--sf-card-2);
  color: var(--sf-text-3);
  opacity: 1;
}

.search__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 12px 18px;
}
.block {
  margin-bottom: 18px;
}
.block__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.block__head strong {
  font-size: 12px;
  font-weight: 650;
}
.block__head button {
  font-size: 10.5px;
  color: var(--sf-text-3);
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.chip {
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  font-size: 11.5px;
  color: var(--sf-text-2);
}
.chip--hot {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--sf-flow-1);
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
  gap: 9px;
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
  gap: 9px;
  font-size: 9.5px;
  color: var(--sf-text-3);
  margin-top: auto;
}
.row__stats span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.sk-row {
  display: flex;
  gap: 9px;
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
