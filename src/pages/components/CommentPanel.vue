<template>
  <div class="cp">
    <div class="cp__head">
      <div class="cp__title">
        <strong>{{ state.sort === 'hot' ? '热门评论' : '最新评论' }}</strong>
        <span v-if="state.total" class="num">{{ fmtCount(state.total) }}</span>
      </div>
      <button class="cp__sort" @click="changeSort">
        <Icon name="sort" :size="13" />
        <span>{{ state.sort === 'hot' ? '按热度' : '按最新' }}</span>
      </button>
    </div>

    <div v-if="state.notes.length && !state.loading" class="cp__note">
      <Icon name="info" :size="12" />
      <span>{{ state.notes[0] }}</span>
    </div>

    <div v-if="state.loading && !state.items.length" class="cp__skeleton">
      <div v-for="i in 4" :key="i" class="sk-row">
        <div class="skel sk-avatar" />
        <div class="grow">
          <div class="skel sk-line" style="width: 28%" />
          <div class="skel sk-line" style="width: 92%" />
          <div class="skel sk-line" style="width: 64%" />
        </div>
      </div>
    </div>

    <div v-else-if="state.error && !state.items.length" class="cp__state">
      <span class="cp__state-icon"><Icon name="alert" :size="22" /></span>
      <strong>评论加载失败</strong>
      <p>{{ state.error }}</p>
      <button class="btn-primary" @click="load(true)">重试</button>
    </div>

    <div v-else-if="!state.items.length" class="cp__state">
      <span class="cp__state-icon"><Icon name="comment" :size="22" /></span>
      <strong>还没有评论</strong>
      <p>来做第一个评论的人吧。</p>
    </div>

    <ul v-else class="cp__list">
      <li v-for="c in state.items" :key="c.id" class="cp__item">
        <CommentItem
          :comment="c"
          @like="likeComment"
          @dislike="dislikeComment"
          @reply="replyTo"
          @open-replies="openReplies"
        />
        <div class="cp__divider" />
      </li>
    </ul>

    <button v-if="state.next" class="cp__more" :disabled="state.loading" @click="load(false)">
      <Icon v-if="state.loading" name="loader" :size="13" class="spin" />
      <span>{{ state.loading ? '加载中…' : '查看更多评论' }}</span>
    </button>
    <button v-else-if="showLoginCta" class="cp__login-cta" @click="goLogin">
      <Icon name="lock" :size="13" />
      <span>登录后查看全部 {{ fmtCount(state.total) }} 条评论</span>
      <Icon name="chevronRight" :size="13" />
    </button>
    <div v-else-if="state.items.length" class="cp__end">— 已经到底了 —</div>

    <div class="cp__flex" />

    <transition name="fade">
      <div v-if="state.emojiOpen" class="cp__emojis">
        <button v-for="emo in emojis" :key="emo" @click="insertEmoji(emo)">{{ emo }}</button>
      </div>
    </transition>

    <footer class="cp__composer">
      <div v-if="state.replyTarget" class="cp__replybar">
        <span class="ellipsis">回复 @{{ state.replyTarget.user }}</span>
        <button @click="state.replyTarget = null"><Icon name="close" :size="12" /></button>
      </div>
      <div class="cp__composer-row">
        <div class="cp__field">
          <input
            ref="inputRef"
            v-model="state.draft"
            :placeholder="placeholder"
            maxlength="900"
            enterkeyhint="send"
            @focus="onFocus"
            @keydown.enter.prevent="submit"
          />
          <button class="cp__emoji-btn" :class="{ 'is-on': state.emojiOpen }" aria-label="表情" @click="state.emojiOpen = !state.emojiOpen">
            <Icon name="smile" :size="19" />
          </button>
        </div>
        <button class="cp__send" :class="{ 'is-on': Boolean(state.draft.trim()) }" :disabled="state.sending" aria-label="发送" @click="submit">
          <Icon :name="state.sending ? 'loader' : 'send'" :size="16" :class="{ spin: state.sending }" />
        </button>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue';
