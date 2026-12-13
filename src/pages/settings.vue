<template>
  <div class="sf-page">
    <header class="sf-page__bar">
      <button class="sf-page__back" title="返回" @click="goBack">
        <Icon name="chevronLeft" :size="18" />
      </button>
      <div class="sf-page__title">
        <strong>设置</strong>
        <span>改动即时生效，自动保存</span>
      </div>
      <button class="sf-page__close" title="关闭" @click="goBack">
        <Icon name="close" :size="16" />
      </button>
    </header>
    <div class="settings">
      <section v-for="group in groups" :key="group.id" class="group">
        <button class="group__head" @click="toggle(group.id)">
          <span class="group__icon"><Icon :name="group.icon" :size="14" /></span>
          <span class="group__title">
            <strong>{{ group.title }}</strong>
            <span>{{ group.desc }}</span>
          </span>
          <Icon :name="open[group.id] ? 'chevronUp' : 'chevronDown'" :size="15" class="dim" />
        </button>

        <div v-if="open[group.id]" class="group__body">
          <template v-for="row in group.rows" :key="row.key">
            <div v-if="row.type === 'switch'" class="row-item">
              <div class="row-item__text">
                <strong>{{ row.label }}</strong>
                <span v-if="row.desc">{{ row.desc }}</span>
              </div>
              <button class="switch" :class="{ 'is-on': Boolean(settings[row.key]) }" @click="toggleSwitch(row.key)">
                <i />
              </button>
            </div>

            <div v-else-if="row.type === 'segment'" class="row-item row-item--stack">
              <div class="row-item__text">
                <strong>{{ row.label }}</strong>
                <span v-if="row.desc">{{ row.desc }}</span>
              </div>
              <div class="segmented seg--wrap">
                <button
                  v-for="option in row.options"
                  :key="String(option.value)"
                  :class="{ 'is-on': settings[row.key] === option.value }"
                  @click="set(row.key, option.value)"
                >
                  {{ option.label }}
                </button>
              </div>
            </div>

            <div v-else-if="row.type === 'range'" class="row-item row-item--stack">
              <div class="row-item__label">
                <strong>{{ row.label }}</strong>
                <span class="row-item__value num">{{ formatValue(row) }}</span>
              </div>
              <input
                class="slider"
                type="range"
                :min="row.min"
                :max="row.max"
                :step="row.step"
                :value="Number(settings[row.key])"
                @input="onRange(row.key, $event)"
              />
            </div>

            <div v-else-if="row.type === 'action'" class="row-item">
              <div class="row-item__text">
                <strong :class="{ danger: row.danger }">{{ row.label }}</strong>
                <span v-if="row.desc">{{ row.desc }}</span>
              </div>
              <button class="pill" :class="{ 'pill--danger': row.danger }" @click="runAction(row)">执行</button>
            </div>

            <div v-else class="row-item row-item--info">
              <Icon name="info" :size="13" />
              <span>{{ row.label }}</span>
            </div>
          </template>
        </div>
      </section>

      <section class="group account">
        <button class="group__head" @click="toggle('account')">
          <span class="group__icon"><Icon name="user" :size="14" /></span>
          <span class="group__title">
            <strong>账号</strong>
            <span>{{ accountSummary }}</span>
          </span>
          <Icon :name="open.account ? 'chevronUp' : 'chevronDown'" :size="15" class="dim" />
        </button>

        <div v-if="open.account" class="group__body">
          <div v-for="p in platforms" :key="p.id" class="account__row">
            <span class="account__dot" :style="{ background: p.color }"></span>
            <span class="account__name">{{ p.name }}</span>
            <span class="account__state" :class="{ 'is-on': statuses[p.id] && statuses[p.id].loggedIn }">
              {{ statuses[p.id] && statuses[p.id].loggedIn ? (statuses[p.id].name || '已登录') : '未登录' }}
            </span>
            <button class="pill" @click="openCookie(p.id)">{{ statuses[p.id] && statuses[p.id].loggedIn ? '更新' : '登录' }}</button>
            <button v-if="statuses[p.id] && statuses[p.id].loggedIn" class="pill pill--danger" @click="logout(p.id)">退出</button>
          </div>

          <div v-if="cookieFor" class="account__editor">
            <label class="account__label">粘贴 {{ platformName(cookieFor) }} 的 Cookie</label>
            <textarea
              v-model="cookieText"
              class="account__input"
              rows="3"
              placeholder="整段 Cookie 或 JSON 都可以，会存进宿主 Keystore"
            ></textarea>
            <div class="account__actions">
              <button class="pill" @click="pasteCookie"><Icon name="copy" :size="12" /> 从剪贴板</button>
              <button class="pill pill--primary" :disabled="saving" @click="saveCookie">
                {{ saving ? '保存中…' : '保存' }}
              </button>
              <button class="pill" @click="cookieFor = ''">取消</button>
            </div>
          </div>
          <p class="account__hint">游客最高 480P；登录后可取 720P。Cookie 只在本地加密保存。</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import Icon from './components/Icon.vue';
