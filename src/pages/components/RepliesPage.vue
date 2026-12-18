<template>
  <div class="page">
    <PageHeader title="回复" :subtitle="state.total ? `共 ${fmtCount(state.total)} 条回复` : ''" @back="backPage" />
    <div ref="scrollRef" class="page__body">
      <div v-if="root" class="root">
        <CommentItem
          :comment="root"
          :show-replies="false"
          @like="likeComment"
          @dislike="dislikeComment"
          @reply="replyToRoot"
        />
        <div class="root__divider">
          <span>全部回复</span>
        </div>
      </div>

      <div v-if="state.loading && !state.items.length" class="skeleton">
        <div v-for="i in 4" :key="i" class="sk-row">
          <div class="skel sk-avatar" />
          <div class="grow">
            <div class="skel sk-line" style="width: 30%" />
            <div class="skel sk-line" style="width: 86%" />
          </div>
        </div>
      </div>

      <div v-else-if="state.error && !state.items.length" class="state">
        <span class="state__icon"><Icon name="alert" :size="22" /></span>
        <strong>回复加载失败</strong>
        <p>{{ state.error }}</p>
        <button class="btn-primary" @click="load(true)">重试</button>
      </div>

      <div v-else-if="!state.items.length" class="state">
        <span class="state__icon"><Icon name="comment" :size="22" /></span>
        <strong>还没有人回复</strong>
        <p>来抢个沙发吧。</p>
      </div>

      <ul v-else class="list">
        <li v-for="row in state.items" :key="row.id">
          <CommentItem
            :comment="row"
            :show-replies="false"
            compact
            @like="likeComment"
            @dislike="dislikeComment"
            @reply="replyTo"
          />
          <div class="divider" />
        </li>
      </ul>

      <button v-if="state.next" class="more" :disabled="state.loading" @click="load(false)">
        {{ state.loading ? '加载中…' : '查看更多回复' }}
      </button>
      <div v-if="state.notes.length && state.items.length" class="note">
        <Icon name="info" :size="12" />
        <span>{{ state.notes[0] }}</span>
      </div>

      <div class="flex" />

      <footer class="composer">
        <div v-if="target" class="replybar">
          <span class="ellipsis">回复 @{{ target.user }}</span>
          <button @click="target = null"><Icon name="close" :size="12" /></button>
        </div>
        <div class="composer-row">
          <div class="field">
            <input
              ref="inputRef"
              v-model="draft"
              :placeholder="placeholder"
              maxlength="900"
              enterkeyhint="send"
              @focus="onFocus"
              @keydown.enter.prevent="submit"
            />
          </div>
          <button class="send" :class="{ 'is-on': Boolean(draft.trim()) }" :disabled="sending" @click="submit">
            <Icon :name="sending ? 'loader' : 'send'" :size="16" :class="{ spin: sending }" />
          </button>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref } from 'vue';
import PageHeader from './PageHeader.vue';
import Icon from './Icon.vue';
import CommentItem from './CommentItem.vue';
import type { CommentItem as CommentRow, FeedItem } from '../../lib/types';
import {
  actCommentAdd,
  authed,
  backPage,
  fmtCount,
  normalize,
  pushError,
  pushToast,
  requireLogin,
  rpc
} from '../lib/state';

const props = defineProps<{
  route: { item?: FeedItem; rootId?: string; rootComment?: CommentRow };
}>();

const state = reactive({
  loading: false,
  items: [] as CommentRow[],
  next: null as string | null,
  total: 0,
  notes: [] as string[],
  error: ''
});
const draft = ref('');
const sending = ref(false);
const target = ref<CommentRow | null>(null);
const inputRef = ref<HTMLInputElement | null>(null);

const item = computed<FeedItem | null>(() => props.route.item || null);
const root = computed<CommentRow | null>(() => props.route.rootComment || null);
const placeholder = computed(() => (target.value ? `回复 @${target.value.user}` : '说点什么…'));

async function load(reset = true): Promise<void> {
  if (!item.value || !props.route.rootId || state.loading) return;
  state.loading = true;
  state.error = '';
  if (reset) {
    state.items = [];
    state.next = null;
    state.notes = [];
  }
  try {
    const res = await rpc<{ items: CommentRow[]; next: string | null; total: number; notes: string[] }>('feed.replies', {
      item: item.value,
      rootId: props.route.rootId,
      cursor: reset ? null : state.next
    });
    const known = new Set(state.items.map((row) => row.id));
    state.items = reset ? res.items || [] : state.items.concat((res.items || []).filter((row) => !known.has(row.id)));
    state.next = res.next;
    state.total = res.total || state.items.length;
    state.notes = res.notes || [];
  } catch (error) {
    state.error = normalize(error).message || '回复加载失败';
  } finally {
    state.loading = false;
  }
}

