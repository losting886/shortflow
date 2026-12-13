<template>
  <div class="page">
    <header class="hero">
      <div class="hero__glow" />
      <div class="hero__top">
        <svg viewBox="0 0 32 32" class="hero__logo">
          <defs>
            <linearGradient id="cfgLogo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="var(--sf-flow-1)" />
              <stop offset="100%" stop-color="var(--sf-flow-2)" />
            </linearGradient>
          </defs>
          <rect x="1.6" y="1.6" width="28.8" height="28.8" rx="9.4" fill="none" stroke="url(#cfgLogo)" stroke-width="1.3" />
          <path d="M13 10.6v10.8L23 16z" fill="url(#cfgLogo)" />
        </svg>
        <div class="hero__title">
          <strong>流光 · 短视频</strong>
          <span>ShortFlow <em class="num">v{{ version }}</em></span>
        </div>
        <span class="hero__tag">插件设置</span>
      </div>
      <p class="hero__desc">
        这里的改动会实时同步到流光页面。想刷视频，去侧栏「流光短视频」或聊天页右上角「打开流光」。
      </p>

      <div class="preview">
        <div class="preview__pill">
          <span class="preview__pulse"><i /><i /><i /></span>
          <span class="preview__text"><strong>1 个会话在跑</strong> · 正在写正文</span>
        </div>
        <div class="preview__meta">这就是刷视频时顶部的 AI 状态条</div>
      </div>
    </header>

    <main class="body">
      <section class="card">
        <h2 class="card__title"><Icon name="user" :size="14" /> 账号</h2>
        <div v-for="row in platformRows" :key="row.id" class="plat">
          <span class="plat__dot" :style="{ background: row.color }" />
          <div class="plat__text">
            <strong>{{ row.name }}</strong>
            <span>{{ row.status?.loggedIn ? `${row.status.name || '已登录'} · ${row.cookieKeys} 个字段` : row.hint }}</span>
          </div>
          <span class="plat__state" :class="{ 'is-on': row.status?.loggedIn }">
            {{ row.status?.loggedIn ? '已登录' : '未登录' }}
          </span>
        </div>
        <p class="card__note">
          <Icon name="lock" :size="11" />
          Cookie 存在 Android Keystore，插件只在请求时读取，不会写进明文文件。
        </p>
      </section>

      <section class="card">
        <h2 class="card__title"><Icon name="sliders" :size="14" /> 常用</h2>
        <div v-for="row in quickRows" :key="row.key" class="row">
          <div class="row__text">
            <strong>{{ row.label }}</strong>
            <span>{{ row.desc }}</span>
          </div>
          <button class="switch" :class="{ 'is-on': Boolean(settings[row.key as keyof Settings]) }" @click="toggle(row.key as keyof Settings)">
            <i />
          </button>
        </div>
        <div class="row row--stack">
          <div class="row__text">
            <strong>主题</strong>
            <span>跟随宿主或强制深浅色</span>
          </div>
          <div class="segmented">
            <button :class="{ 'is-on': settings.theme === 'auto' }" @click="set('theme', 'auto')">跟随</button>
            <button :class="{ 'is-on': settings.theme === 'dark' }" @click="set('theme', 'dark')">深色</button>
            <button :class="{ 'is-on': settings.theme === 'light' }" @click="set('theme', 'light')">浅色</button>
          </div>
        </div>
        <div class="row row--stack">
          <div class="row__text">
            <strong>画质</strong>
            <span>游客最高 480P，登录后 720P</span>
          </div>
          <div class="segmented">
            <button v-for="opt in quality" :key="opt.value" :class="{ 'is-on': settings.quality === opt.value }" @click="set('quality', opt.value)">
              {{ opt.label }}
            </button>
          </div>
        </div>
      </section>

      <section class="card">
        <h2 class="card__title"><Icon name="sparkles" :size="14" /> AI 工作台</h2>
        <div class="row">
          <div class="row__text">
            <strong>显示 AI 状态条</strong>
            <span>刷视频时在顶部显示会话在做什么</span>
          </div>
          <button class="switch" :class="{ 'is-on': settings.aiHud }" @click="set('aiHud', !settings.aiHud)"><i /></button>
        </div>
        <div class="row">
          <div class="row__text">
            <strong>显示任务清单</strong>
            <span>从会话的 todo 工具调用里提取</span>
          </div>
          <button class="switch" :class="{ 'is-on': settings.aiShowTodo }" @click="set('aiShowTodo', !settings.aiShowTodo)"><i /></button>
        </div>
        <div class="row">
          <div class="row__text">
            <strong>工具审批</strong>
            <span>在流光里直接允许或拒绝工具调用</span>
          </div>
          <button class="switch" :class="{ 'is-on': settings.aiShowApprovals }" @click="set('aiShowApprovals', !settings.aiShowApprovals)"><i /></button>
        </div>
        <div class="row row--stack">
          <div class="row__text">
            <strong>流式速度</strong>
            <span>正文逐字呈现的节奏</span>
          </div>
          <div class="segmented">
            <button v-for="opt in speeds" :key="opt.value" :class="{ 'is-on': settings.aiStreamSpeed === opt.value }" @click="set('aiStreamSpeed', opt.value)">
              {{ opt.label }}
            </button>
          </div>
        </div>
      </section>

      <section class="card">
        <h2 class="card__title"><Icon name="chart" :size="14" /> 数据</h2>
        <div class="stat">
          <div class="stat__item"><strong class="num">{{ counts.watched }}</strong><span>观看</span></div>
          <div class="stat__item"><strong class="num">{{ counts.likes }}</strong><span>点赞</span></div>
          <div class="stat__item"><strong class="num">{{ counts.favs }}</strong><span>收藏</span></div>
          <div class="stat__item"><strong class="num">{{ counts.minutes }}</strong><span>分钟</span></div>
        </div>
        <button class="link-row" @click="clearHistory">
          <Icon name="trash" :size="13" />
          <span>清空观看记录</span>
          <Icon name="chevronRight" :size="14" class="dim" />
        </button>
        <button class="link-row" @click="copyConfig">
          <Icon name="copy" :size="13" />
          <span>复制当前配置</span>
          <Icon name="chevronRight" :size="14" class="dim" />
        </button>
      </section>

      <p class="foot">
        为 AiCode 打造 · 视频数据来自各平台公开接口<br />
        抖音 / 快手需要分享链接解析，B 站支持直连信息流
      </p>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import Icon from './components/Icon.vue';