import { patchSettings, pushToast, rpc, settings } from './lib/state';

const version = ref('1.10.0');
const open = reactive<Record<string, boolean>>({ account: true });

interface PlatformRow { id: string; name: string; color: string }
const platforms: PlatformRow[] = [
  { id: 'bilibili', name: '哔哩哔哩', color: '#FB7299' },
  { id: 'douyin', name: '抖音', color: '#FE2C55' },
  { id: 'kuaishou', name: '快手', color: '#FF5000' }
];

const statuses = reactive<Record<string, { loggedIn: boolean; name?: string }>>({});
const cookieFor = ref('');
const cookieText = ref('');
const saving = ref(false);
const accountSummary = ref('未登录，点开登录以解锁 720P');

function platformName(id: string): string {
  return platforms.find((p) => p.id === id)?.name || id;
}

function toggle(id: string): void {
  open[id] = !open[id];
}

function toggleSwitch(key: string): void {
  patchSettings({ [key]: !settings[key] } as never);
}

function set(key: string, value: unknown): void {
  patchSettings({ [key]: value } as never);
}

function onRange(key: string, event: Event): void {
  const value = Number((event.target as HTMLInputElement).value);
  patchSettings({ [key]: value } as never);
}

function formatValue(row: { key: string; unit?: string }): string {
  const v = settings[row.key];
  return typeof v === 'number' ? `${v}${row.unit || ''}` : String(v ?? '');
}

function runAction(row: { action?: string }): void {
  pushToast('已执行：' + (row.action || '操作'), 'ok');
}

async function loadAuthStatus(): Promise<void> {
  try {
    const result = await rpc<{ statuses: Record<string, { loggedIn: boolean; name?: string }> }>('auth.status');
    for (const id of Object.keys(result?.statuses || {})) statuses[id] = result.statuses[id];
    const logged = platforms.filter((p) => statuses[p.id]?.loggedIn).map((p) => p.name);
    accountSummary.value = logged.length ? `已登录：${logged.join('、')}` : '未登录，点开登录以解锁 720P';
  } catch {
    accountSummary.value = '读取登录状态失败';
  }
}

function openCookie(id: string): void {
  cookieFor.value = id;
  cookieText.value = '';
}

async function pasteCookie(): Promise<void> {
  try {
    const clip = await window.aicode.clipboard.read();
    cookieText.value = clip || '';
  } catch {
    pushToast('剪贴板读取失败', 'error');
  }
}

async function saveCookie(): Promise<void> {
  if (!cookieFor.value || !cookieText.value.trim()) {
    pushToast('Cookie 不能为空', 'error');
    return;
  }
  saving.value = true;
  try {
    const res = await rpc<{ status?: { loggedIn: boolean; name?: string }; message?: string }>(
      'auth.cookie.set',
      { platform: cookieFor.value, cookie: cookieText.value }
    );
    if (res?.status) statuses[cookieFor.value] = res.status;
    cookieFor.value = '';
    cookieText.value = '';
    await loadAuthStatus();
    pushToast(res?.message || 'Cookie 已保存', 'ok');
  } catch (e) {
    pushToast(e instanceof Error ? e.message : '保存失败', 'error');
  } finally {
    saving.value = false;
  }
}

