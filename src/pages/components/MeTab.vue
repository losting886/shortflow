<template>
  <div class="me">
    <div class="me__scroll">
      <section class="profile" :class="{ 'is-on': authed }">
        <div class="profile__avatar">
          <img v-if="flow.status?.avatar" :src="flow.status.avatar" alt="" />
          <Icon v-else name="user" :size="28" />
        </div>
        <div class="profile__text">
          <strong>{{ authed ? flow.status?.name : '还没有登录' }}</strong>
          <span v-if="authed">UID {{ flow.status?.mid || '—' }} · 高清与互动已解锁</span>
          <span v-else>登录后解锁 720P、点赞、收藏、投币与评论</span>
        </div>
        <button v-if="authed" class="profile__btn" @click="doLogout">退出</button>
        <button v-else class="profile__btn profile__btn--primary" @click="openLogin">登录</button>
      </section>

      <section class="stats">
        <div class="stat">
          <strong class="num">{{ flow.stats.watched || 0 }}</strong>
          <span>看过</span>
        </div>
        <div class="stat">
          <strong class="num">{{ Math.round((flow.stats.seconds || 0) / 60) }}</strong>
          <span>分钟</span>
        </div>
        <div class="stat">
          <strong class="num">{{ flow.stats.likes || 0 }}</strong>
          <span>点赞</span>
        </div>
        <div class="stat">
          <strong class="num">{{ flow.stats.favs || 0 }}</strong>
          <span>收藏</span>
        </div>
      </section>

      <section v-if="flow.resume" class="card">
        <div class="card__head">
          <strong><Icon name="replay" :size="13" /> 继续观看</strong>
        </div>
        <button class="resume" @click="continueWatch">
          <div class="resume__cover">
            <img :src="flow.resume.item.cover" alt="" />
            <span class="resume__progress" :style="{ width: `${resumePercent}%` }" />
          </div>
          <div class="resume__text">
            <strong>{{ flow.resume.item.title }}</strong>
            <span>{{ flow.resume.item.author }} · 看到 {{ fmtTime(flow.resume.position) }}</span>
          </div>
        </button>
      </section>

      <section class="card">
        <div class="card__head">
          <strong><Icon name="clock" :size="13" /> 观看记录</strong>
          <button v-if="flow.historyList.length" @click="clearAll">清空</button>
        </div>
        <div v-if="!flow.historyList.length" class="empty">
          <Icon name="clock" :size="20" />
          <span>还没有观看记录</span>
        </div>
        <ul v-else class="list">
          <li v-for="(row, index) in flow.historyList.slice(0, 12)" :key="`${row.id}-${row.at}`" class="item" @click="openHistory(index)">
            <div class="item__cover">
              <img :src="row.cover" alt="" loading="lazy" />
              <span class="item__pos num">{{ fmtTime(row.position) }}</span>
            </div>
            <div class="item__text">
              <strong>{{ row.title }}</strong>
              <span>{{ row.author }} · {{ timeAgo(row.at) }}</span>
            </div>
          </li>
        </ul>
      </section>

      <section class="card">
        <div class="card__head">
          <strong><Icon name="todo" :size="13" /> 我的笔记</strong>
          <span class="grow" />
          <button class="card__link" @click="openNotes">写笔记</button>
        </div>
        <div v-if="!flow.notes.length" class="empty">
          <Icon name="todo" :size="20" />
          <span>播放时点「记笔记」会出现在这里</span>
        </div>
        <ul v-else class="notes">
          <li v-for="note in flow.notes.slice(0, 8)" :key="note.id" class="note">
            <div class="note__head">
              <span class="num">{{ fmtTime(note.position) }}</span>
              <strong>{{ note.title }}</strong>
            </div>
            <p>{{ note.text }}</p>
            <span class="note__time">{{ timeAgo(note.at) }}</span>
          </li>
        </ul>
      </section>

      <section class="card card--menu">
        <button class="menu-item" @click="setView('settings')">
          <Icon name="settings" :size="16" />
          <span>设置</span>
          <Icon name="chevronRight" :size="15" class="dim" />
        </button>
        <button class="menu-item" @click="openPage('diag')">
          <Icon name="terminal" :size="16" />
          <span>网络诊断</span>
          <Icon name="chevronRight" :size="15" class="dim" />
        </button>
      </section>

      <p class="foot">流光 ShortFlow v3.0.0 · 数据只保存在本机</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import Icon from './Icon.vue';
import {
  authed,
  clearHistory,
  currentItem,
  flow,
  fmtTime,
  loadUserData,
  logout,
  openDetail,
  openPage,
  setView,
  timeAgo
} from '../lib/state';