import Icon from './Icon.vue';
import CommentItem from './CommentItem.vue';
import type { CommentItem as CommentRow, FeedItem } from '../../lib/types';
import {
  actCommentAdd,
  authed,
  fmtCount,
  normalize,
  openPage,
  pushError,
  pushToast,
  requireLogin,
  rpc,
  settings
} from '../lib/state';

const props = defineProps<{ item: FeedItem }>();

const state = reactive({
  loading: false,
  items: [] as CommentRow[],
  next: null as string | null,
  total: 0,
  notes: [] as string[],
  sort: (settings.commentSort === 'new' ? 'new' : 'hot') as 'hot' | 'new',
  error: '',
  draft: '',
  sending: false,
  emojiOpen: false,
  replyTarget: null as CommentRow | null
});

const inputRef = ref<HTMLInputElement | null>(null);
const emojis = ['😀', '😂', '🥹', '🤔', '😍', '😭', '😡', '👍', '🎉', '❤️', '🔥', '✨', '🍅', '🐶', '🐱', '🌙'];

const placeholder = computed(() =>
  state.replyTarget ? `回复 @${state.replyTarget.user}` : '勇敢滴少年啊快去创造热评~'
);
const showLoginCta = computed(() => !authed.value && state.items.length > 0 && state.total > state.items.length);

let requestSeq = 0;

async function load(reset = true): Promise<void> {
  if (state.loading) return;
  const seq = ++requestSeq;
  state.loading = true;
  state.error = '';
  if (reset) {
    state.items = [];
    state.next = null;
    state.notes = [];
  }
  try {
    const res = await rpc<{ items: CommentRow[]; next: string | null; total: number; notes: string[] }>('feed.comments', {
      item: props.item,
      cursor: reset ? null : state.next,
      sort: state.sort,
      pageSize: Math.max(10, settings.commentPageSize)
    });
    if (seq !== requestSeq) return;
    if (reset) {
      state.items = res.items || [];
    } else {
      const known = new Set(state.items.map((row) => row.id));
      state.items = state.items.concat((res.items || []).filter((row) => !known.has(row.id)));
    }
    state.next = res.next;
    state.total = res.total || state.items.length;
    state.notes = res.notes || [];
  } catch (error) {
    if (seq !== requestSeq) return;
    state.error = normalize(error).message || '评论加载失败';
  } finally {
    if (seq === requestSeq) state.loading = false;
  }
}

function changeSort(): void {
  state.sort = state.sort === 'hot' ? 'new' : 'hot';
  void load(true);
}

function onFocus(): void {
  if (!authed.value) {
    inputRef.value?.blur();
    requireLogin('发评论');
  }
}

function replyTo(comment: CommentRow): void {
  if (!requireLogin('回复评论')) return;
  state.replyTarget = comment;
  void nextTick(() => inputRef.value?.focus());
}

function insertEmoji(emo: string): void {
  state.draft = `${state.draft}${emo}`;
  if (inputRef.value) inputRef.value.focus();
}

async function submit(): Promise<void> {
  const text = state.draft.trim();
  if (!text || state.sending) return;
  if (!requireLogin('发评论')) return;
  state.sending = true;
  const target = state.replyTarget;
  try {
    const message = await actCommentAdd(
      props.item,
      text,
      target ? target.rootId || target.id : '',
      target ? target.id : ''
    );
    pushToast(message, 'ok');
    state.draft = '';
    state.emojiOpen = false;
    state.replyTarget = null;
    if (target) {
      target.replies = (target.replies || 0) + 1;
      const local: CommentRow = {
        id: `local-${Date.now()}`,
        user: '我',
        content: text,
        likes: 0,
        replies: 0,
        time: Date.now(),
        isOwner: false
      };
      target.replyPreview = (target.replyPreview || []).concat(local).slice(-3);
    } else {
      state.items.unshift({
        id: `local-${Date.now()}`,
        user: '我',
        content: text,
        likes: 0,
        replies: 0,
        time: Date.now()
      });
      state.total += 1;
    }
  } catch (error) {
    pushError(error, '评论发送失败');
  } finally {
    state.sending = false;
  }
}