async function logout(id: string): Promise<void> {
  try {
    await rpc('auth.logout', { platform: id });
    statuses[id] = { loggedIn: false };
    await loadAuthStatus();
    pushToast('已退出 ' + platformName(id), 'ok');
  } catch {
    pushToast('退出失败', 'error');
  }
}

function goBack(): void {
  try {
    void window.aicode.ui.close();
  } catch {
    window.history.back();
  }
}

onMounted(() => {
  void loadAuthStatus();
});

void version;
</script>

<style scoped>
.sf-page {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  background: #0a0b11;
  color: #eef1f8;
  padding-bottom: calc(20px + env(safe-area-inset-bottom, 0px));
}
.sf-page__bar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 10px;
  background: rgba(10, 11, 17, 0.82);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.sf-page__back,
.sf-page__close {
  width: 32px; height: 32px; flex: none;
  border-radius: 10px; display: grid; place-items: center;
  background: rgba(255, 255, 255, 0.06); color: inherit;
}
.sf-page__back:active,
.sf-page__close:active { background: rgba(255, 255, 255, 0.16); }
.sf-page__title { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.sf-page__title strong { font-size: 15px; font-weight: 650; }
.sf-page__title span { font-size: 10.5px; color: rgba(238, 241, 248, 0.5); }

.settings { padding: 12px 14px 0; display: flex; flex-direction: column; gap: 10px; }
.group {
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
}
.group__head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  text-align: left;
}
.group__icon {
  width: 26px; height: 26px; flex: none;
  border-radius: 8px; display: grid; place-items: center;
  background: rgba(110, 123, 255, 0.16);
  color: #8b9bff;
}
.group__title { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.group__title strong { font-size: 13px; font-weight: 600; }
.group__title span { font-size: 10.5px; color: rgba(238, 241, 248, 0.5); }
.group__body { padding: 0 14px 12px; display: flex; flex-direction: column; gap: 2px; }
.row-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}
.row-item--stack { flex-direction: column; align-items: stretch; gap: 8px; }
.row-item__text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.row-item__text strong { font-size: 12px; font-weight: 500; }
.row-item__text span { font-size: 10.5px; color: rgba(238, 241, 248, 0.5); line-height: 1.5; }
.row-item__text .danger { color: #f87171; }
.row-item__label { display: flex; justify-content: space-between; align-items: center; }
.row-item__value { font-size: 11px; color: #8b9bff; }
.switch {
  width: 42px; height: 24px; flex: none;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  position: relative;
  transition: background 200ms ease;
}
.switch i {
  position: absolute; top: 3px; left: 3px;
  width: 18px; height: 18px; border-radius: 50%;
  background: #fff;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.switch.is-on { background: #6e7bff; }
.switch.is-on i { transform: translateX(18px); }
.segmented { display: flex; gap: 4px; flex-wrap: wrap; }
.segmented button {
  padding: 6px 12px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.06);
  color: rgba(238, 241, 248, 0.7);
  font-size: 11.5px;
}
.segmented button.is-on { background: #6e7bff; color: #fff; }
.slider { width: 100%; accent-color: #6e7bff; }
.pill {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: transparent;
  color: #8b9bff;
  font-size: 11.5px;
  flex: none;
}
.pill--primary { background: #6e7bff; color: #fff; border-color: transparent; }
.pill--danger { color: #f87171; border-color: rgba(248, 113, 113, 0.35); }
.account__row {
  display: flex; align-items: center; gap: 8px;
  padding: 9px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}
.account__dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }
.account__name { flex: 1; min-width: 0; font-size: 12px; }
.account__state { font-size: 10.5px; color: rgba(238, 241, 248, 0.5); }
.account__state.is-on { color: #34d399; }
.account__editor {
  margin-top: 10px; padding: 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex; flex-direction: column; gap: 8px;
}
.account__label { font-size: 11px; color: rgba(238, 241, 248, 0.6); }
.account__input {
  width: 100%; box-sizing: border-box;
  padding: 8px 10px; border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(0, 0, 0, 0.24);
  color: inherit; font-size: 11.5px; line-height: 1.5;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  resize: vertical;
}
.account__actions { display: flex; gap: 6px; flex-wrap: wrap; }
.account__hint { margin: 8px 0 0; font-size: 10.5px; line-height: 1.6; color: rgba(238, 241, 248, 0.5); }
</style>
