<template>
  <div class="app" :class="{ 'app--compact': settings.compact, 'has-booterr': Boolean(flow.bootError) }">
    <StageView @paste="ui.sheet = 'search'" />

    <TopBar
      v-if="flow.booted && !ui.immersive"
      @settings="ui.sheet = 'settings'"
      @login="openLogin"
      @search="ui.sheet = 'search'"
    />

    <AiHud v-if="flow.booted && settings.aiHud && !ui.immersive" ref="hudRef" />

    <SideRail v-if="flow.booted" @more="ui.sheet = 'quick'" />
    <BottomInfo
      v-if="flow.booted && !ui.immersive"
      @more="ui.sheet = 'quick'"
      @quality="ui.sheet = 'settings'"
      @note="ui.sheet = 'note'"
      @save="saveVideo"
    />

    <button v-if="ui.immersive" class="exit-immersive glass" @click="ui.immersive = false">
      <Icon name="minimize" :size="16" />
    </button>

    <div v-if="flow.bootError" class="booterr">
      <Icon name="alert" :size="14" />
      <div class="booterr__text">
        <strong>{{ flow.bootError }}</strong>
        <span>视频列表没加载出来，可用功能不受影响。</span>
      </div>
      <button class="booterr__retry" @click="retryBoot">重试</button>
    </div>

    <CommentSheet v-if="ui.sheet === 'comments'" />
    <SettingsSheet v-if="ui.sheet === 'settings'" />
    <LoginSheet v-if="ui.sheet === 'login'" />
    <SearchSheet v-if="ui.sheet === 'search'" />
    <QuickSheet v-if="ui.sheet === 'quick'" />
    <HistorySheet v-if="ui.sheet === 'history'" />
    <DiagSheet v-if="ui.sheet === 'diag'" />
    <NoteSheet v-if="ui.sheet === 'note'" />
    <OnboardSheet v-if="ui.sheet === 'onboard'" />

    <SheetShell v-if="ui.sheet === 'info'" title="说明" icon="info" max-height="80vh" @close="ui.sheet = ''">
      <div class="help">
        <section v-for="section in help" :key="section.title" class="help__section">
          <h3>{{ section.title }}</h3>
          <p v-for="line in section.lines" :key="line">{{ line }}</p>
        </section>
      </div>
    </SheetShell>

    <ToastHost />
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import StageView from './components/StageView.vue';
import TopBar from './components/TopBar.vue';
const AiHud = defineAsyncComponent(() => import('./components/AiHud.vue'));
import SideRail from './components/SideRail.vue';
import BottomInfo from './components/BottomInfo.vue';
// 面板改静态导入：异步 chunk 加载失败时只剩一层模糊遮罩、面板不出现，
// 用户看到的就是「点了设置/搜索没反应」。静态导入把失败暴露在首屏。
import CommentSheet from './components/CommentSheet.vue';
import SettingsSheet from './components/SettingsSheet.vue';
import LoginSheet from './components/LoginSheet.vue';
import SearchSheet from './components/SearchSheet.vue';
import QuickSheet from './components/QuickSheet.vue';
import HistorySheet from './components/HistorySheet.vue';
import DiagSheet from './components/DiagSheet.vue';
import NoteSheet from './components/NoteSheet.vue';
import OnboardSheet from './components/OnboardSheet.vue';
import SheetShell from './components/SheetShell.vue';
import ToastHost from './components/ToastHost.vue';
import Icon from './components/Icon.vue';
import {
  applyTheme,
  currentItem,
  flow,
  flushProgress,
  fmtTime,
  loadFeed,
  nextVideo,
  patchSettings,
  playCurrent,
  prevVideo,
  pushError,
  pushToast,
  refreshAuth,
  saveProgress,
  seekBy,
  selectIndex,
  settings,
  toggleDanmaku,
  toggleLike,
  togglePlay,
  ui,
  videoEl
} from './lib/state';
import { bindAiEvents, focusSession, refreshAi, setPollInterval, startPolling, startStreaming } from './lib/ai';
import { normalizeError, rpc } from './lib/bridge';

