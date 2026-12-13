<template>
  <teleport to="body">
    <div class="onb">
      <div class="onb__bg" />
      <div class="onb__dots">
        <i v-for="i in 3" :key="i" :class="{ 'is-on': step >= i }" />
      </div>

      <transition name="step" mode="out-in">
        <!-- 步骤 1：选平台 -->
        <div v-if="step === 1" key="1" class="onb__body">
          <div class="onb__brand">
            <svg viewBox="0 0 32 32" class="onb__logo">
              <defs>
                <linearGradient id="onbLogo" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="var(--sf-flow-1)" />
                  <stop offset="100%" stop-color="var(--sf-flow-2)" />
                </linearGradient>
              </defs>
              <rect x="1.6" y="1.6" width="28.8" height="28.8" rx="9.4" fill="none" stroke="url(#onbLogo)" stroke-width="1.3" />
              <path d="M13 10.6v10.8L23 16z" fill="url(#onbLogo)" />
              <circle cx="23.4" cy="8.8" r="1.6" fill="var(--sf-flow-3)" />
            </svg>
            <span class="onb__badge">v1.0</span>
          </div>
          <h1 class="onb__title">先选一个平台</h1>
          <p class="onb__sub">三个平台可以随时切换，登录状态各自独立。</p>

          <div class="plat-list">
            <button
              v-for="platform in platforms"
              :key="platform.id"
              class="plat"
              :class="{ 'is-on': platform_ === platform.id }"
              :style="{ '--c': platform.color }"
              @click="platform_ = platform.id"
            >
              <span class="plat__icon"><Icon :name="platform.icon" :size="20" /></span>
              <span class="plat__text">
                <strong>{{ platform.name }}</strong>
                <span>{{ platform.desc }}</span>
              </span>
              <span class="plat__mode" :class="`is-${platform.mode}`">{{ platform.modeLabel }}</span>
              <span class="plat__check"><Icon v-if="platform_ === platform.id" name="check" :size="12" /></span>
            </button>
          </div>

          <button class="onb__next btn-primary" @click="step = 2">
            下一步
            <Icon name="chevronRight" :size="15" />
          </button>
          <p class="onb__foot">视频来自各平台公开接口 · Cookie 只存在本机 Keystore</p>
        </div>

        <!-- 步骤 2：登录 -->
        <div v-else-if="step === 2" key="2" class="onb__body">
          <h1 class="onb__title">要不要登录？</h1>
          <p class="onb__sub">不登录也能刷，只是画质会被压到 480P，顺序随机。</p>

          <div class="login-options">
            <button class="opt opt--primary" @click="goLogin">
              <span class="opt__icon"><Icon name="qr" :size="19" /></span>
              <span class="opt__text">
                <strong>{{ loginLabel }}</strong>
                <span>{{ loginHint }}</span>
              </span>
              <Icon name="chevronRight" :size="15" class="dim" />
            </button>
            <button class="opt" @click="skipLogin">
              <span class="opt__icon"><Icon name="eyeOff" :size="19" /></span>
              <span class="opt__text">
                <strong>先随便看看</strong>
                <span>游客模式：低画质、随机顺序、不能点赞</span>
              </span>
              <Icon name="chevronRight" :size="15" class="dim" />
            </button>
          </div>

          <div class="compare">
            <div class="compare__col">
              <span class="compare__head">游客</span>
              <span>480P</span>
              <span>随机顺序</span>
              <span>只看不互动</span>
              <span>评论可读</span>
            </div>
            <div class="compare__col compare__col--on">
              <span class="compare__head">登录</span>
              <span>720P</span>
              <span>正常信息流</span>
              <span>点赞 / 收藏 / 评论</span>
              <span>弹幕更全</span>
            </div>
          </div>

          <button class="onb__next btn-ghost" @click="step = 3">继续</button>
        </div>

        <!-- 步骤 3：玩法 -->
        <div v-else key="3" class="onb__body">
          <h1 class="onb__title">几个手势就够用了</h1>
          <p class="onb__sub">顶部那条会实时显示 AI 在做什么，点开就能追加要求。</p>

          <div class="tips">
            <div v-for="tip in tips" :key="tip.title" class="tip">
              <span class="tip__icon"><Icon :name="tip.icon" :size="17" /></span>
              <div class="tip__text">
                <strong>{{ tip.title }}</strong>
                <span>{{ tip.desc }}</span>
              </div>
            </div>
          </div>

          <div class="theme-pick">
            <span class="theme-pick__label">主题</span>
            <div class="segmented">
              <button :class="{ 'is-on': settings.theme === 'auto' }" @click="patchSettings({ theme: 'auto' }, true)">跟随</button>
              <button :class="{ 'is-on': settings.theme === 'dark' }" @click="patchSettings({ theme: 'dark' }, true)">深色</button>
              <button :class="{ 'is-on': settings.theme === 'light' }" @click="patchSettings({ theme: 'light' }, true)">浅色</button>
            </div>
          </div>

          <button class="onb__next btn-primary" :disabled="finishing" @click="finish">
            <Icon v-if="finishing" name="loader" :size="14" class="spin" />
            <span v-else>开始刷</span>
          </button>
          <button class="onb__skip" @click="finish">直接进入</button>
        </div>
      </transition>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import Icon from './Icon.vue';
