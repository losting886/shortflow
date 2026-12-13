<template>
  <header class="top" :class="{ 'top--hidden': !ui.showChrome && !ui.aiExpanded }">
    <div class="top__left glass">
      <div class="brand">
        <svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
          <defs>
            <linearGradient id="sfLogo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="var(--sf-flow-1)" />
              <stop offset="100%" stop-color="var(--sf-flow-2)" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="30" height="30" rx="10" fill="url(#sfLogo)" opacity="0.18" />
          <rect x="1.6" y="1.6" width="28.8" height="28.8" rx="9.4" fill="none" stroke="url(#sfLogo)" stroke-width="1.2" />
          <path d="M13 10.6v10.8L23 16z" fill="url(#sfLogo)" />
          <circle cx="23.4" cy="8.8" r="1.6" fill="var(--sf-flow-3)" />
        </svg>
        <div class="brand__text">
          <strong>流光</strong>
          <span>SHORTFLOW</span>
        </div>
      </div>

      <button class="source" @click="menu = !menu">
        <span class="source__dot" :style="{ background: platformColor }" />
        <span class="source__plat">{{ platformShort }}</span>
        <span class="source__sep">·</span>
        <span class="source__channel">{{ currentChannel?.name || '频道' }}</span>
        <Icon name="chevronDown" :size="12" class="source__chev" />
      </button>
    </div>

    <div class="top__right glass">
      <button class="icon-btn" title="搜索" @click="emit('search')">
        <Icon name="search" :size="19" />
      </button>
      <button class="icon-btn" title="设置" @click="emit('settings')">
        <Icon name="settings" :size="19" />
      </button>
      <button
        class="avatar"
        :class="{ 'avatar--on': Boolean(flow.statuses[flow.platform]?.loggedIn) }"
        title="账号"
        @click="emit('login')"
      >
        <img v-if="flow.statuses[flow.platform]?.avatar" :src="flow.statuses[flow.platform]?.avatar" alt="" />
        <span v-else>{{ avatarText }}</span>
        <i v-if="flow.statuses[flow.platform]?.loggedIn" class="avatar__badge" />
      </button>
    </div>

    <transition name="drop">
      <div v-if="menu" class="menu">
        <button class="menu__backdrop" aria-label="关闭" @click="menu = false" />
        <div class="menu__panel glass">
          <div class="menu__segment">
            <button
              v-for="platform in platforms"
              :key="platform.id"
              class="menu__plat"
              :class="{ 'is-on': flow.platform === platform.id }"
              @click="pickPlatform(platform.id)"
            >
              <i :style="{ background: platform.dot }" />
              {{ platform.short }}
            </button>
          </div>

          <p class="menu__title">{{ platformLabel }} · 频道</p>
          <button
            v-for="channel in channels"
            :key="channel.id"
            class="menu__row"
            :class="{ 'is-on': flow.channel === channel.id }"
            @click="pickChannel(channel.id)"
          >
            <span class="menu__row-main">
              <span class="menu__row-name">{{ channel.name }}</span>
              <span class="menu__row-hint">{{ channel.hint }}</span>
            </span>
            <span class="tag" :class="`tag--${channel.mode}`">{{ modeLabel(channel.mode) }}</span>
            <Icon v-if="flow.channel === channel.id" name="check" :size="15" />
          </button>

          <div class="menu__foot">
            <Icon :name="flow.guest ? 'eyeOff' : 'check'" :size="12" />
            <span>{{ flow.guest ? '游客模式：低画质 + 随机顺序' : '已登录：高清与互动可用' }}</span>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import Icon from './Icon.vue';
import { flow, loadFeed, patchSettings, settings, switchPlatform, ui } from '../lib/state';
import type { Platform } from '../../lib/types';

const emit = defineEmits<{
  (e: 'settings'): void;
  (e: 'login'): void;
  (e: 'search'): void;
}>();

const platforms: Array<{ id: Platform; short: string; dot: string }> = [
  { id: 'bilibili', short: 'B 站', dot: '#FB7299' },
  { id: 'douyin', short: '抖音', dot: '#25F4EE' },
  { id: 'kuaishou', short: '快手', dot: '#FF6A2B' }
];

const menu = ref(false);

const channels = computed(() => flow.channels[flow.platform] || []);
const currentChannel = computed(() => channels.value.find((item) => item.id === flow.channel) || channels.value[0]);
const platformShort = computed(() => platforms.find((item) => item.id === flow.platform)?.short || '');
const platformLabel = computed(() => platforms.find((item) => item.id === flow.platform)?.short || '');
const platformColor = computed(() => platforms.find((item) => item.id === flow.platform)?.dot || '#fff');
const avatarText = computed(() => {
  const name = flow.statuses[flow.platform]?.name;
  if (!name) return '游';
  return name.slice(0, 1).toUpperCase();
});