import './styles/base.css';
import { DEFAULT_SETTINGS } from '../lib/defaults';
import type { Platform, Settings } from '../lib/types';

const version = '1.0.1';
const settings = reactive<Settings>({ ...DEFAULT_SETTINGS });
const statuses = ref<Record<string, { loggedIn: boolean; name?: string; cookieKeys: number }>>({});
const counts = reactive({ watched: 0, likes: 0, favs: 0, minutes: 0 });

const platformRows = [
  { id: 'bilibili', name: '哔哩哔哩', color: '#FB7299', hint: '支持扫码登录' },
  { id: 'douyin', name: '抖音', color: '#25F4EE', hint: '粘贴 Cookie 或直接用链接' },
  { id: 'kuaishou', name: '快手', color: '#FF6A2B', hint: '粘贴 Cookie 或直接用链接' }
].map((row) => ({ ...row, get status() { return statuses.value[row.id]; } }));

const quickRows = [
  { key: 'autoplay', label: '自动播放', desc: '进入后静音起播' },
  { key: 'muted', label: '默认静音', desc: '避免打扰别人' },
  { key: 'loop', label: '单个循环', desc: '一个视频反复看' },
  { key: 'preloadNext', label: '预加载下一个', desc: '滑动更跟手，更费流量' },
  { key: 'gestureSwipe', label: '上下滑动切换', desc: '短视频核心手势' },
  { key: 'reduceMotion', label: '减少动效', desc: '降低动画幅度' }
];

const quality = [
  { label: '自动', value: 'auto' },
  { label: '省流', value: 'low' },
  { label: '标准', value: 'std' },
  { label: '高清', value: 'high' }
];

const speeds = [
  { label: '慢', value: 'slow' },
  { label: '正常', value: 'normal' },
  { label: '快', value: 'fast' },
  { label: '直出', value: 'instant' }
];

function applyTheme(host: string): void {
  const mode = settings.theme === 'auto' ? host : settings.theme;
  document.documentElement.dataset.mode = mode === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.accent = settings.accent;
  document.documentElement.dataset.motion = settings.reduceMotion ? 'off' : 'on';
}

async function set(key: keyof Settings, value: unknown): Promise<void> {
  (settings as unknown as Record<string, unknown>)[key] = value;
  applyTheme((window as unknown as { __host?: string }).__host || 'dark');
  await window.aicode.invoke('state.patch', { settings: { ...settings } }).catch(() => undefined);
}

function toggle(key: keyof Settings): void {
  void set(key, !settings[key]);
}

async function clearHistory(): Promise<void> {
  await window.aicode.invoke('state.history.clear').catch(() => undefined);
  counts.watched = 0;
  counts.likes = 0;
  counts.favs = 0;
  counts.minutes = 0;
  await window.aicode.toast('观看记录已清空').catch(() => undefined);
}

async function copyConfig(): Promise<void> {
  await window.aicode.clipboard.write(JSON.stringify(settings, null, 2)).catch(() => undefined);
  await window.aicode.toast('配置已复制').catch(() => undefined);
}

