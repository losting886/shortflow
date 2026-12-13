<template>
  <SheetShell
    title="登录"
    subtitle="Cookie 加密存放在宿主 Keystore"
    icon="user"
    max-height="90vh"
    @close="close"
  >
    <div class="login">
      <div class="plat-tabs">
        <button
          v-for="p in platforms"
          :key="p.id"
          class="plat-tab"
          :class="{ 'is-on': tab === p.id }"
          :style="{ '--c': p.color }"
          @click="switchTab(p.id)"
        >
          <span class="plat-tab__dot" />
          <span>{{ p.name }}</span>
          <Icon v-if="flow.statuses[p.id]?.loggedIn" name="check" :size="11" />
        </button>
      </div>

      <div class="status-card" :class="{ 'is-on': flow.statuses[tab]?.loggedIn }">
        <div class="status-card__avatar">
          <img v-if="flow.statuses[tab]?.avatar" :src="flow.statuses[tab]?.avatar" alt="" />
          <span v-else>{{ (flow.statuses[tab]?.name || tabName).slice(0, 1) }}</span>
        </div>
        <div class="status-card__text">
          <strong>{{ flow.statuses[tab]?.loggedIn ? flow.statuses[tab]?.name : '未登录' }}</strong>
          <span v-if="flow.statuses[tab]?.loggedIn">
            Cookie 字段 {{ flow.statuses[tab]?.cookieKeys }} 个 · 高清与互动已解锁
          </span>
          <span v-else-if="tab === 'bilibili'">扫码 10 秒完成，或手动粘贴 Cookie</span>
          <span v-else>可跳过登录，用「粘贴链接」播放</span>
        </div>
        <button v-if="flow.statuses[tab]?.loggedIn" class="logout" @click="doLogout">退出</button>
      </div>

      <!-- B 站扫码 -->
      <section v-if="tab === 'bilibili'" class="qr-card">
        <div class="qr-card__head">
          <div class="row">
            <Icon name="qr" :size="14" />
            <strong>扫码登录</strong>
            <span class="tag">{{ qr.state === 'waiting' ? '等待扫码' : qr.state === 'scanned' ? '已扫码' : qr.state === 'expired' ? '已过期' : '请稍候' }}</span>
          </div>
          <button class="pill" @click="startQr"><Icon name="refresh" :size="12" /> 刷新</button>
        </div>
        <div class="qr-card__body">
          <div class="qr-box" :class="{ 'is-loading': qrLoading }">
            <div v-if="qrLoading" class="qr-box__loading"><span class="spin"><Icon name="loader" :size="20" /></span></div>
            <div v-else-if="qrSvg" class="qr-box__svg" v-html="qrSvg" />
            <div v-else class="qr-box__err" @click="startQr">
              <Icon name="alert" :size="20" />
              <span>二维码获取失败，点此重试</span>
            </div>
            <div v-if="qr.state === 'scanned'" class="qr-box__mask qr-box__mask--ok">
              <Icon name="check" :size="26" />
              <span>已扫码，请在手机上确认</span>
            </div>
            <div v-else-if="qr.state === 'expired'" class="qr-box__mask" @click="startQr">
              <Icon name="refresh" :size="22" />
              <span>二维码已过期，点击刷新</span>
            </div>
          </div>
          <ol class="qr-steps">
            <li>用 B 站 App 扫左侧二维码</li>
            <li>手机上点「确认登录」</li>
            <li>回到这里，自动完成</li>
          </ol>
        </div>
        <p class="qr-note">
          <Icon name="info" :size="11" />
          扫码走的是官方 passport 接口，插件只保存 SESSDATA / bili_jct / DedeUserID。
        </p>
      </section>

      <!-- Cookie 粘贴 -->
      <section class="cookie-card">
        <div class="cookie-card__head">
          <div class="row">
            <Icon name="cookie" :size="14" />
            <strong>手动 Cookie</strong>
          </div>
          <button class="pill" @click="paste"><Icon name="copy" :size="12" /> 从剪贴板</button>
        </div>
        <textarea
          v-model="cookieDraft"
          class="cookie-input"
          rows="3"
          :placeholder="placeholder"
          spellcheck="false"
        />
        <div class="cookie-actions">
          <button class="btn-ghost" @click="openBrowser">
            <Icon name="external" :size="13" />
            去浏览器登录
          </button>
          <button class="btn-primary" :disabled="!cookieDraft.trim() || saving" @click="save">
            <Icon v-if="saving" name="loader" :size="13" class="spin" />
            <span v-else>校验并保存</span>
          </button>
        </div>
        <details class="guide">
          <summary>怎么拿到 Cookie？</summary>
          <ol>
            <li>在电脑浏览器登录 {{ tabName }} 网页版；</li>
            <li>按 F12 → Application / 应用 → Cookies，复制整个 cookie 串；</li>
            <li>粘贴到上面，点「校验并保存」。</li>
          </ol>
          <p>也可以直接粘贴 `Cookie: xxx` 形式的请求头，插件会自动清理格式。</p>
        </details>
      </section>

      <div class="unlock">
        <span class="unlock__title">登录能解锁</span>
        <div class="unlock__grid">
          <div class="unlock__item"><Icon name="quality" :size="14" /><span>720P 高清</span></div>
          <div class="unlock__item"><Icon name="heart" :size="14" /><span>点赞</span></div>
          <div class="unlock__item"><Icon name="star" :size="14" /><span>收藏</span></div>
          <div class="unlock__item"><Icon name="comment" :size="14" /><span>发评论</span></div>
        </div>
      </div>
    </div>
  </SheetShell>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import SheetShell from './SheetShell.vue';