function modeLabel(mode: string): string {
  return mode === 'feed' ? '直连' : mode === 'link' ? '链接' : '混合';
}

function pickPlatform(platform: Platform): void {
  menu.value = false;
  if (platform === flow.platform) return;
  switchPlatform(platform);
}

function pickChannel(id: string): void {
  menu.value = false;
  if (id === flow.channel) return;
  void loadFeed(true, id);
  flow.danmakuOn = false;
}

void patchSettings;
void settings;
void ui;
</script>

<style scoped>
.top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: calc(env(safe-area-inset-top, 0px) + 9px) 10px 4px;
  transition: transform var(--sf-t) var(--sf-ease), opacity var(--sf-t);
}
.top--hidden {
  transform: translateY(-130%);
  opacity: 0;
}

.top__left {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 8px 5px 7px;
  border-radius: 999px;
  min-width: 0;
  flex: 1;
}
.brand {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: none;
}
.brand__mark {
  width: 27px;
  height: 27px;
  flex: none;
}
.brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1;
  gap: 2px;
}
.brand__text strong {
  font-size: 13.5px;
  letter-spacing: 0.06em;
  font-weight: 700;
}
.brand__text span {
  font-size: 6.5px;
  letter-spacing: 0.2em;
  color: var(--sf-text-3);
}

.source {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid var(--sf-line);
  min-width: 0;
  transition: background var(--sf-t-fast);
}
.source:active {
  background: rgba(255, 255, 255, 0.14);
}
.source__dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  flex: none;
  box-shadow: 0 0 8px currentColor;
}
.source__plat {
  font-size: 11.5px;
  font-weight: 650;
  color: var(--sf-text);
  flex: none;
}
.source__sep {
  font-size: 10px;
  color: var(--sf-text-3);
  flex: none;
}
.source__channel {
  font-size: 11px;
  color: var(--sf-text-2);
  max-width: 62px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.source__chev {
  color: var(--sf-text-3);
  flex: none;
}

.top__right {
  display: flex;
  align-items: center;
  gap: 1px;
  padding: 3px;
  border-radius: 999px;
  flex: none;
}
.top__right .icon-btn {
  width: 36px;
  height: 36px;
}
.avatar {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  margin-left: 1px;
  display: grid;
  place-items: center;
  font-size: 11px;
  font-weight: 700;
  color: var(--sf-text);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.06));
  border: 1px solid var(--sf-line-2);
  position: relative;
  overflow: hidden;
  flex: none;
}
.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.avatar--on {
  border-color: var(--sf-flow-1);
}
.avatar__badge {
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--sf-ok);
  border: 2px solid var(--sf-bg);
}

.menu {
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 40;
}
.menu__backdrop {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  background: rgba(4, 5, 9, 0.4);
}
.menu__panel {
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 60px);
  right: 10px;
  left: 10px;
  max-width: 380px;
  margin-left: auto;
  padding: 8px;
  border-radius: 20px;
  background: var(--sf-glass-strong);
  animation: popIn 180ms var(--sf-ease) both;
}
.menu__segment {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  margin-bottom: 8px;
}
.menu__plat {
  flex: 1;
  height: 30px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 11.5px;
  color: var(--sf-text-2);
  transition: all var(--sf-t-fast);
}
.menu__plat i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  opacity: 0.6;
}
.menu__plat.is-on {
  background: var(--sf-text);
  color: var(--sf-bg);
  font-weight: 650;
}
.menu__plat.is-on i {
  opacity: 1;
}
.menu__title {
  margin: 4px 8px 6px;
  font-size: 9.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--sf-text-3);
}
.menu__row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 10px;
  border-radius: 12px;
  text-align: left;
}
.menu__row:active {
  background: rgba(255, 255, 255, 0.06);
}
.menu__row.is-on {
  background: var(--sf-flow-soft);
}
.menu__row-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.menu__row-name {
  font-size: 12.5px;
  font-weight: 600;
}
.menu__row-hint {
  font-size: 10px;
  color: var(--sf-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tag--feed {
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
}
.tag--link {
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
}
.tag--mixed {
  background: rgba(148, 163, 184, 0.16);
  color: #cbd5e1;
}
.menu__foot {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 6px 8px 2px;
  padding-top: 8px;
  border-top: 1px solid var(--sf-line);
  font-size: 10px;
  color: var(--sf-text-3);
}

.drop-enter-active,
.drop-leave-active {
  transition: opacity 160ms;
}
.drop-enter-from,
.drop-leave-to {
  opacity: 0;
}

@media (max-width: 392px) {
  .brand__text {
    display: none;
  }
  .source__channel {
    max-width: 46px;
  }
}
</style>