const hudRef = ref<InstanceType<typeof AiHud> | null>(null);

const help = [
  {
    title: '快捷键（外接键盘）',
    lines: ['空格 播放/暂停', '↑ ↓ 切换视频', '← → 快退/快进', 'M 静音 · D 弹幕', 'L 点赞 · C 评论 · S 设置 · O 悬浮窗']
  },
  {
    title: '关于数据来源',
    lines: [
      'B 站：官方 Web 接口，热门 / 排行榜 / 搜索 / 评论 / 弹幕均可直连。',
      '抖音、快手：信息流接口需要 a_bogus / __NS_sig3 签名，插件改为「分享链接解析」，稳定且不需要登录。',
      '所有 Cookie 存在宿主 Keystore，插件进程只在请求时读取。'
    ]
  },
  {
    title: '播放不了怎么办',
    lines: [
      '直链有时效（约 25 分钟），在「更多 → 刷新取流」重新获取。',
      '提示 412 / 403 时先在「登录」里补齐 Cookie。',
      '网络诊断里能看到每个请求的状态码与耗时。'
    ]
  }
];

let stopPoll: (() => void) | null = null;
let stopStream: (() => void) | null = null;
let stopEvents: (() => void) | null = null;
let removeBack: (() => void) | null = null;
let hideTimer: number | null = null;
let tickTimer: number | null = null;

function resetChrome(): void {
  ui.showChrome = true;
  if (hideTimer) window.clearTimeout(hideTimer);
  if (!settings.autoHideChrome) return;
  if (!flow.playing) return;
  hideTimer = window.setTimeout(() => {
    if (!ui.aiExpanded && !ui.sheet) ui.showChrome = false;
  }, settings.chromeDelay * 1000);
}

function openLogin(): void {
  ui.loginPlatform = flow.platform;
  ui.sheet = 'login';
}

async function saveVideo(): Promise<void> {
  const item = currentItem.value;
  if (!item) return;
  pushToast('开始下载…', 'info');
  try {
    const result = await rpc<{ path: string }>('tools.saveVideo', { platform: item.platform, id: item.id });
    pushToast(`已保存到 ${result.path}`, 'ok');
  } catch (error) {
    pushError(error);
  }
}

function bootTheme(): void {
  applyTheme((window as unknown as { __sfHostTheme?: string }).__sfHostTheme || 'dark');
}

let booting = false;

/** 7 秒内没有拿到宿主数据就降级：UI 照常可用，只提示运行时没响应。 */
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return new Promise((resolve) => {
    let done = false;
    const timer = window.setTimeout(() => {
      if (done) return;
      done = true;
      resolve(null);
    }, ms);
    promise.then(
      (value) => {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        resolve(value);
      },
      () => {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        resolve(null);
      }
    );
  });
}

async function boot(): Promise<void> {
  if (booting) return;
  booting = true;
  flow.booting = true;
  flow.bootError = '';

  // 主题先落地，避免任何情况下都是一片死黑
  bootTheme();

  try {
    const context = await withTimeout(window.aicode.context(), 2500);
    if (context && 'theme' in context) {
      (window as unknown as { __sfHostTheme?: string }).__sfHostTheme =
        (context as { theme?: string }).theme || 'dark';
      bootTheme();
    }
  } catch {
    /* 本地预览没有宿主上下文 */
  }

  const data = await withTimeout(
    rpc<{
      state: { settings: Record<string, unknown>; resume: ResumeLike | null; history: unknown[] };
      statuses: Record<string, unknown>;
    }>('state.load'),
    7000
  );

  if (!data) {
    flow.booting = false;
    flow.bootError = '插件运行时没有响应';
    booting = false;
    return;
  }

  try {
    if (data.state && data.state.settings) Object.assign(settings, data.state.settings);
    if (data.statuses) flow.statuses = data.statuses as typeof flow.statuses;
    flow.platform = settings.lastPlatform || 'bilibili';
    flow.muted = settings.muted;
    flow.rate = settings.playbackRate;
    bootTheme();
    document.documentElement.dataset.stream = settings.aiStreamSpeed;

    const meta = await withTimeout(rpc<{ channels: typeof flow.channels }>('feed.channels'), 4000);
    if (meta && meta.channels) {
      flow.channels = {
        bilibili: [],
        douyin: [],
        kuaishou: [],
        ...meta.channels
      };
    }
    const list = flow.channels[flow.platform] || [];
    flow.channel = settings.channelByPlatform[flow.platform] || list[0]?.id || 'popular';
    flow.booting = false;

    if (!settings.onboarded) {
      ui.sheet = 'onboard';
      booting = false;
      return;
    }

    await loadFeed(true);
    await restoreResume(data.state ? data.state.resume : null);
  } catch (error) {
    pushError(error, '初始化失败');
    flow.bootError = normalizeError(error).message || '初始化失败';
  } finally {
    flow.booting = false;
    booting = false;
  }
}

