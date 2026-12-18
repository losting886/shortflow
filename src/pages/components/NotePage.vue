<template>
  <div class="page">
    <PageHeader title="记一条笔记" :subtitle="subtitle" @back="backPage" />
    <div class="page__scroll">
      <section v-if="!target" class="empty-card">
        <Icon name="todo" :size="22" />
        <strong>还没有选择视频</strong>
        <p>在视频详情页或播放页点「记笔记」即可。</p>
      </section>
      <template v-else>
        <section class="target">
          <div class="target__cover">
            <img v-if="target.cover" :src="target.cover" alt="" />
          </div>
          <div class="target__text">
            <strong class="clamp-2">{{ target.title }}</strong>
            <span>{{ target.author }} · 记录在 {{ fmtTime(position) }}</span>
          </div>
        </section>

        <section class="card">
          <textarea
            ref="areaRef"
            v-model="text"
            class="note__input"
            rows="5"
            maxlength="500"
            placeholder="这一刻你想到什么？会连同视频与时间戳一起保存。"
          />
          <div class="note__row">
            <span class="num">{{ text.length }}/500</span>
            <div class="note__tags">
              <button v-for="t in tags" :key="t" class="pill" @click="append(t)">#{{ t }}</button>
            </div>
          </div>
          <button class="btn-primary note__save" :disabled="!text.trim() || saving" @click="save">
            {{ saving ? '保存中…' : '保存笔记' }}
          </button>
        </section>
      </template>

      <section class="card">
        <div class="card__head">
          <strong><Icon name="todo" :size="14" /> 我的笔记</strong>
          <span class="dim num">{{ flow.notes.length }}</span>
        </div>
        <div v-if="!flow.notes.length" class="empty">
          <Icon name="todo" :size="20" />
          <span>还没有笔记</span>
        </div>
        <ul v-else class="note-list">
          <li v-for="note in flow.notes.slice(0, 30)" :key="note.id">
            <div class="note-list__head">
              <span class="num">{{ fmtTime(note.position) }}</span>
              <strong class="ellipsis">{{ note.title }}</strong>
              <span class="note-list__time">{{ timeAgo(note.at) }}</span>
            </div>
            <p>{{ note.text }}</p>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import PageHeader from './PageHeader.vue';
import Icon from './Icon.vue';
import type { FeedItem } from '../../lib/types';
import {
  backPage,
  currentItem,
  flow,
  fmtTime,
  loadUserData,
  submitNote,
  timeAgo
} from '../lib/state';

const props = defineProps<{ route?: { item?: FeedItem; position?: number } }>();

const text = ref('');
const saving = ref(false);
const areaRef = ref<HTMLTextAreaElement | null>(null);
const tags = ['有启发', '回头看', '选题', '转场'];
const target = computed<FeedItem | null>(() => props.route?.item || currentItem.value || null);
const position = computed(() => props.route?.position ?? flow.player.currentTime ?? 0);
const subtitle = computed(() => (target.value ? `${target.value.title.slice(0, 26)} · ${fmtTime(position.value)}` : ''));

function append(tag: string): void {
  text.value = `${text.value}${text.value ? ' ' : ''}#${tag}`;
}

async function save(): Promise<void> {
  if (!text.value.trim() || saving.value) return;
  saving.value = true;
  const ok = await submitNote(text.value.trim(), target.value, position.value);
  saving.value = false;
  if (ok) {
    text.value = '';
    await loadUserData();
  }
}
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--sf-bg);
  color: var(--sf-text);
}
.page__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 12px 12px calc(env(safe-area-inset-bottom, 0px) + 24px);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.target {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 10px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
}
.target__cover {
  width: 86px;
  height: 50px;
  border-radius: 8px;
  overflow: hidden;
  background: var(--sf-card-2);
  flex: none;
}
.target__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.target__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.target__text strong {
  font-size: 12.5px;
  line-height: 1.4;
}
.target__text span {
  font-size: 10px;
  color: var(--sf-text-3);
}
.card {
  padding: 12px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
}
.card__head strong {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 650;
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 18px 0;
  color: var(--sf-text-3);
  font-size: 11px;
}
.empty-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 34px 16px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  text-align: center;
  color: var(--sf-text-2);
}
.empty-card strong {
  font-size: 13px;
  color: var(--sf-text);
}
.empty-card p {
  margin: 0;
  font-size: 11px;
  color: var(--sf-text-3);
}
.note__input {
  width: 100%;
  resize: none;
  padding: 11px;
  border-radius: 11px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text);
  font-size: 12.5px;
  line-height: 1.6;
}
.note__input:focus {
  border-color: var(--sf-flow-1);
}
.note__input::placeholder {
  color: var(--sf-text-3);
}
.note__row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  color: var(--sf-text-3);
}
.note__tags {
  display: flex;
  gap: 5px;
  overflow-x: auto;
}
.note__tags .pill {
  height: 26px;
  font-size: 10px;
  flex: none;
}
.note__save {
  width: 100%;
  height: 42px;
}
.note-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.note-list li {
  padding: 9px 10px;
  border-radius: 10px;
  background: var(--sf-card-2);
}
.note-list__head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  min-width: 0;
}
.note-list__head .num {
  color: var(--sf-flow-1);
  font-weight: 650;
  flex: none;
}
.note-list__head strong {
  flex: 1;
  min-width: 0;
  font-weight: 600;
}
.note-list__time {
  flex: none;
  color: var(--sf-text-3);
  font-size: 9.5px;
}
.note-list p {
  margin: 5px 0 0;
  font-size: 11.5px;
  line-height: 1.55;
  color: var(--sf-text-2);
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
