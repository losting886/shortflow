<template>
  <SheetShell
    title="评论"
    :subtitle="commentsState.total ? `${commentsState.total} 条 · ${flow.guest ? '游客可读' : '已登录'}` : '还没有人说话'"
    icon="comment"
    max-height="92vh"
    full
    @close="ui.sheet = ''"
  >
    <template #actions>
      <button class="pill sort" @click="toggleSort">
        <Icon :name="commentsState.sort === 'hot' ? 'flame' : 'clock'" :size="12" />
        {{ commentsState.sort === 'hot' ? '热门' : '最新' }}
      </button>
    </template>

    <div v-if="commentsState.notes.length" class="note">
      <Icon name="info" :size="12" />
      <span>{{ commentsState.notes[0] }}</span>
    </div>

    <div v-if="commentsState.loading && !commentsState.items.length" class="skeleton">
      <div v-for="i in 5" :key="i" class="sk-row">
        <div class="skel sk-avatar" />
        <div class="grow">
          <div class="skel sk-line" style="width: 32%" />
          <div class="skel sk-line" style="width: 88%" />
          <div class="skel sk-line" style="width: 62%" />
        </div>
      </div>
    </div>

    <div v-else-if="!commentsState.items.length" class="empty">
      <div class="empty__icon"><Icon name="comment" :size="22" /></div>
      <p class="empty__title">还没有评论</p>
      <p class="empty__text">{{ commentsState.notes[0] || '来做第一个评论的人。' }}</p>
    </div>

    <ul v-else class="list">
      <li v-for="comment in commentsState.items" :key="comment.id" class="cmt">
        <div class="cmt__avatar">
          <img v-if="comment.avatar" :src="comment.avatar" alt="" @error="hideImg" />
          <span v-else>{{ comment.user.slice(0, 1) }}</span>
        </div>
        <div class="cmt__body">
          <div class="cmt__head">
            <strong>{{ comment.user }}</strong>
            <span v-if="comment.isUp" class="up">UP</span>
            <span class="cmt__time">{{ timeAgo(comment.time) }}</span>
          </div>
          <p class="cmt__text">{{ comment.content }}</p>
          <div class="cmt__foot">
            <span v-if="comment.location" class="cmt__loc">{{ comment.location }}</span>
            <span v-if="comment.replies" class="cmt__reply">{{ comment.replies }} 条回复</span>
            <span class="cmt__like">
              <Icon name="heart" :size="11" />
              {{ fmtCount(comment.likes) }}
            </span>
          </div>
        </div>
      </li>
    </ul>

    <button v-if="commentsState.next" class="more" :disabled="commentsState.loading" @click="loadMore">
      <Icon v-if="commentsState.loading" name="loader" :size="14" class="spin" />
      <span>{{ commentsState.loading ? '加载中' : '查看更多评论' }}</span>
    </button>

    <template #footer>
      <div v-if="!authed" class="login-hint">
        <div class="login-hint__text">
          <strong>登录后参与评论</strong>
          <span>{{ flow.statuses[flow.platform]?.loggedIn ? '' : '扫码或粘贴 Cookie，10 秒完成' }}</span>
        </div>
        <button class="btn-primary" @click="ui.sheet = 'login'">去登录</button>
      </div>
      <div v-else class="composer">
        <input
          v-model="commentsState.draft"
          class="composer__input"
          placeholder="说点什么…"
          maxlength="900"
          @keydown.enter="send"
        />
        <button class="btn-primary composer__send" :disabled="!commentsState.draft.trim() || commentsState.sending" @click="send">
          <Icon v-if="commentsState.sending" name="loader" :size="14" class="spin" />
          <span v-else>发送</span>
        </button>
      </div>
    </template>
  </SheetShell>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import SheetShell from './SheetShell.vue';
import Icon from './Icon.vue';
import {
  authed,
  commentsState,
  flow,
  fmtCount,
  loadComments,
  sendComment,
  timeAgo,
  ui
} from '../lib/state';

function toggleSort(): void {
  commentsState.sort = commentsState.sort === 'hot' ? 'new' : 'hot';
  void loadComments(true);
}

function loadMore(): void {
  void loadComments(false);
}

function send(): void {
  void sendComment();
}

function hideImg(event: Event): void {
  (event.target as HTMLImageElement).style.display = 'none';
}

onMounted(() => {
  if (!commentsState.items.length) void loadComments(true);
});
</script>

<style scoped>
.sort {
  height: 28px;
  font-size: 11px;
}
.note {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.2);
  font-size: 10.5px;
  color: #fcd34d;
  margin-bottom: 10px;
  line-height: 1.5;
}

.skeleton {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 6px 0;
}
.sk-row {
  display: flex;
  gap: 10px;
}
.sk-avatar {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  flex: none;
}
.sk-line {
  height: 10px;
  margin-bottom: 6px;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 40px 20px;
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
  font-size: 11px;
  color: var(--sf-text-3);
  max-width: 240px;
  line-height: 1.5;
}

.list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.cmt {
  display: flex;
  gap: 10px;
}
.cmt__avatar {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  flex: none;
  overflow: hidden;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.08);
  color: var(--sf-text-2);
  border: 1px solid var(--sf-line);
}
.cmt__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cmt__body {
  flex: 1;
  min-width: 0;
}
.cmt__head {
  display: flex;
  align-items: center;
  gap: 6px;
}
.cmt__head strong {
  font-size: 11.5px;
  color: var(--sf-text-2);
  font-weight: 600;
}
.up {
  font-size: 8px;
  font-weight: 700;
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
}
.cmt__time {
  font-size: 9.5px;
  color: var(--sf-text-3);
  margin-left: auto;
}
.cmt__text {
  margin: 3px 0 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--sf-text);
  word-break: break-word;
}
.cmt__foot {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 5px;
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.cmt__like {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: auto;
}

.more {
  width: 100%;
  height: 38px;
  margin-top: 16px;
  border-radius: 999px;
  border: 1px dashed var(--sf-line-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11px;
  color: var(--sf-text-2);
}

.login-hint {
  display: flex;
  align-items: center;
  gap: 10px;
}
.login-hint__text {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.login-hint__text strong {
  font-size: 12px;
}
.login-hint__text span {
  font-size: 10px;
  color: var(--sf-text-3);
}
.login-hint .btn-primary {
  height: 36px;
  padding: 0 16px;
  font-size: 12px;
}

.composer {
  display: flex;
  align-items: center;
  gap: 8px;
}
.composer__input {
  flex: 1;
  height: 40px;
  padding: 0 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--sf-line);
  font-size: 12.5px;
}
.composer__input:focus {
  border-color: var(--sf-flow-1);
}
.composer__send {
  height: 40px;
  padding: 0 18px;
  font-size: 12px;
}
</style>