import Icon from './Icon.vue';
import qrcode from 'qrcode-generator';
import type { Platform } from '../../lib/types';
import {
  flow,
  logout,
  pushError,
  pushToast,
  readCookieFromClipboard,
  refreshAuth,
  submitCookie,
  ui
} from '../lib/state';
import { normalizeError, rpc } from '../lib/bridge';

const platforms: Array<{ id: Platform; name: string; color: string }> = [
  { id: 'bilibili', name: 'B 站', color: '#FB7299' },
  { id: 'douyin', name: '抖音', color: '#25F4EE' },
  { id: 'kuaishou', name: '快手', color: '#FF6A2B' }
];

const tab = ref<Platform>(ui.loginPlatform || 'bilibili');
const cookieDraft = ref('');
const saving = ref(false);
const qrLoading = ref(false);
const qrSvg = ref('');
const qr = ref<{ key: string; url: string; state: 'waiting' | 'scanned' | 'confirmed' | 'expired'; message: string }>({
  key: '',
  url: '',
  state: 'waiting',
  message: ''
});

const tabName = computed(() => platforms.find((item) => item.id === tab.value)?.name || '平台');
const placeholder = computed(() =>
  tab.value === 'bilibili'
    ? 'SESSDATA=xxx; bili_jct=xxx; DedeUserID=xxx;'
    : tab.value === 'douyin'
      ? 'ttwid=xxx; odin_tt=xxx; passport_csrf_token=xxx;'
      : 'did=web_xxx; kuaishou.web.cp.api_st=xxx;'
);

let pollTimer: number | null = null;

function clearPoll(): void {
  if (pollTimer) window.clearInterval(pollTimer);
  pollTimer = null;
}

function switchTab(next: Platform): void {
  tab.value = next;
  cookieDraft.value = '';
  clearPoll();
  if (next === 'bilibili') void startQr();
}

async function startQr(): Promise<void> {
  clearPoll();
  qrLoading.value = true;
  qrSvg.value = '';
  qr.value = { key: '', url: '', state: 'waiting', message: '' };
  try {
    const result = await rpc<{ key: string; url: string }>('auth.qr.start');
    qr.value = { key: result.key, url: result.url, state: 'waiting', message: '等待扫码' };
    qrSvg.value = renderQr(result.url);
    pollTimer = window.setInterval(() => void pollQr(), 2200);
  } catch (error) {
    pushError(error);
  } finally {
    qrLoading.value = false;
  }
}

function renderQr(url: string): string {
  try {
    const qrCode = qrcode(0, 'M');
    qrCode.addData(url);
    qrCode.make();
    return qrCode.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  } catch {
    return '';
  }
}

async function pollQr(): Promise<void> {
  if (!qr.value.key) return;
  try {
    const result = await rpc<{
      state: 'waiting' | 'scanned' | 'confirmed' | 'expired';
      message: string;
      status?: unknown;
    }>('auth.qr.poll', { key: qr.value.key });
    qr.value.state = result.state;
    qr.value.message = result.message;
    if (result.state === 'confirmed') {
      clearPoll();
      await refreshAuth('bilibili');
      pushToast(result.message || '登录成功', 'ok');
      window.setTimeout(() => close(), 700);
    }
    if (result.state === 'expired') clearPoll();
  } catch (error) {
    const message = normalizeError(error).message;
    qr.value.message = message;
  }
}

async function save(): Promise<void> {
  saving.value = true;
  const result = await submitCookie(tab.value, cookieDraft.value);
  saving.value = false;
  if (result.ok) {
    cookieDraft.value = '';
    window.setTimeout(() => close(), 500);
  }
}