function onFocus(): void {
  if (!authed.value) {
    inputRef.value?.blur();
    requireLogin('回复评论');
  }
}

function replyTo(row: CommentRow): void {
  if (!requireLogin('回复评论')) return;
  target.value = row;
  void nextTick(() => inputRef.value?.focus());
}

function replyToRoot(): void {
  if (!requireLogin('回复评论')) return;
  target.value = null;
  void nextTick(() => inputRef.value?.focus());
}

async function submit(): Promise<void> {
  const text = draft.value.trim();
  if (!text || sending.value || !item.value || !props.route.rootId) return;
  if (!requireLogin('回复评论')) return;
  sending.value = true;
  try {
    const parent = target.value ? target.value.id : props.route.rootId;
    const message = await actCommentAdd(item.value, text, props.route.rootId, parent);
    pushToast(message, 'ok');
    state.items.push({
      id: `local-${Date.now()}`,
      user: '我',
      content: text,
      likes: 0,
      replies: 0,
      time: Date.now(),
      rootId: props.route.rootId
    });
    state.total += 1;
    draft.value = '';
    target.value = null;
  } catch (error) {
    pushError(error, '回复发送失败');
  } finally {
    sending.value = false;
  }
}

async function likeComment(comment: CommentRow): Promise<void> {
  if (!item.value) return;
  if (!requireLogin('点赞评论')) return;
  const next = !comment.liked;
  comment.liked = next;
  comment.likes = Math.max(0, (comment.likes || 0) + (next ? 1 : -1));
  try {
    await rpc('feed.comment.like', { item: item.value, rpid: comment.id, value: next });
  } catch (error) {
    comment.liked = !next;
    comment.likes = Math.max(0, (comment.likes || 0) + (!next ? 1 : -1));
    pushError(error, '点赞失败');
  }
}

function dislikeComment(comment: CommentRow): void {
  void comment;
  pushToast('已记录你的反馈', 'ok');
}

onMounted(() => void load(true));
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--sf-bg);
  color: var(--sf-text);
}
.page__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
}
.root {
  padding: 0 14px 4px;
  background: var(--sf-card);
  border-bottom: 1px solid var(--sf-line);
}
.root__divider {
  padding: 8px 0 10px;
  font-size: 10.5px;
  color: var(--sf-text-3);
}
.list {
  list-style: none;
  margin: 0;
  padding: 0 14px;
}
.divider {
  height: 1px;
  background: var(--sf-line);
  margin-left: 44px;
}
.skeleton {
  padding: 8px 14px;
}
.sk-row {
  display: flex;
  gap: 10px;
  padding: 10px 0;
}
.sk-avatar {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  flex: none;
}
.sk-line {
  height: 10px;
  margin-bottom: 6px;
  border-radius: 6px;
}
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 40px 20px;
  text-align: center;
  color: var(--sf-text-2);
}
.state__icon {
  width: 46px;
  height: 46px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: var(--sf-card-2);
  color: var(--sf-text-3);
}
.state strong {
  font-size: 13px;
  color: var(--sf-text);
}
.state p {
  margin: 0 0 6px;
  font-size: 11px;
  color: var(--sf-text-3);
}
.more {
  align-self: center;
  height: 34px;
  margin: 12px 14px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid var(--sf-line-2);
  color: var(--sf-text-2);
  font-size: 11.5px;
}
.note {
  display: flex;
  gap: 6px;
  margin: 0 14px 10px;
  padding: 7px 9px;
  border-radius: 9px;
  background: var(--sf-flow-soft);
  color: var(--sf-text-2);
  font-size: 10.5px;
}
.flex {
  flex: 1;
  min-height: 8px;
}
.composer {
  position: sticky;
  bottom: 0;
  z-index: 6;
  padding: 8px 10px calc(env(safe-area-inset-bottom, 0px) + 8px);
  background: var(--sf-bg);
  border-top: 1px solid var(--sf-line);
}
.replybar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
  padding: 4px 8px;
  border-radius: 8px;
  background: var(--sf-card-2);
  font-size: 10.5px;
  color: var(--sf-text-2);
}
.replybar button {
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  color: var(--sf-text-3);
}
.composer-row {
  display: flex;
  align-items: center;
  gap: 7px;
}
.field {
  flex: 1;
  min-width: 0;
  height: 40px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  border-radius: 999px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
}
.field:focus-within {
  border-color: var(--sf-flow-1);
}
.field input {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  color: var(--sf-text);
  background: transparent;
}
.field input::placeholder {
  color: var(--sf-text-3);
}
.send {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex: none;
  color: var(--sf-text-3);
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
}
.send.is-on {
  color: #fff;
  background: linear-gradient(135deg, var(--sf-flow-1), var(--sf-flow-2));
  border-color: transparent;
}
</style>