async function retryBoot(): Promise<void> {
  flow.bootError = '';
  await boot();
}

interface ResumeLike {
  platform: 'bilibili' | 'douyin' | 'kuaishou';
  channel: string;
  item: { id: string; title: string };
  index: number;
  position: number;
}

async function restoreResume(resume: ResumeLike | null): Promise<void> {
  if (!resume || settings.resumeMode === 'off') return;
  try {
    if (resume.platform !== flow.platform) {
      flow.platform = resume.platform;
      flow.channel = resume.channel || flow.channel;
      await loadFeed(true);
    }
    const found = flow.items.findIndex(
      (item) => item.id === resume.item.id && item.platform === resume.platform
    );
    if (found >= 0) {
      if (found === 0) {
        await selectIndex(0, { keepPosition: resume.position });
      } else {
        await selectIndex(found, { keepPosition: resume.position });
      }
    } else {
      flow.items = [resume.item as never, ...flow.items];
      await selectIndex(0, { keepPosition: resume.position });
    }
    flow.resumeHint = `已续播 · 上次看到 ${fmtTime(resume.position)}`;
    window.setTimeout(() => (flow.resumeHint = ''), 4600);
  } catch {
    /* 续播失败不打扰 */
  }
}

function onKey(event: KeyboardEvent): void {
  const target = event.target as HTMLElement;
  if (target && /INPUT|TEXTAREA/.test(target.tagName)) return;
  const key = event.key.toLowerCase();
  if (key === ' ' || key === 'spacebar') {
    event.preventDefault();
    void togglePlay();
    return;
  }
  if (key === 'arrowdown' || key === 'j') {
    event.preventDefault();
    nextVideo();
  } else if (key === 'arrowup' || key === 'k') {
    event.preventDefault();
    prevVideo();
  } else if (key === 'arrowleft') {
    seekBy(-settings.seekStep);
  } else if (key === 'arrowright') {
    seekBy(settings.seekStep);
  } else if (key === 'm') {
    flow.muted = !flow.muted;
    patchSettings({ muted: flow.muted }, true);
  } else if (key === 'd') {
    toggleDanmaku();
  } else if (key === 'l') {
    void toggleLike();
  } else if (key === 'c') {
    ui.sheet = 'comments';
  } else if (key === 's') {
    ui.sheet = 'settings';
  } else if (key === 'o') {
    void rpc('overlay.open', { width: 216, height: 168 }).catch(() => pushToast('悬浮窗打不开，检查浮层权限', 'error'));
  } else if (key === 'f') {
    ui.immersive = !ui.immersive;
  } else if (key === '?') {
    ui.sheet = 'info';
  } else if (key === 'escape') {
    if (ui.sheet) ui.sheet = '';
    else if (ui.immersive) ui.immersive = false;
  }
}

function onVisibility(): void {
  if (document.hidden) {
    (videoEl.value as HTMLVideoElement | null)?.pause();
    void flushProgress();
  } else {
    void saveProgress(200);
  }
}