async function paste(): Promise<void> {
  const result = await readCookieFromClipboard(tab.value);
  if (result.ok) window.setTimeout(() => close(), 500);
}

async function doLogout(): Promise<void> {
  await logout(tab.value);
}

async function openBrowser(): Promise<void> {
  await rpc('auth.openLoginPage', { platform: tab.value }).catch(() => undefined);
}

function close(): void {
  clearPoll();
  ui.sheet = '';
}

watch(tab, (value) => {
  ui.loginPlatform = value;
});

if (tab.value === 'bilibili') void startQr();
onBeforeUnmount(clearPoll);
</script>

<style scoped>
.login {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 8px;
}
.plat-tabs {
  display: flex;
  gap: 6px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--sf-line);
}
.plat-tab {
  flex: 1;
  height: 32px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--sf-text-2);
  transition: all var(--sf-t-fast);
}
.plat-tab__dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--c);
  opacity: 0.55;
}
.plat-tab.is-on {
  background: var(--sf-text);
  color: var(--sf-bg);
  font-weight: 650;
}
.plat-tab.is-on .plat-tab__dot {
  opacity: 1;
}

.status-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--sf-line);
}
.status-card.is-on {
  border-color: var(--sf-ok);
  background: rgba(52, 211, 153, 0.07);
}
.status-card__avatar {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  overflow: hidden;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.08);
  flex: none;
}
.status-card__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.status-card__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.status-card__text strong {
  font-size: 12.5px;
}
.status-card__text span {
  font-size: 10px;
  color: var(--sf-text-3);
  line-height: 1.4;
}
.logout {
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--sf-line-2);
  font-size: 10.5px;
  color: var(--sf-text-2);
}

.qr-card,
.cookie-card {
  padding: 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--sf-line);
}
.qr-card__head,
.cookie-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.qr-card__head strong,
.cookie-card__head strong {
  font-size: 12px;
}
.qr-card__head .tag {
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
}
.qr-card__body {
  display: flex;
  gap: 14px;
  align-items: center;
}
.qr-box {
  width: 132px;
  height: 132px;
  border-radius: 12px;
  background: #fff;
  padding: 6px;
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  overflow: hidden;
}
.qr-box__svg {
  width: 100%;
  height: 100%;
}
.qr-box__svg :deep(svg) {
  width: 100%;
  height: 100%;
  display: block;
}
.qr-box__loading {
  color: #94a3b8;
}
.qr-box__err {
  color: #64748b;
  font-size: 9px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 8px;
}
.qr-box__mask {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  border-radius: 12px;
  background: rgba(8, 10, 16, 0.86);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 9.5px;
  text-align: center;
  padding: 10px;
  backdrop-filter: blur(4px);
}
.qr-box__mask--ok {
  background: rgba(16, 122, 87, 0.86);
}
.qr-steps {
  margin: 0;
  padding-left: 16px;
  font-size: 10.5px;
  line-height: 1.7;
  color: var(--sf-text-2);
}
.qr-steps li::marker {
  color: var(--sf-flow-1);
}
.qr-note {
  display: flex;
  gap: 5px;
  margin: 10px 0 0;
  font-size: 9.5px;
  color: var(--sf-text-3);
  line-height: 1.5;
}

.cookie-input {
  width: 100%;
  resize: none;
  padding: 10px;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.26);
  border: 1px solid var(--sf-line);
  font-family: var(--aicode-font-mono, monospace);
  font-size: 10px;
  line-height: 1.5;
  color: var(--sf-text-2);
}
.cookie-input:focus {
  border-color: var(--sf-flow-1);
}
.cookie-actions {
  display: flex;
  gap: 8px;
  margin-top: 9px;
}
.cookie-actions .btn-ghost,
.cookie-actions .btn-primary {
  flex: 1;
  height: 36px;
  font-size: 11.5px;
}

.guide {
  margin-top: 10px;
  font-size: 10px;
  color: var(--sf-text-3);
}
.guide summary {
  cursor: pointer;
  color: var(--sf-text-2);
}
.guide ol {
  margin: 6px 0;
  padding-left: 16px;
  line-height: 1.6;
}
.guide p {
  margin: 4px 0 0;
  line-height: 1.5;
}

.unlock {
  padding: 11px 12px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(110, 123, 255, 0.1), transparent);
  border: 1px solid var(--sf-line);
}
.unlock__title {
  font-size: 9.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--sf-text-3);
}
.unlock__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-top: 8px;
}
.unlock__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 8px 4px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  font-size: 9.5px;
  color: var(--sf-text-2);
}
</style>