import type { Platform } from '../../lib/types';
import { loadFeed, patchSettings, settings, switchPlatform, ui } from '../lib/state';
import { flow } from '../lib/state';

const step = ref(1);
const platform_ = ref<Platform>(flow.platform || 'bilibili');
const finishing = ref(false);

const platforms: Array<{
  id: Platform;
  name: string;
  desc: string;
  icon: string;
  color: string;
  mode: string;
  modeLabel: string;
}> = [
  {
    id: 'bilibili',
    name: '哔哩哔哩',
    desc: '公开接口直连：热门、排行榜、搜索、弹幕、评论',
    icon: 'play',
    color: '#FB7299',
    mode: 'feed',
    modeLabel: '直连'
  },
  {
    id: 'douyin',
    name: '抖音',
    desc: '分享链接解析播放；热榜接口受签名限制',
    icon: 'flame',
    color: '#25F4EE',
    mode: 'link',
    modeLabel: '链接'
  },
  {
    id: 'kuaishou',
    name: '快手',
    desc: '作品链接解析播放，需要 __NS_sig3 的接口已绕过',
    icon: 'bolt',
    color: '#FF6A2B',
    mode: 'link',
    modeLabel: '链接'
  }
];

const tips = [
  { icon: 'arrowUp', title: '上下滑动 / 滚轮', desc: '切换上一个、下一个视频' },
  { icon: 'heart', title: '双击中间', desc: '点赞，并在屏幕上炸一颗心' },
  { icon: 'bolt', title: '长按画面', desc: '临时 2× 快进，松手恢复' },
  { icon: 'sparkles', title: '顶部 AI 条', desc: '看会话在思考什么，随手追加要求' }
];

const loginLabel = computed(() => (platform_.value === 'bilibili' ? '扫码登录 B 站' : '粘贴 Cookie 登录'));
const loginHint = computed(() =>
  platform_.value === 'bilibili' ? '官方 passport 扫码，10 秒完成' : '从浏览器复制 Cookie，插件会自动校验'
);

function goLogin(): void {
  ui.loginPlatform = platform_.value;
  patchSettings({ onboarded: true, lastPlatform: platform_.value }, true);
  ui.sheet = 'login';
  void finish(true);
}

function skipLogin(): void {
  void finish(true);
}

async function finish(keepSheet = false): Promise<void> {
  if (finishing.value) return;
  finishing.value = true;
  patchSettings({ onboarded: true, lastPlatform: platform_.value }, true);
  if (flow.platform !== platform_.value) switchPlatform(platform_.value);
  if (!keepSheet) ui.sheet = '';
  await loadFeed(true);
  finishing.value = false;
}
</script>

