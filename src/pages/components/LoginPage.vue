<template>
  <div class="page">
    <PageHeader title="登录 B 站" subtitle="Cookie 加密保存在宿主 Keystore" @back="backPage">
      <button v-if="authed" class="ph-pill" @click="backPage">完成</button>
    </PageHeader>

    <div class="page__scroll">
      <section class="status" :class="{ 'is-on': authed }">
        <div class="status__avatar">
          <img v-if="flow.status?.avatar" :src="flow.status.avatar" alt="" />
          <span v-else>B</span>
        </div>
        <div class="status__text">
          <strong>{{ authed ? flow.status?.name : '未登录 · 游客模式' }}</strong>
          <span v-if="authed">UID {{ flow.status?.mid || '—' }} · 720P 与互动已解锁</span>
          <span v-else>{{ reason ? `登录后可${reason}` : '扫码 10 秒完成，或手动粘贴 Cookie' }}</span>
        </div>
        <button v-if="authed" class="logout" @click="doLogout">退出登录</button>
      </section>

      <template v-if="!authed">
        <div class="seg">
          <button :class="{ 'is-on': tab === 'qr' }" @click="tab = 'qr'">
            <Icon name="qr" :size="14" /> 扫码登录
          </button>
          <button :class="{ 'is-on': tab === 'cookie' }" @click="tab = 'cookie'">
            <Icon name="cookie" :size="14" /> Cookie 登录
          </button>
        </div>

        <section v-if="tab === 'qr'" class="card">
          <div class="card__head">
            <div class="card__title">
              <Icon name="qr" :size="15" />
              <strong>用 B 站 App 扫码</strong>
              <span class="tag">{{ stateText }}</span>
            </div>
            <button class="pill" @click="startQr"><Icon name="refresh" :size="12" /> 刷新</button>
          </div>
          <div class="qr">
            <div v-if="qrLoading" class="qr__loading"><Icon name="loader" :size="22" class="spin" /></div>
            <div v-else-if="qrSvg" class="qr__svg" v-html="qrSvg" />
            <button v-else class="qr__err" @click="startQr">
              <Icon name="alert" :size="20" />
              <span>二维码获取失败，点此重试</span>
            </button>
            <div v-if="qrState === 'scanned'" class="qr__mask qr__mask--ok">
              <Icon name="check" :size="26" />
              <span>已扫码，请在手机上确认</span>
            </div>
            <div v-else-if="qrState === 'expired'" class="qr__mask" @click="startQr">
              <Icon name="refresh" :size="22" />
              <span>二维码已过期，点击刷新</span>
            </div>
          </div>
          <ol class="steps">
            <li><b>1</b><span>打开 B 站 App，点右上角「扫一扫」</span></li>
            <li><b>2</b><span>扫描二维码并确认登录</span></li>
            <li><b>3</b><span>回到这里会自动完成，无需刷新</span></li>
          </ol>
          <p class="hint">扫码失败时，可切到「Cookie 登录」复制浏览器里的 Cookie。</p>
        </section>

        <section v-else class="card">
          <div class="card__head">
            <div class="card__title">
              <Icon name="cookie" :size="15" />
              <strong>粘贴浏览器 Cookie</strong>
            </div>
            <button class="pill" @click="paste"><Icon name="copy" :size="12" /> 从剪贴板</button>
          </div>
          <textarea
            v-model="cookieDraft"
            class="cookie"
            rows="4"
            placeholder="SESSDATA=xxx; bili_jct=xxx; DedeUserID=xxx;"
            spellcheck="false"
          />
          <p class="hint">支持直接粘贴整行 `Cookie: ...`；只保存在本机 Keystore，不会上传到任何第三方。</p>
          <div class="card__btns">
            <button class="btn-ghost" @click="openBrowser"><Icon name="external" :size="12" /> 去网页登录</button>
            <button class="btn-primary" :disabled="!cookieDraft.trim() || saving" @click="save">
              {{ saving ? '校验中…' : '校验并保存' }}
            </button>
          </div>
        </section>

        <div class="unlock">
          <span class="unlock__title">登录后解锁</span>
          <div class="unlock__grid">
            <div><Icon name="quality" :size="15" /><span>720P 高清</span></div>
            <div><Icon name="thumbUp" :size="15" /><span>点赞投币</span></div>
            <div><Icon name="star" :size="15" /><span>收藏关注</span></div>
            <div><Icon name="comment" :size="15" /><span>评论弹幕</span></div>
          </div>
        </div>
      </template>

      <section v-else class="card">
        <div class="done">
          <span class="done__icon"><Icon name="check" :size="26" /></span>
          <strong>已登录，可以继续看视频了</strong>
          <p>点赞、投币、收藏、评论、发弹幕和 720P 已全部解锁。</p>
          <button class="btn-primary" @click="backPage">返回继续观看</button>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import PageHeader from './PageHeader.vue';
