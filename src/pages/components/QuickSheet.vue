<template>
  <SheetShell title="更多" :subtitle="item ? item.platform === 'bilibili' ? item.id : item.author : ''" icon="grid" max-height="86vh" @close="ui.sheet = ''">
    <div class="quick">
      <div class="block">
        <span class="block__label">画质</span>
        <div class="segmented seg--wrap">
          <button v-for="option in qualities" :key="option.value" :class="{ 'is-on': settings.quality === option.value }" @click="setQuality(option.value)">
            {{ option.label }}
          </button>
        </div>
      </div>

      <div class="block">
        <span class="block__label">倍速</span>
        <div class="segmented seg--wrap">
          <button v-for="rate in rates" :key="rate" :class="{ 'is-on': flow.rate === rate }" @click="setRate(rate)">{{ rate }}×</button>
        </div>
      </div>

      <div class="toggles">
        <button class="toggle" :class="{ 'is-on': flow.danmakuOn }" @click="toggleDanmaku">
          <Icon name="comment" :size="14" />
          <span>弹幕</span>
          <i>{{ flow.danmakuOn ? `${flow.danmaku.length} 条` : '关' }}</i>
        </button>
        <button class="toggle" :class="{ 'is-on': settings.loop }" @click="patchSettings({ loop: !settings.loop }, true)">
          <Icon name="refresh" :size="14" />
          <span>循环</span>
        </button>
        <button class="toggle" :class="{ 'is-on': settings.autoNext }" @click="patchSettings({ autoNext: !settings.autoNext }, true)">
          <Icon name="chevronDown" :size="14" />
          <span>自动下一个</span>
        </button>
        <button class="toggle" :class="{ 'is-on': flow.muted }" @click="mute">
          <Icon :name="flow.muted ? 'volumeOff' : 'volumeOn'" :size="14" />
          <span>{{ flow.muted ? '已静音' : '有声' }}</span>
        </button>
      </div>

      <div class="grid">
        <button v-for="action in actions" :key="action.id" class="cell" :class="{ 'cell--accent': action.accent }" @click="run(action.id)">
          <span class="cell__icon"><Icon :name="action.icon" :size="17" /></span>
          <span class="cell__text">
            <strong>{{ action.label }}</strong>
            <span>{{ action.desc }}</span>
          </span>
        </button>
      </div>

      <div v-if="item" class="meta">
        <div class="meta__row"><span>视频 ID</span><strong class="num">{{ item.id }}</strong></div>
        <div class="meta__row"><span>直链域名</span><strong>{{ host }}</strong></div>
        <div class="meta__row"><span>画质</span><strong>{{ flow.play?.label || '—' }}</strong></div>
        <div class="meta__row"><span>链接有效期</span><strong>{{ expiry }}</strong></div>
        <div class="meta__row"><span>播放状态</span><strong>{{ flow.playing ? '播放中' : '暂停' }}</strong></div>
      </div>
    </div>
  </SheetShell>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import SheetShell from './SheetShell.vue';
import Icon from './Icon.vue';
import type { Settings } from '../../lib/types';
import {
  currentItem,
  flow,
  historyState,
  loadHistory,
  nextVideo,
  openOverlay,
  patchSettings,
  playCurrent,
  pushError,
  pushToast,
  saveProgress,
  setQuality,
  settings,
  shareCurrent,
  toggleDanmaku,
  toggleFav,
  ui
} from '../lib/state';
import { ai, focusSession, refreshAi } from '../lib/ai';
import { rpc } from '../lib/bridge';

const item = currentItem;

const qualities: Array<{ label: string; value: Settings['quality'] }> = [
  { label: '自动', value: 'auto' },
  { label: '省流', value: 'low' },
  { label: '标准', value: 'std' },
  { label: '高清', value: 'high' }
];
const rates = [0.75, 1, 1.25, 1.5, 2];

const actions = [
  { id: 'overlay', label: '悬浮窗', desc: '在其他应用上层继续刷', icon: 'copy', accent: true },
  { id: 'ai', label: '让 AI 看这个视频', desc: '把标题与简介发给当前会话', icon: 'sparkles', accent: true },
  { id: 'save', label: '保存到工作区', desc: 'Downloads/shortflow', icon: 'download' },
  { id: 'note', label: '记一条笔记', desc: '带时间戳存到本地', icon: 'todo' },
  { id: 'copy', label: '复制链接', desc: '标题 + 作者 + 原页面', icon: 'link' },
  { id: 'open', label: '浏览器打开', desc: '交给系统浏览器', icon: 'external' },
  { id: 'fav', label: '收藏', desc: 'B 站默认收藏夹', icon: 'star' },
  { id: 'reload', label: '刷新取流', desc: '直链过期时用', icon: 'refresh' },
  { id: 'search', label: '搜索同类', desc: '按作者名搜索', icon: 'search' },
  { id: 'history', label: '观看记录', desc: '最近看过与统计', icon: 'clock' },
  { id: 'skip', label: '不感兴趣', desc: '直接下一个', icon: 'chevronDown' },
  { id: 'diag', label: '网络诊断', desc: '看每次请求的状态码', icon: 'terminal' }
];