<style scoped>
.onb {
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 120;
  display: flex;
  flex-direction: column;
  padding: calc(env(safe-area-inset-top, 0px) + 26px) 20px calc(env(safe-area-inset-bottom, 0px) + 20px);
  background: var(--sf-bg);
  overflow-y: auto;
}
.onb__bg {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  background:
    radial-gradient(70% 46% at 50% -4%, rgba(110, 123, 255, 0.28), transparent 70%),
    radial-gradient(50% 40% at 100% 100%, rgba(167, 139, 250, 0.16), transparent 70%);
  pointer-events: none;
}
.onb__dots {
  display: flex;
  gap: 5px;
  margin-bottom: 22px;
  position: relative;
}
.onb__dots i {
  width: 18px;
  height: 3px;
  border-radius: 3px;
  background: var(--sf-line-2);
  transition: all var(--sf-t) var(--sf-ease);
}
.onb__dots i.is-on {
  background: var(--sf-flow-1);
  width: 26px;
}
.onb__body {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  max-width: 520px;
  width: 100%;
  margin: 0 auto;
}
.onb__brand {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}
.onb__logo {
  width: 34px;
  height: 34px;
}
.onb__badge {
  font-size: 9px;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  letter-spacing: 0.06em;
}
.onb__title {
  margin: 0;
  font-size: 25px;
  line-height: 1.22;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.onb__sub {
  margin: 7px 0 20px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--sf-text-2);
  max-width: 320px;
}

.plat-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.plat {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 12px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--sf-line);
  text-align: left;
  transition: all var(--sf-t) var(--sf-ease);
  position: relative;
  overflow: hidden;
}
.plat::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--c);
  opacity: 0;
  transition: opacity var(--sf-t);
}
.plat.is-on {
  border-color: var(--c);
  background: rgba(255, 255, 255, 0.05);
}
.plat.is-on::before {
  opacity: 1;
}
.plat__icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.08);
  color: var(--c);
  flex: none;
}
.plat__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.plat__text strong {
  font-size: 13.5px;
  font-weight: 650;
}
.plat__text span {
  font-size: 10.5px;
  color: var(--sf-text-3);
  line-height: 1.4;
}
.plat__mode {
  font-size: 9px;
  padding: 2px 6px;
  border-radius: 5px;
  flex: none;
}
.plat__mode.is-feed {
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
}
.plat__mode.is-link {
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
}
.plat__check {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  border: 1px solid var(--sf-line-2);
  display: grid;
  place-items: center;
  flex: none;
  color: var(--sf-bg);
}
.plat.is-on .plat__check {
  background: var(--sf-flow-1);
  border-color: transparent;
  color: #fff;
}

.onb__next {
  margin-top: 22px;
  height: 48px;
  width: 100%;
  font-size: 14px;
}
.onb__foot {
  margin: 14px 0 0;
  text-align: center;
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.onb__skip {
  margin-top: 10px;
  font-size: 11px;
  color: var(--sf-text-3);
  text-align: center;
  padding: 8px;
}

.login-options {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.opt {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 13px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--sf-line);
  text-align: left;
}
.opt--primary {
  background: linear-gradient(135deg, rgba(110, 123, 255, 0.16), rgba(167, 139, 250, 0.08));
  border-color: rgba(110, 123, 255, 0.34);
}
.opt__icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.06);
  color: var(--sf-flow-1);
  flex: none;
}
.opt__text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.opt__text strong {
  font-size: 13px;
}
.opt__text span {
  font-size: 10.5px;
  color: var(--sf-text-3);
}

.compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 14px;
}
.compare__col {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 11px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--sf-line);
  font-size: 10.5px;
  color: var(--sf-text-2);
}
.compare__col--on {
  background: rgba(52, 211, 153, 0.06);
  border-color: rgba(52, 211, 153, 0.24);
}
.compare__head {
  font-size: 9px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--sf-text-3);
}
.compare__col--on .compare__head {
  color: #6ee7b7;
}

.tips {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.tip {
  display: flex;
  gap: 9px;
  padding: 11px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--sf-line);
}
.tip__icon {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  flex: none;
}
.tip__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.tip__text strong {
  font-size: 11.5px;
}
.tip__text span {
  font-size: 9.5px;
  color: var(--sf-text-3);
  line-height: 1.35;
}

.theme-pick {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  padding: 10px 12px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--sf-line);
}
.theme-pick__label {
  font-size: 11.5px;
  color: var(--sf-text-2);
}

.step-enter-active,
.step-leave-active {
  transition: opacity 200ms var(--sf-ease), transform 260ms var(--sf-ease);
}
.step-enter-from {
  opacity: 0;
  transform: translateX(18px);
}
.step-leave-to {
  opacity: 0;
  transform: translateX(-14px);
}
</style>