import Icon from './Icon.vue';
import qrcode from 'qrcode-generator';
import {
  authed,
  backPage,
  flow,
  logout,
  pushError,
  pushToast,
  refreshAccount,
  ui
} from '../lib/state';
import { rpc } from '../lib/bridge';

const props = defineProps<{ route?: { reason?: string } }>();
const reason = computed(() => props.route?.reason || ui.loginReason || '');

const tab = ref<'qr' | 'cookie'>('qr');
const cookieDraft = ref('');
const saving = ref(false);
const qrLoading = ref(false);
const qrSvg = ref('');
const qrKey = ref('');
const qrState = ref<'waiting' | 'scanned' | 'confirmed' | 'expired'>('waiting');

const stateText = computed(() => {
  if (qrState.value === 'scanned') return '已扫码';
  if (qrState.value === 'expired') return '已过期';
  return qrLoading.value ? '加载中' : '等待扫码';
});

let timer: number | null = null;

function clearTimer(): void {
  if (timer) window.clearInterval(timer);
  timer = null;
}

async function startQr(): Promise<void> {
  clearTimer();
  qrLoading.value = true;
  qrSvg.value = '';
  qrState.value = 'waiting';
  try {
    const result = await rpc<{ key: string; url: string }>('auth.qr.start');
    qrKey.value = result.key;
    const qr = qrcode(0, 'M');
    qr.addData(result.url);
    qr.make();
    qrSvg.value = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    timer = window.setInterval(() => void poll(), 2200);
  } catch (error) {
    pushError(error, '二维码获取失败');
  } finally {
    qrLoading.value = false;
  }
}

async function poll(): Promise<void> {
  if (!qrKey.value) return;
  try {
    const result = await rpc<{ state: typeof qrState.value; message: string }>('auth.qr.poll', { key: qrKey.value });
    qrState.value = result.state;
    if (result.state === 'confirmed') {
      clearTimer();
      await refreshAccount();
      pushToast(result.message || '登录成功', 'ok');
      window.setTimeout(() => backPage(), 750);
    } else if (result.state === 'expired') {
      clearTimer();
    }
  } catch (error) {
    pushError(error, '登录状态查询失败');
  }
}

async function save(): Promise<void> {
  saving.value = true;
  try {
    const result = await rpc<{ message: string }>('auth.cookie.set', { platform: 'bilibili', cookie: cookieDraft.value });
    await refreshAccount();
    pushToast(result.message || '已保存', 'ok');
    cookieDraft.value = '';
    window.setTimeout(() => backPage(), 550);
  } catch (error) {
    pushError(error, 'Cookie 校验失败');
  } finally {
    saving.value = false;
  }
}

async function paste(): Promise<void> {
  try {
    const clip = await window.aicode.clipboard.read();
    const text = (clip.text || '').trim();
    if (!text) {
      pushToast('剪贴板是空的', 'info');
      return;
    }
    cookieDraft.value = text;
    await save();
  } catch (error) {
    pushError(error, '读取剪贴板失败');
  }
}