async function likeComment(comment: CommentRow): Promise<void> {
  if (!requireLogin('点赞评论')) return;
  const next = !comment.liked;
  comment.liked = next;
  comment.likes = Math.max(0, (comment.likes || 0) + (next ? 1 : -1));
  try {
    await rpc('feed.comment.like', { item: props.item, rpid: comment.id, value: next });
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

function openReplies(comment: CommentRow): void {
  openPage('replies', { item: props.item, rootId: comment.id, rootComment: comment });
}

function goLogin(): void {
  openPage('login', { reason: '查看全部评论' });
}

function focusComposer(): void {
  void nextTick(() => inputRef.value?.focus());
}

watch(
  () => props.item.id,
  () => {
    state.replyTarget = null;
    void load(true);
  }
);

onMounted(() => void load(true));

defineExpose({ reload: () => load(true), focusComposer });
</script>

<style scoped>
.cp {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  color: var(--sf-text);
}
.cp__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px 8px;
}
.cp__title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 13px;
}
.cp__title strong {
  font-weight: 700;
}
.cp__title span {
  font-size: 10.5px;
  color: var(--sf-text-3);
}
.cp__sort {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 0 9px;
  border-radius: 999px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-2);
  font-size: 10.5px;
}
.cp__note {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin: 0 14px 6px;
  padding: 7px 9px;
  border-radius: 9px;
  background: var(--sf-flow-soft);
  color: var(--sf-text-2);
  font-size: 10.5px;
  line-height: 1.5;
}
.cp__list {
  list-style: none;
  margin: 0;
  padding: 0 14px;
}
.cp__item {
  padding: 0;
}
.cp__divider {
  height: 1px;
  background: var(--sf-line);
  margin-left: 44px;
}
.cp__skeleton {
  padding: 6px 14px;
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
.cp__state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 44px 20px;
  text-align: center;
  color: var(--sf-text-2);
}
.cp__state-icon {
  width: 46px;
  height: 46px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: var(--sf-card-2);
  color: var(--sf-text-3);
}
.cp__state strong {
  font-size: 13px;
  color: var(--sf-text);
}
.cp__state p {
  margin: 0 0 6px;
  font-size: 11px;
  color: var(--sf-text-3);
}
.cp__more,
.cp__login-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  align-self: center;
  height: 34px;
  margin: 12px 14px 4px;
  padding: 0 16px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
}
.cp__more {
  border: 1px solid var(--sf-line-2);
  color: var(--sf-text-2);
}
.cp__login-cta {
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  border: 1px solid transparent;
}
.cp__end {
  text-align: center;
  font-size: 10px;
  color: var(--sf-text-3);
  padding: 14px 0 6px;
}
.cp__flex {
  flex: 1;
  min-height: 10px;
}
.cp__emojis {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  padding: 6px 12px;
  background: var(--sf-bg);
  border-top: 1px solid var(--sf-line);
}
.cp__emojis button {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  font-size: 19px;
  flex: none;
  display: grid;
  place-items: center;
}
.cp__emojis button:active {
  background: var(--sf-line);
}
.cp__composer {
  position: sticky;
  bottom: 0;
  z-index: 6;
  padding: 8px 10px calc(env(safe-area-inset-bottom, 0px) + 8px);
  background: var(--sf-bg);
  border-top: 1px solid var(--sf-line);
}
.cp__replybar {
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
.cp__replybar button {
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  color: var(--sf-text-3);
}
.cp__composer-row {
  display: flex;
  align-items: center;
  gap: 7px;
}
.cp__field {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 40px;
  padding: 0 6px 0 14px;
  border-radius: 999px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
}
.cp__field:focus-within {
  border-color: var(--sf-flow-1);
}
.cp__field input {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  color: var(--sf-text);
  background: transparent;
}
.cp__field input::placeholder {
  color: var(--sf-text-3);
}
.cp__emoji-btn {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: var(--sf-text-2);
  flex: none;
}
.cp__emoji-btn.is-on {
  color: var(--sf-flow-1);
}
.cp__send {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex: none;
  color: var(--sf-text-3);
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  transition: all var(--sf-t-fast) var(--sf-ease);
}
.cp__send.is-on {
  color: #fff;
  background: linear-gradient(135deg, var(--sf-flow-1), var(--sf-flow-2));
  border-color: transparent;
}
.cp__send:active {
  transform: scale(0.94);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 160ms;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
