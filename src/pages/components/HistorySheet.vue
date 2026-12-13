<template>
  <SheetShell title="观看记录" subtitle="本地保存，不上传" icon="clock" max-height="86vh" @close="ui.sheet = ''">
    <div class="tabs">
      <button v-for="tab in tabs" :key="tab.id" class="tab" :class="{ 'is-on': active === tab.id }" @click="active = tab.id">
        <Icon :name="tab.icon" :size="13" />
        <span>{{ tab.label }}</span>
      </button>
    </div>

    <div v-if="active === 'history'">
      <div v-if="historyState.loading" class="skel" style="height: 90px" />
      <ul v-else-if="historyState.items.length" class="list">
        <li v-for="row in historyState.items" :key="`${row.platform}-${row.id}`" class="row">
          <div class="row__cover">
            <img :src="row.cover" alt="" loading="lazy" @error="hideImg" />
            <span class="row__pos num">{{ fmtTime(row.position) }}</span>
          </div>
          <div class="row__body">
            <p class="row__title">{{ row.title }}</p>
            <span class="row__meta">{{ row.author }} · {{ timeAgo(row.at) }}</span>
            <div class="row__progress">
              <i :style="{ width: `${Math.min(100, (row.position / (row.duration || 1)) * 100)}%` }" />
            </div>
          </div>
        </li>
      </ul>
      <div v-else class="empty">
        <Icon name="clock" :size="22" />
        <p>还没有观看记录</p>
      </div>
      <button v-if="historyState.items.length" class="danger" @click="clearHistory">
        <Icon name="trash" :size="13" />
        清空记录
      </button>
    </div>

    <div v-else-if="active === 'stats'" class="stats">
      <div v-for="platform in platformStats" :key="platform.id" class="stat-card">
        <div class="stat-card__head">
          <span class="stat-card__dot" :style="{ background: platform.color }" />
          <strong>{{ platform.name }}</strong>
          <span class="stat-card__min num">{{ Math.round(platform.seconds / 60) }} 分钟</span>
        </div>
        <div class="stat-card__grid">
          <div><strong class="num">{{ platform.watched }}</strong><span>看过</span></div>
          <div><strong class="num">{{ platform.likes }}</strong><span>点赞</span></div>
          <div><strong class="num">{{ platform.favs }}</strong><span>收藏</span></div>
          <div><strong class="num">{{ platform.comments }}</strong><span>评论</span></div>
        </div>
      </div>
      <p class="stats__note">
        <Icon name="info" :size="11" />
        统计只记录本机在流光里的操作，与平台账号数据无关。
      </p>
    </div>

    <div v-else class="notes">
      <div v-if="!historyState.notes.length" class="empty">
        <Icon name="todo" :size="22" />
        <p>还没有笔记，播放时点「记笔记」</p>
      </div>
      <div v-for="note in historyState.notes" :key="note.id" class="note">
        <div class="note__head">
          <span class="num">{{ fmtTime(note.position) }}</span>
          <strong>{{ note.title }}</strong>
        </div>
        <p class="note__text">{{ note.text }}</p>
        <span class="note__time">{{ timeAgo(note.at) }}</span>
      </div>
    </div>
  </SheetShell>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import SheetShell from './SheetShell.vue';
import Icon from './Icon.vue';
import { clearHistory, fmtTime, historyState, loadHistory, timeAgo, ui } from '../lib/state';

const tabs = [
  { id: 'history', label: '记录', icon: 'clock' },
  { id: 'stats', label: '统计', icon: 'chart' },
  { id: 'notes', label: '笔记', icon: 'todo' }
];
const active = ref('history');

const platformStats = computed(() => {
  const stats = historyState.stats;
  const meta = [
    { id: 'bilibili', name: 'B 站', color: '#FB7299' },
    { id: 'douyin', name: '抖音', color: '#25F4EE' },
    { id: 'kuaishou', name: '快手', color: '#FF6A2B' }
  ];
  return meta.map((row) => ({
    ...row,
    ...(stats ? stats[row.id as 'bilibili'] : { watched: 0, seconds: 0, likes: 0, favs: 0, comments: 0 })
  }));
});

function hideImg(event: Event): void {
  (event.target as HTMLImageElement).style.display = 'none';
}

onMounted(() => void loadHistory());
</script>

<style scoped>
.tabs {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--sf-line);
  margin-bottom: 12px;
}
.tab {
  flex: 1;
  height: 30px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 11px;
  color: var(--sf-text-2);
}
.tab.is-on {
  background: var(--sf-text);
  color: var(--sf-bg);
  font-weight: 600;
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
  gap: 10px;
}
.row__cover {
  width: 96px;
  height: 56px;
  border-radius: 9px;
  overflow: hidden;
  position: relative;
  flex: none;
  background: rgba(255, 255, 255, 0.06);
}
.row__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.row__pos {
  position: absolute;
  right: 4px;
  bottom: 4px;
  font-size: 8.5px;
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.72);
  color: #fff;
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
  font-size: 11.5px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.row__meta {
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.row__progress {
  height: 2px;
  border-radius: 2px;
  background: var(--sf-line-2);
  margin-top: auto;
  overflow: hidden;
}
.row__progress i {
  display: block;
  height: 100%;
  background: var(--sf-flow-1);
}

.danger {
  width: 100%;
  height: 38px;
  margin-top: 14px;
  border-radius: 999px;
  border: 1px solid rgba(248, 113, 113, 0.3);
  color: #fca5a5;
  font-size: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.stats {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.stat-card {
  padding: 11px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--sf-line);
}
.stat-card__head {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 9px;
}
.stat-card__dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
}
.stat-card__head strong {
  font-size: 11.5px;
  flex: 1;
}
.stat-card__min {
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.stat-card__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
.stat-card__grid div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  padding: 6px 0;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
}
.stat-card__grid strong {
  font-size: 13px;
  font-weight: 650;
}
.stat-card__grid span {
  font-size: 8.5px;
  color: var(--sf-text-3);
}
.stats__note {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 2px 0 0;
  font-size: 9.5px;
  color: var(--sf-text-3);
}

.notes {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.note {
  padding: 10px 11px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--sf-line);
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
  font-size: 11px;
  color: var(--sf-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.note__text {
  margin: 5px 0 4px;
  font-size: 11.5px;
  line-height: 1.5;
  white-space: pre-wrap;
}
.note__time {
  font-size: 9px;
  color: var(--sf-text-3);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 34px 16px;
  color: var(--sf-text-3);
}
.empty p {
  margin: 0;
  font-size: 11px;
}
</style>