async function openBrowser(): Promise<void> {
  await rpc('auth.openLoginPage', { platform: 'bilibili' }).catch(() => undefined);
  pushToast('在浏览器登录后，把 Cookie 复制回来', 'info');
}

async function doLogout(): Promise<void> {
  await logout();
}

onMounted(() => {
  if (!authed.value) void startQr();
});
onBeforeUnmount(clearTimer);
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--sf-bg);
  color: var(--sf-text);
}
.ph-pill {
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  font-size: 11px;
  font-weight: 600;
}
.page__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 12px 12px calc(env(safe-area-inset-bottom, 0px) + 24px);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.status {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
}
.status.is-on {
  border-color: var(--sf-ok);
}
.status__avatar {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  overflow: hidden;
  display: grid;
  place-items: center;
  font-size: 13px;
  font-weight: 700;
  background: var(--sf-card-2);
  color: var(--sf-text-2);
  flex: none;
}
.status__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.status__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.status__text strong {
  font-size: 13px;
  font-weight: 650;
}
.status__text span {
  font-size: 10.5px;
  color: var(--sf-text-3);
}
.logout {
  height: 30px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--sf-line-2);
  color: var(--sf-text-2);
  font-size: 10.5px;
}
.seg {
  display: flex;
  gap: 3px;
  padding: 3px;
  border-radius: 12px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
}
.seg button {
  flex: 1;
  height: 34px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 550;
  color: var(--sf-text-2);
}
.seg button.is-on {
  background: var(--sf-card);
  color: var(--sf-text);
  font-weight: 650;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}
.card {
  padding: 12px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.card__title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--sf-text);
  min-width: 0;
}
.card__title strong {
  font-weight: 650;
}
.card__title .tag {
  flex: none;
}
.qr {
  position: relative;
  align-self: center;
  width: 188px;
  height: 188px;
  padding: 8px;
  border-radius: 14px;
  background: #ffffff;
  display: grid;
  place-items: center;
  overflow: hidden;
}
.qr__svg {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.qr__svg :deep(svg) {
  width: 100%;
  height: 100%;
}
.qr__loading,
.qr__err {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #5b6474;
  font-size: 11px;
  text-align: center;
}
.qr__mask {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px;
  text-align: center;
  background: rgba(8, 10, 16, 0.82);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
}
.qr__mask--ok {
  background: rgba(16, 185, 129, 0.92);
}
.steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.steps li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--sf-text-2);
}
.steps b {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  font-size: 9.5px;
  font-weight: 700;
  flex: none;
}
.hint {
  margin: 0;
  font-size: 10px;
  line-height: 1.55;
  color: var(--sf-text-3);
}
.cookie {
  width: 100%;
  resize: none;
  padding: 10px;
  border-radius: 10px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text);
  font-size: 11.5px;
  line-height: 1.5;
}
.cookie:focus {
  border-color: var(--sf-flow-1);
}
.cookie::placeholder {
  color: var(--sf-text-3);
}
.card__btns {
  display: flex;
  align-items: center;
  gap: 8px;
}
.card__btns .btn-ghost,
.card__btns .btn-primary {
  flex: 1;
  height: 40px;
  font-size: 12px;
}
.unlock {
  padding: 12px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
}
.unlock__title {
  font-size: 11px;
  font-weight: 600;
  color: var(--sf-text-2);
}
.unlock__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 9px;
}
.unlock__grid div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 9px 2px;
  border-radius: 10px;
  background: var(--sf-card-2);
  color: var(--sf-text-2);
  font-size: 9.5px;
}
.unlock__grid svg {
  color: var(--sf-flow-1);
}
.done {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 22px 12px;
  text-align: center;
}
.done__icon {
  width: 52px;
  height: 52px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: rgba(52, 211, 153, 0.16);
  color: var(--sf-ok);
}
.done strong {
  font-size: 14px;
}
.done p {
  margin: 0;
  font-size: 11px;
  color: var(--sf-text-3);
}
.done .btn-primary {
  margin-top: 6px;
  height: 42px;
}
</style>