const resumePercent = computed(() => {
  const r = flow.resume;
  if (!r) return 0;
  const total = r.item.duration || 0;
  return total ? Math.min(100, (r.position / total) * 100) : 0;
});

function openLogin(): void {
  openPage('login');
}

function openNotes(): void {
  const item = flow.resume?.item || currentItem.value || null;
  openPage('note', { item: item || undefined, position: flow.resume?.position || 0 });
}

async function doLogout(): Promise<void> {
  await logout();
}

function continueWatch(): void {
  const r = flow.resume;
  if (!r) return;
  openDetail(r.item, r.position);
}

function openHistory(index: number): void {
  const row = flow.historyList[index];
  if (!row) return;
  const item = {
    id: row.id,
    platform: 'bilibili' as const,
    title: row.title,
    author: row.author,
    cover: row.cover,
    duration: row.duration,
    stats: { view: 0, like: 0, comment: 0, share: 0 },
    pageUrl: `https://www.bilibili.com/video/${row.id}`,
    desc: ''
  };
  openDetail(item, row.position);
}

async function clearAll(): Promise<void> {
  await clearHistory();
  await loadUserData();
}

onMounted(() => void loadUserData());
</script>

<style scoped>
.me {
  height: 100%;
  overflow: hidden;
}
.me__scroll {
  height: 100%;
  overflow-y: auto;
  padding: calc(env(safe-area-inset-top, 0px) + 16px) 12px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border-radius: 18px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
}
.profile.is-on {
  background: linear-gradient(135deg, rgba(251, 114, 153, 0.14), var(--sf-card) 60%);
  border-color: rgba(251, 114, 153, 0.24);
}
.profile__avatar {
  width: 52px;
  height: 52px;
  border-radius: 999px;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: var(--sf-card-2);
  color: var(--sf-text-3);
  border: 1px solid var(--sf-line);
  flex: none;
}
.profile__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.profile__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.profile__text strong {
  font-size: 15px;
  font-weight: 650;
}
.profile__text span {
  font-size: 10.5px;
  color: var(--sf-text-3);
  line-height: 1.4;
}
.profile__btn {
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--sf-line-2);
  font-size: 12px;
  color: var(--sf-text-2);
  flex: none;
}
.profile__btn--primary {
  background: var(--sf-plat);
  border-color: transparent;
  color: #fff;
  font-weight: 650;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 11px 0;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
}
.stat strong {
  font-size: 17px;
  font-weight: 700;
}
.stat span {
  font-size: 9.5px;
  color: var(--sf-text-3);
}

.card {
  padding: 12px;
  border-radius: 16px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
}
.card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.card__head strong {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 650;
}
.card__head button {
  font-size: 10.5px;
  color: var(--sf-text-3);
}

.resume {
  width: 100%;
  display: flex;
  gap: 10px;
  align-items: center;
  text-align: left;
}
.resume__cover {
  width: 96px;
  height: 56px;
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
.resume__progress {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  background: var(--sf-flow-1);
}
.resume__text {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.resume__text strong {
  font-size: 12px;
  font-weight: 600;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.resume__text span {
  font-size: 10px;
  color: var(--sf-text-3);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 18px 0;
  color: var(--sf-text-3);
  font-size: 10.5px;
}
.list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.item {
  display: flex;
  gap: 9px;
}
.item__cover {
  width: 88px;
  height: 50px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  flex: none;
  background: var(--sf-card-2);
}
.item__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.item__pos {
  position: absolute;
  right: 3px;
  bottom: 3px;
  padding: 0 4px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  font-size: 8px;
}
.item__text {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.item__text strong {
  font-size: 11.5px;
  font-weight: 550;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.item__text span {
  font-size: 9.5px;
  color: var(--sf-text-3);
}

.notes {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.note {
  padding: 9px 10px;
  border-radius: 10px;
  background: var(--sf-card-2);
  border-left: 2px solid var(--sf-flow-1);
}
.note__head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 9.5px;
  color: var(--sf-flow-1);
}
.note__head strong {
  font-size: 10.5px;
  color: var(--sf-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.note p {
  margin: 4px 0 3px;
  font-size: 11.5px;
  line-height: 1.5;
  white-space: pre-wrap;
}
.note__time {
  font-size: 9px;
  color: var(--sf-text-3);
}

.card--menu {
  padding: 4px 6px;
}
.menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  height: 44px;
  padding: 0 8px;
  font-size: 12.5px;
  color: var(--sf-text);
  border-radius: 10px;
}
.menu-item span {
  flex: 1;
  text-align: left;
}
.menu-item:active {
  background: var(--sf-card-2);
}
.foot {
  text-align: center;
  font-size: 9.5px;
  color: var(--sf-text-3);
  margin: 4px 0 0;
}
.card__link {
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  font-size: 10.5px;
  font-weight: 600;
}
</style>