const host = computed(() => {
  const url = flow.play?.url || '';
  const match = /^https?:\/\/([^/]+)/.exec(url);
  return match ? match[1] : '—';
});

const expiry = computed(() => {
  const at = flow.play?.expiresAt || 0;
  if (!at) return '—';
  const left = Math.max(0, Math.round((at - Date.now()) / 60000));
  return `约 ${left} 分钟`;
});

function mute(): void {
  flow.muted = !flow.muted;
  patchSettings({ muted: flow.muted }, true);
}

function setRate(rate: number): void {
  flow.rate = rate;
  patchSettings({ playbackRate: rate }, true);
}

async function run(id: string): Promise<void> {
  const video = item.value;
  if (id === 'overlay') return void openOverlay();
  if (!video) return;
  if (id === 'save') {
    pushToast('开始下载，稍后到 Downloads/shortflow 查看', 'info');
    try {
      const result = await rpc<{ path: string }>('tools.saveVideo', {
        platform: video.platform,
        id: video.id
      });
      pushToast(`已保存：${result.path}`, 'ok');
    } catch (error) {
      pushError(error);
    }
    return;
  }
  if (id === 'note') {
    ui.sheet = 'note';
    return;
  }
  if (id === 'copy') {
    await shareCurrent();
    return;
  }
  if (id === 'open') {
    await window.aicode.ui.openUrl(video.pageUrl).catch(() => pushToast('打开失败', 'error'));
    return;
  }
  if (id === 'fav') {
    await toggleFav();
    return;
  }
  if (id === 'reload') {
    await playCurrent(false);
    pushToast('已重新取流', 'ok');
    return;
  }
  if (id === 'search') {
    ui.sheet = 'search';
    return;
  }
  if (id === 'history') {
    await loadHistory();
    ui.sheet = 'history';
    return;
  }
  if (id === 'skip') {
    ui.sheet = '';
    nextVideo();
    return;
  }
  if (id === 'diag') {
    ui.sheet = 'diag';
    return;
  }
  if (id === 'ai') {
    await askAi();
  }
}

async function askAi(): Promise<void> {
  const video = item.value;
  if (!video) return;
  const text =
    `我在流光里看到一个视频：\n` +
    `标题：${video.title}\n` +
    `作者：${video.author}\n` +
    `链接：${video.pageUrl}\n` +
    `简介：${video.desc || '（无）'}\n\n` +
    `请用三句话提炼它讲了什么，再给一个适合发在评论区的观点。`;
  try {
    await refreshAi(true);
    let session = ai.sessions[0];
    if (!session) {
      const created = await window.aicode.chat.createSession({ title: '流光 · 视频观察' });
      await refreshAi(true);
      session = ai.sessions.find((row) => row.id === created.session.id) || ai.sessions[0];
    }
    if (!session) throw new Error('没有可用会话');
    await window.aicode.chat.sendMessage(session.id, text);
    focusSession(session.id);
    ui.sheet = '';
    pushToast('已发给 AI，顶部可以看到它的思考过程', 'ok');
    await saveProgress(0);
  } catch (error) {
    pushError(error);
  }
}

void historyState;
</script>

<style scoped>
.quick {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-bottom: 8px;
}
.block {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.block__label {
  font-size: 9.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--sf-text-3);
}
.seg--wrap {
  flex-wrap: wrap;
}
.seg--wrap {
  display: flex;
}
.seg--wrap button {
  flex: 1;
  height: 27px;
  padding: 0 11px;
  font-size: 11px;
}

.toggles {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
}
.toggle {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 38px;
  padding: 0 11px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--sf-line);
  font-size: 11px;
  color: var(--sf-text-2);
}
.toggle i {
  margin-left: auto;
  font-style: normal;
  font-size: 9px;
  color: var(--sf-text-3);
}
.toggle.is-on {
  background: var(--sf-flow-soft);
  border-color: var(--sf-flow-1);
  color: var(--sf-text);
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
}
.cell {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--sf-line);
  text-align: left;
  transition: all var(--sf-t-fast);
}
.cell:active {
  background: rgba(255, 255, 255, 0.08);
}
.cell--accent {
  background: linear-gradient(135deg, rgba(110, 123, 255, 0.14), rgba(167, 139, 250, 0.06));
  border-color: rgba(110, 123, 255, 0.28);
}
.cell__icon {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.06);
  color: var(--sf-flow-1);
  flex: none;
}
.cell__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 1px;
}
.cell__text strong {
  font-size: 11.5px;
  font-weight: 550;
}
.cell__text span {
  font-size: 9px;
  color: var(--sf-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.meta {
  border-radius: 12px;
  border: 1px solid var(--sf-line);
  overflow: hidden;
}
.meta__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 11px;
  font-size: 10px;
  color: var(--sf-text-3);
  border-bottom: 1px solid var(--sf-line);
}
.meta__row:last-child {
  border-bottom: none;
}
.meta__row strong {
  font-size: 10px;
  font-weight: 550;
  color: var(--sf-text-2);
  max-width: 60%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