onMounted(async () => {
  try {
    const context = await window.aicode.context();
    (window as unknown as { __host?: string }).__host = context.theme || 'dark';
  } catch {
    /* ignore */
  }
  try {
    const data = await window.aicode.invoke<{
      state: { settings: Settings; stats: Record<Platform, { watched: number; seconds: number; likes: number; favs: number }> };
      statuses: Record<string, { loggedIn: boolean; name?: string; cookieKeys: number }>;
    }>('state.load');
    Object.assign(settings, data.state.settings);
    statuses.value = data.statuses || {};
    const stats = data.state.stats;
    // 存档里可能缺某个平台的 stats（旧版本或写入中断），逐项兜底避免整页崩。
    const bi = stats.bilibili || {};
    const dy = stats.douyin || {};
    const ks = stats.kuaishou || {};
    counts.watched = (bi.watched || 0) + (dy.watched || 0) + (ks.watched || 0);
    counts.likes = (bi.likes || 0) + (dy.likes || 0) + (ks.likes || 0);
    counts.favs = (bi.favs || 0) + (dy.favs || 0) + (ks.favs || 0);
    counts.minutes = Math.round(
      ((bi.seconds || 0) + (dy.seconds || 0) + (ks.seconds || 0)) / 60
    );
    applyTheme((window as unknown as { __host?: string }).__host || 'dark');
  } catch {
    /* ignore */
  }
});
</script>

<style scoped>
.page {
  min-height: 100%;
  background: var(--sf-bg);
  padding-bottom: 28px;
}
.hero {
  position: relative;
  padding: 20px 18px 18px;
  overflow: hidden;
  border-bottom: 1px solid var(--sf-line);
}
.hero__glow {
  position: absolute;
  top: -40%; right: -20%; left: -20%;
  height: 220px;
  background: radial-gradient(60% 100% at 30% 0%, rgba(110, 123, 255, 0.22), transparent 70%);
  pointer-events: none;
}
.hero__top {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
}
.hero__logo {
  width: 34px;
  height: 34px;
}
.hero__title {
  flex: 1;
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
.hero__title strong {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.01em;
}
.hero__title span {
  font-size: 10px;
  color: var(--sf-text-3);
  letter-spacing: 0.06em;
}
.hero__title em {
  font-style: normal;
  color: var(--sf-flow-1);
}
.hero__tag {
  font-size: 9.5px;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
}
.hero__desc {
  position: relative;
  margin: 12px 0 0;
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--sf-text-2);
  max-width: 420px;
}

.preview {
  position: relative;
  margin-top: 14px;
  padding: 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--sf-line);
}
.preview__pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--sf-glass-strong);
  border: 1px solid var(--sf-line);
  font-size: 11px;
}
.preview__pulse {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 12px;
}
.preview__pulse i {
  width: 2.5px;
  height: 5px;
  border-radius: 2px;
  background: var(--sf-flow-1);
  animation: eq 1s ease-in-out infinite;
}
.preview__pulse i:nth-child(2) {
  animation-delay: 0.16s;
}
.preview__pulse i:nth-child(3) {
  animation-delay: 0.32s;
}
@keyframes eq {
  0%,
  100% {
    height: 4px;
  }
  50% {
    height: 12px;
  }
}
.preview__text strong {
  font-weight: 650;
}
.preview__meta {
  margin-top: 8px;
  font-size: 9.5px;
  color: var(--sf-text-3);
}

.body {
  padding: 14px 12px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 560px;
  margin: 0 auto;
}
.card {
  padding: 12px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--sf-line);
}
.card__title {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 8px;
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.04em;
  color: var(--sf-text-2);
}
.card__note {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 8px 0 0;
  font-size: 9.5px;
  color: var(--sf-text-3);
  line-height: 1.5;
}
.plat {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 0;
  border-top: 1px solid var(--sf-line);
}
.plat__dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex: none;
}
.plat__text {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.plat__text strong {
  font-size: 11.5px;
}
.plat__text span {
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.plat__state {
  font-size: 9px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--sf-text-3);
}
.plat__state.is-on {
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
}

.row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 0;
  border-top: 1px solid var(--sf-line);
}
.row--stack {
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
}
.row__text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.row__text strong {
  font-size: 11.5px;
  font-weight: 550;
}
.row__text span {
  font-size: 9.5px;
  color: var(--sf-text-3);
}

.stat {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-bottom: 8px;
}
.stat__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  padding: 8px 0;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
}
.stat__item strong {
  font-size: 14px;
  font-weight: 650;
}
.stat__item span {
  font-size: 9px;
  color: var(--sf-text-3);
}
.link-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 9px 0;
  border-top: 1px solid var(--sf-line);
  font-size: 11px;
  color: var(--sf-text-2);
  text-align: left;
}
.link-row span {
  flex: 1;
}

.foot {
  margin: 6px 0 0;
  text-align: center;
  font-size: 9.5px;
  line-height: 1.7;
  color: var(--sf-text-3);
}
</style>