onMounted(async () => {
  await boot();
  if (new URLSearchParams(location.search).has('debug')) {
    (window as unknown as { __sf?: unknown }).__sf = { ui, flow, settings, ai: null };
  }
  stopStream = startStreaming();
  stopPoll = startPolling();
  stopEvents = bindAiEvents();
  setPollInterval(settings.aiPollMs);
  void refreshAi(true);
  void refreshAuth();
  resetChrome();

  window.addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', onVisibility);
  document.addEventListener('pointerdown', resetChrome, { passive: true });

  tickTimer = window.setInterval(() => {
    if (flow.playing) flow.watchedSeconds += 0;
  }, 1000);

  try {
    removeBack = await window.aicode.ui.onBack(() => {
      if (ui.sheet) {
        ui.sheet = '';
        return true;
      }
      if (ui.immersive) {
        ui.immersive = false;
        return true;
      }
      return false;
    });
  } catch {
    /* 无宿主时忽略 */
  }

  try {
    window.aicode.events.on((event) => {
      if (event.name === 'ui.lifecycle') {
        const payload = event.payload as { visible?: boolean } | null;
        if (payload && payload.visible === false) {
          (videoEl.value as HTMLVideoElement | null)?.pause();
          void flushProgress();
        }
      }
    });
  } catch {
    /* ignore */
  }
});

onBeforeUnmount(() => {
  stopPoll?.();
  stopStream?.();
  stopEvents?.();
  removeBack?.();
  if (hideTimer) window.clearTimeout(hideTimer);
  if (tickTimer) window.clearInterval(tickTimer);
  window.removeEventListener('keydown', onKey);
  document.removeEventListener('visibilitychange', onVisibility);
  void flushProgress();
});

watch(
  () => settings.aiStreamSpeed,
  (value) => (document.documentElement.dataset.stream = value)
);

watch(
  () => settings.aiPollMs,
  (value) => setPollInterval(value)
);

watch(
  () => flow.playing,
  (value) => {
    if (value) resetChrome();
    else ui.showChrome = true;
  }
);

watch(
  () => ui.sheet,
  (value) => {
    if (value) ui.showChrome = true;
  }
);

watch(
  () => ui.aiExpanded,
  (value) => {
    if (!value && hudRef.value) hudRef.value.collapse();
  }
);

watch(
  () => settings.muted,
  (value) => {
    flow.muted = value;
  }
);

void refreshAuth;
void playCurrent;
void focusSession;
</script>

<style scoped>
.app.has-booterr {
  --sf-err-offset: 54px;
}

.app {
  position: relative;
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: var(--sf-void);
}

.exit-immersive {
  position: absolute;
  right: 12px;
  bottom: calc(env(safe-area-inset-bottom, 0px) + 16px);
  z-index: 40;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: var(--sf-text);
}

.booterr {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 60px);
  left: 10px;
  right: 10px;
  z-index: 45;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 11px;
  border-radius: 14px;
  background: rgba(46, 18, 22, 0.94);
  border: 1px solid rgba(248, 113, 113, 0.3);
  color: #fca5a5;
  backdrop-filter: blur(12px);
  animation: fadeUp 240ms var(--sf-ease) both;
}
.booterr__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.booterr__text strong {
  font-size: 11.5px;
  font-weight: 600;
}
.booterr__text span {
  font-size: 9.5px;
  color: rgba(252, 165, 165, 0.72);
}
.booterr__retry {
  flex: none;
  height: 26px;
  padding: 0 11px;
  border-radius: 999px;
  background: rgba(248, 113, 113, 0.2);
  border: 1px solid rgba(248, 113, 113, 0.36);
  color: #fecaca;
  font-size: 10.5px;
  font-weight: 600;
}

.help {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 8px;
}
.help__section h3 {
  margin: 0 0 6px;
  font-size: 12px;
  font-weight: 650;
  color: var(--sf-flow-1);
}
.help__section p {
  margin: 0 0 4px;
  font-size: 11px;
  line-height: 1.6;
  color: var(--sf-text-2);
}
</style>
