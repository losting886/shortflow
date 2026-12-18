<template>
  <div class="app">
    <!-- 底部导航 5 个 tab：打开子页面时保留挂载与滚动位置 -->
    <div v-show="ui.pages.length === 0" class="tabs">
      <div v-show="ui.view === 'home'" class="tab">
        <HomeTab />
      </div>
      <div v-show="ui.view === 'hot'" class="tab">
        <HotTab />
      </div>
      <div v-show="ui.view === 'search'" class="tab">
        <SearchTab />
      </div>
      <div v-show="ui.view === 'me'" class="tab">
        <MeTab />
      </div>
      <div v-show="ui.view === 'settings'" class="tab">
        <SettingsTab />
      </div>
      <AppNav />
    </div>

    <!-- 全屏页面栈：详情 / 播放 / 评论 / 回复 / 登录 / 笔记 / 诊断 / 更多，全部是页面而不是弹窗 -->
    <div
      v-for="(route, index) in ui.pages"
      :key="route.key"
      v-show="index === ui.pages.length - 1"
      class="page-layer"
    >
      <DetailView v-if="route.name === 'detail'" :route="route" :active="index === ui.pages.length - 1" />
      <PlayerView v-else-if="route.name === 'player'" :active="index === ui.pages.length - 1" />
      <CommentsPage v-else-if="route.name === 'comments'" :route="route" />
      <RepliesPage v-else-if="route.name === 'replies'" :route="route" />
      <LoginPage v-else-if="route.name === 'login'" :route="route" />
      <NotePage v-else-if="route.name === 'note'" :route="route" />
      <DiagPage v-else-if="route.name === 'diag'" />
      <MorePage v-else-if="route.name === 'more'" :route="route" />
    </div>

    <transition name="fade">
      <div v-if="ui.bootError" class="booterr">
        <Icon name="alert" :size="14" />
        <div class="booterr__text">
          <strong>{{ ui.bootError }}</strong>
          <span>插件运行时没响应，部分功能不可用。</span>
        </div>
        <button class="booterr__retry" @click="retryBoot">重试</button>
      </div>
    </transition>

    <ToastHost />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue';
import AppNav from './components/AppNav.vue';
import HomeTab from './components/HomeTab.vue';
import HotTab from './components/HotTab.vue';
import SearchTab from './components/SearchTab.vue';
import MeTab from './components/MeTab.vue';
import SettingsTab from './components/SettingsTab.vue';
import DetailView from './components/DetailView.vue';
import PlayerView from './components/PlayerView.vue';
import CommentsPage from './components/CommentsPage.vue';
import RepliesPage from './components/RepliesPage.vue';
import LoginPage from './components/LoginPage.vue';
import NotePage from './components/NotePage.vue';
import DiagPage from './components/DiagPage.vue';
import MorePage from './components/MorePage.vue';
import ToastHost from './components/ToastHost.vue';
import Icon from './components/Icon.vue';
import {
  applyTheme,
  backPage,
  flow,
  loadFeed,
  loadUserData,
  openDetail,
  openPage,
  openPlayer,
  refreshAuth,
  refreshOverlayStatus,
  setView,
  settings,
  ui
} from './lib/state';
import { bindAiEvents, refreshAi, setPollInterval, startPolling, startStreaming } from './lib/ai';
import { rpc } from './lib/bridge';

let stopPoll: (() => void) | null = null;
let stopStream: (() => void) | null = null;
let stopEvents: (() => void) | null = null;
let removeBack: (() => void) | null = null;
let booting = false;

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

function bootTheme(host?: string): void {
  const theme = host || document.documentElement.dataset.hostTheme || 'dark';
  applyTheme(theme);
}

async function boot(): Promise<void> {
  if (booting) return;
  booting = true;
  ui.booting = true;
  ui.bootError = '';
  bootTheme();

  try {
    const context = await withTimeout(window.aicode.context(), 2500);
    if (context && 'theme' in context) bootTheme((context as { theme?: string }).theme || 'dark');
  } catch {
    /* 本地预览没有宿主上下文 */
  }

  const data = await withTimeout(
    rpc<{
      state: { settings: Record<string, unknown>; resume: unknown };
      statuses: Record<string, unknown>;
    }>('state.load'),
    7000
  );

  if (!data) {
    ui.booting = false;
    ui.bootError = '插件运行时没有响应';
    booting = false;
    return;
  }

  try {
    if (data.state && data.state.settings) Object.assign(settings, data.state.settings);
    const status = data.statuses && (data.statuses.bilibili as { loggedIn?: boolean } | undefined);
    flow.status = (status as never) || null;
    flow.guest = !status || !status.loggedIn;
    flow.channel = settings.lastChannel || 'popular';
    bootTheme();
    await loadUserData();
    ui.booting = false;
    await loadFeed(true);
    void refreshOverlayStatus();
  } catch (error) {
    ui.bootError = error instanceof Error ? error.message : '初始化失败';
  } finally {
    ui.booting = false;
    booting = false;
  }
}

async function retryBoot(): Promise<void> {
  ui.bootError = '';
  await boot();
}

onMounted(async () => {
  await boot();
  stopStream = startStreaming();
  stopPoll = startPolling();
  stopEvents = bindAiEvents();
  setPollInterval(settings.aiPollMs);
  void refreshAi(true);
  void refreshAuth();

  if (new URLSearchParams(location.search).has('debug')) {
    (window as unknown as { __sf?: unknown }).__sf = {
      ui,
      flow,
      settings,
      setView,
      openDetail,
      openPage,
      openPlayer,
      backPage,
      loadFeed
    };
  }

  try {
    removeBack = await window.aicode.ui.onBack(() => {
      if (ui.pages.length) {
        backPage();
        return true;
      }
      if (ui.view !== 'home') {
        setView('home');
        return true;
      }
      return false;
    });
  } catch {
    /* 没有宿主上下文 */
  }

  try {
    window.aicode.events.on((event) => {
      if (event.name === 'ui.lifecycle') {
        const payload = event.payload as { visible?: boolean } | null;
        if (payload && payload.visible === false) {
          document.querySelectorAll('video').forEach((video) => video.pause());
          flow.player.playing = false;
        } else if (payload && payload.visible === true) {
          void refreshOverlayStatus();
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
});

watch(
  () => settings.aiPollMs,
  (value) => setPollInterval(value)
);
</script>

<style scoped>
.app {
  position: relative;
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: var(--sf-bg);
  color: var(--sf-text);
}
.tabs {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.tab {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}
.page-layer {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 60;
  background: var(--sf-bg);
  overflow: hidden;
}
.booterr {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: calc(env(safe-area-inset-bottom, 0px) + 66px);
  z-index: 85;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 11px;
  border-radius: 14px;
  background: rgba(46, 18, 22, 0.95);
  border: 1px solid rgba(248, 113, 113, 0.3);
  color: #fca5a5;
  box-shadow: var(--sf-shadow);
}
.booterr__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.booterr__text strong {
  font-size: 11.5px;
}
.booterr__text span {
  font-size: 9.5px;
  opacity: 0.75;
}
.booterr__retry {
  height: 26px;
  padding: 0 11px;
  border-radius: 999px;
  background: rgba(248, 113, 113, 0.2);
  border: 1px solid rgba(248, 113, 113, 0.36);
  color: #fecaca;
  font-size: 10.5px;
  font-weight: 600;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 200ms;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
