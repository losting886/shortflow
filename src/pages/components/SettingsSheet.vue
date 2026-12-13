<template>
  <SheetShell
    title="设置"
    subtitle="所有改动即时生效，自动保存"
    icon="settings"
    max-height="90vh"
    full
    @close="ui.sheet = ''"
  >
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
            <!-- 开关 -->
            <div v-if="row.type === 'switch'" class="row-item">
              <div class="row-item__text">
                <strong>{{ row.label }}</strong>
                <span v-if="row.desc">{{ row.desc }}</span>
              </div>
              <button class="switch" :class="{ 'is-on': Boolean(settings[row.key as keyof Settings]) }" @click="toggleSwitch(row.key as keyof Settings)">
                <i />
              </button>
            </div>

            <!-- 分段 -->
            <div v-else-if="row.type === 'segment'" class="row-item row-item--stack">
              <div class="row-item__text">
                <strong>{{ row.label }}</strong>
                <span v-if="row.desc">{{ row.desc }}</span>
              </div>
              <div class="segmented seg--wrap">
                <button
                  v-for="option in row.options"
                  :key="String(option.value)"
                  :class="{ 'is-on': settings[row.key as keyof Settings] === option.value }"
                  @click="set(row.key as keyof Settings, option.value)"
                >
                  {{ option.label }}
                </button>
              </div>
            </div>

            <!-- 滑块 -->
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
                :value="Number(settings[row.key as keyof Settings])"
                @input="onRange(row.key as keyof Settings, $event)"
              />
            </div>

            <!-- 颜色 -->
            <div v-else-if="row.type === 'color'" class="row-item row-item--stack">
              <div class="row-item__text">
                <strong>{{ row.label }}</strong>
                <span>{{ row.desc }}</span>
              </div>
              <div class="swatches">
                <button
                  v-for="accent in accents"
                  :key="accent.id"
                  class="swatch"
                  :class="{ 'is-on': settings.accent === accent.id }"
                  :style="{ background: accent.css }"
                  @click="set('accent', accent.id)"
                >
                  <Icon v-if="settings.accent === accent.id" name="check" :size="13" />
                </button>
              </div>
            </div>

            <!-- 动作 -->
            <button v-else-if="row.type === 'action'" class="row-item row-item--action" @click="runAction(row.action)">
              <div class="row-item__text">
                <strong :class="{ danger: row.danger }">{{ row.label }}</strong>
                <span v-if="row.desc">{{ row.desc }}</span>
              </div>
              <Icon name="chevronRight" :size="15" class="dim" />
            </button>

            <!-- 说明 -->
            <div v-else class="row-item row-item--info">
              <Icon name="info" :size="13" />
              <span>{{ row.label }}</span>
            </div>
          </template>
        </div>
      </section>

      <!-- 账号：随时可登录 / 粘贴 Cookie -->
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
            <span class="account__dot" :style="{ background: p.color }" />
            <span class="account__name">{{ p.name }}</span>
            <span class="account__state" :class="{ 'is-on': statuses[p.id]?.loggedIn }">
              {{ statuses[p.id]?.loggedIn ? (statuses[p.id]?.name || '已登录') : '未登录' }}
            </span>
            <button class="pill" @click="openCookie(p.id)">{{ statuses[p.id]?.loggedIn ? '更新' : '登录' }}</button>
            <button v-if="statuses[p.id]?.loggedIn" class="pill pill--danger" @click="logout(p.id)">退出</button>
          </div>

          <div v-if="cookieFor" class="account__editor">
            <label class="account__label">粘贴 {{ platformName(cookieFor) }} 的 Cookie</label>
            <textarea
              v-model="cookieText"
              class="account__input"
              rows="3"
              placeholder="整段 Cookie 或 JSON 都可以，会存进宿主 Keystore"
            />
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

      <div class="about">
        <div class="about__brand">
          <Icon name="sparkles" :size="14" />
          <strong>流光 ShortFlow</strong>
          <span class="num">v{{ version }}</span>
        </div>
        <p class="about__text">
          B 站信息流直连；抖音 / 快手支持分享链接解析。所有 Cookie 存放在宿主 Keystore，不写明文。
        </p>
        <div class="about__actions">
          <button class="pill" @click="copyConfig"><Icon name="copy" :size="12" /> 复制配置</button>
          <button class="pill" @click="ui.sheet = 'diag'"><Icon name="terminal" :size="12" /> 网络诊断</button>
          <button class="pill" @click="ui.sheet = 'history'"><Icon name="clock" :size="12" /> 观看记录</button>
        </div>
      </div>
    </div>
  </SheetShell>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import SheetShell from './SheetShell.vue';
import Icon from './Icon.vue';
import type { Settings } from '../../lib/types';
import { patchSettings, pushToast, rpc, settings, ui } from '../lib/state';

const version = ref('1.0.0');

/* ── 账号 ── */

interface PlatformRow {
  id: string;
  name: string;
  color: string;
}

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

async function loadAuthStatus(): Promise<void> {
  try {
    const result = await rpc<{ statuses: Record<string, { loggedIn: boolean; name?: string }> }>(
      'auth.status'
    );
    for (const [id, st] of Object.entries(result?.statuses || {})) statuses[id] = st;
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

onMounted(() => {
  void loadAuthStatus();
});

interface Row {
  type: 'switch' | 'segment' | 'range' | 'color' | 'action' | 'info';
  key: string;
  label: string;
  desc?: string;
  options?: Array<{ label: string; value: string | number }>;
  min?: number;
  max?: number;
  step?: number;
  action?: string;
  danger?: boolean;
  unit?: string;
}

const groups: Array<{ id: string; title: string; desc: string; icon: string; rows: Row[] }> = [
  {
    id: 'look',
    title: '外观',
    desc: '主题、主色、圆角与动效',
    icon: 'sun',
    rows: [
      {
        type: 'segment',
        key: 'theme',
        label: '主题',
        desc: '跟随宿主时，AI 面板会随系统深浅色切换',
        options: [
          { label: '跟随', value: 'auto' },
          { label: '深色', value: 'dark' },
          { label: '浅色', value: 'light' }
        ]
      },
      { type: 'color', key: 'accent', label: '强调色', desc: '用于 AI 工作台与主按钮' },
      { type: 'range', key: 'radiusScale', label: '圆角', min: 0.6, max: 1.4, step: 0.05, unit: '×' },
      { type: 'range', key: 'fontScale', label: '字号', min: 0.85, max: 1.25, step: 0.05, unit: '×' },
      { type: 'switch', key: 'ambientGlow', label: '封面呼吸光', desc: '用封面生成背景氛围' },
      { type: 'switch', key: 'coverBlur', label: '背景模糊' },
      { type: 'switch', key: 'reduceMotion', label: '减少动效', desc: '关闭入场与循环动画' },
      { type: 'switch', key: 'compact', label: '紧凑排版', desc: '缩小间距，一屏放更多信息' }
    ]
  },
  {
    id: 'play',
    title: '播放',
    desc: '画质、静音、续播与预加载',
    icon: 'play',
    rows: [
      {
        type: 'segment',
        key: 'quality',
        label: '画质',
        desc: '游客最高 480P；登录后可取 720P',
        options: [
          { label: '自动', value: 'auto' },
          { label: '省流', value: 'low' },
          { label: '标准', value: 'std' },
          { label: '高清', value: 'high' }
        ]
      },
      { type: 'switch', key: 'autoplay', label: '自动播放', desc: '进入后静音起播' },
      { type: 'switch', key: 'muted', label: '默认静音' },
      { type: 'switch', key: 'loop', label: '单个循环' },
      { type: 'switch', key: 'autoNext', label: '播完自动下一个' },
      { type: 'switch', key: 'preloadNext', label: '预加载下一个', desc: '提前取流，滑动更跟手' },
      { type: 'switch', key: 'dataSaver', label: '省流模式', desc: '关闭预加载，降低码率' },
      {
        type: 'segment',
        key: 'resumeMode',
        label: '续播',
        desc: '退出时保存进度，再进来自动接着播',
        options: [
          { label: '总是', value: 'always' },
          { label: '询问', value: 'ask' },
          { label: '关闭', value: 'off' }
        ]
      },
      {
        type: 'segment',
        key: 'playbackRate',
        label: '默认倍速',
        options: [
          { label: '0.75×', value: 0.75 },
          { label: '1×', value: 1 },
          { label: '1.25×', value: 1.25 },
          { label: '1.5×', value: 1.5 },
          { label: '2×', value: 2 }
        ]
      }
    ]
  },
  {
    id: 'gesture',
    title: '手势',
    desc: '滑动、双击、长按的开关与灵敏度',
    icon: 'fingerprint',
    rows: [
      { type: 'switch', key: 'gestureSwipe', label: '上下滑动切换' },
      { type: 'switch', key: 'gestureDoubleTapLike', label: '双击点赞' },
      { type: 'switch', key: 'gestureLongPressSpeed', label: '长按 2× 快进', desc: '松开恢复原速' },
      { type: 'switch', key: 'gestureSideSeek', label: '两侧点击快进/快退' },
      { type: 'range', key: 'seekStep', label: '快进步长', min: 3, max: 30, step: 1, unit: ' 秒' },
      { type: 'range', key: 'swipeThreshold', label: '滑动触发距离', min: 30, max: 120, step: 2, unit: ' px' }
    ]
  },
  {
    id: 'ui',
    title: '界面',
    desc: '控件、进度条、弹幕与标题',
    icon: 'layers',
    rows: [
      { type: 'switch', key: 'showProgress', label: '显示进度条' },
      { type: 'switch', key: 'showStats', label: '显示播放量' },
      { type: 'switch', key: 'showIndex', label: '显示序号' },
      { type: 'switch', key: 'showClock', label: '显示时间' },
      { type: 'switch', key: 'autoHideChrome', label: '自动隐藏控件', desc: '播放时 4 秒后淡出' },
      { type: 'range', key: 'chromeDelay', label: '隐藏延迟', min: 2, max: 15, step: 1, unit: ' 秒' },
      { type: 'range', key: 'captionLines', label: '标题行数', min: 1, max: 6, step: 1, unit: ' 行' },
      { type: 'range', key: 'captionSize', label: '弹幕字号', min: 12, max: 20, step: 1, unit: ' px' },
      {
        type: 'segment',
        key: 'railStyle',
        label: '侧栏样式',
        options: [
          { label: '胶囊', value: 'pill' },
          { label: '幽灵', value: 'ghost' }
        ]
      }
    ]
  },
  {
    id: 'ai',
    title: 'AI 工作台',
    desc: '显示多少、多快、在哪一侧',
    icon: 'sparkles',
    rows: [
      { type: 'switch', key: 'aiHud', label: '显示 AI 工作台', desc: '关闭后顶部只剩状态点' },
      {
        type: 'segment',
        key: 'aiPosition',
        label: '位置',
        options: [
          { label: '顶部', value: 'top' },
          { label: '底部', value: 'bottom' }
        ]
      },
      { type: 'range', key: 'aiPanelHeight', label: '面板高度', min: 0.18, max: 0.72, step: 0.02, unit: ' 屏' },
      { type: 'range', key: 'aiPanelOpacity', label: '不透明度', min: 0.3, max: 1, step: 0.05, unit: '' },
      { type: 'switch', key: 'aiPanelBlur', label: '毛玻璃背景' },
      { type: 'switch', key: 'aiShowTodo', label: '显示任务清单' },
      { type: 'switch', key: 'aiShowApprovals', label: '显示工具审批' },
      { type: 'switch', key: 'aiShowReasoning', label: '显示思考过程' },
      {
        type: 'segment',
        key: 'aiStreamSpeed',
        label: '流式速度',
        desc: '正文逐字呈现的节奏',
        options: [
          { label: '慢', value: 'slow' },
          { label: '正常', value: 'normal' },
          { label: '快', value: 'fast' },
          { label: '直出', value: 'instant' }
        ]
      },
      { type: 'range', key: 'aiPollMs', label: '刷新间隔', min: 1200, max: 8000, step: 200, unit: ' ms' },
      { type: 'switch', key: 'aiAutoFocus', label: '自动聚焦运行中的会话' },
      { type: 'switch', key: 'aiNotifyDone', label: '完成时提示' }
    ]
  },
  {
    id: 'data',
    title: '数据',
    desc: '评论、记录与诊断',
    icon: 'chart',
    rows: [
      {
        type: 'segment',
        key: 'commentSort',
        label: '评论排序',
        options: [
          { label: '热门', value: 'hot' },
          { label: '最新', value: 'new' }
        ]
      },
      {
        type: 'segment',
        key: 'commentPageSize',
        label: '每页评论',
        options: [
          { label: '10', value: 10 },
          { label: '20', value: 20 },
          { label: '30', value: 30 }
        ]
      },
      { type: 'range', key: 'historyLimit', label: '记录上限', min: 50, max: 500, step: 10, unit: ' 条' },
      { type: 'switch', key: 'diagEnabled', label: '记录网络诊断' },
      { type: 'action', label: '查看网络诊断', desc: '每次请求的状态码与耗时', action: 'diag' },
      { type: 'action', label: '导出观看记录', desc: '复制为 Markdown 到剪贴板', action: 'export' },
      { type: 'action', label: '清空观看记录', desc: '不会删除 Cookie', action: 'clear', danger: true }
    ]
  }
];

const open = reactive<Record<string, boolean>>({
  account: true, look: true, play: true, gesture: false, ui: false, ai: true, data: false });

const accents = [
  { id: 'flow', css: 'linear-gradient(135deg,#6E7BFF,#A78BFA)' },
  { id: 'bili', css: 'linear-gradient(135deg,#FB7299,#FF9EBB)' },
  { id: 'dy', css: 'linear-gradient(135deg,#25F4EE,#8B7CFF)' },
  { id: 'ks', css: 'linear-gradient(135deg,#FF6A2B,#FFB03A)' }
];

function toggle(id: string): void {
  open[id] = !open[id];
}

function set(key: keyof Settings, value: unknown): void {
  patchSettings({ [key]: value } as Partial<Settings>, true);
}

function toggleSwitch(key: keyof Settings): void {
  set(key, !settings[key]);
}

function onRange(key: keyof Settings, event: Event): void {
  const value = Number((event.target as HTMLInputElement).value);
  patchSettings({ [key]: value } as Partial<Settings>);
}

function formatValue(row: Row): string {
  const value = Number(settings[row.key as keyof Settings]);
  if (row.key === 'aiPanelHeight') return `${Math.round(value * 100)}%`;
  if (row.key === 'aiPanelOpacity') return `${Math.round(value * 100)}%`;
  if (row.key === 'radiusScale' || row.key === 'fontScale') return `${value.toFixed(2)}×`;
  return `${value}${row.unit || ''}`;
}

async function runAction(action?: string): Promise<void> {
  if (action === 'diag') ui.sheet = 'diag';
  else if (action === 'export') {
    const data = await rpc<{ state: { history: Array<Record<string, unknown>> } }>('state.load');
    const lines = data.state.history.map(
      (item, index) => `${index + 1}. [${item.platform}] ${item.title} — ${item.author}`
    );
    await window.aicode.clipboard.write(`# 流光观看记录\n\n${lines.join('\n') || '（空）'}`);
    pushToast('已复制到剪贴板', 'ok');
  } else if (action === 'clear') {
    await rpc('state.history.clear');
    pushToast('观看记录已清空', 'ok');
  }
}

async function copyConfig(): Promise<void> {
  await window.aicode.clipboard.write(JSON.stringify(settings, null, 2));
  pushToast('配置已复制', 'ok');
}
</script>

<style scoped>
.settings {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 8px;
}
.group {
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--sf-line);
  overflow: hidden;
}
.group__head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 12px;
  text-align: left;
}
.group__icon {
  width: 28px;
  height: 28px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  flex: none;
}
.group__title {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.group__title strong {
  font-size: 12.5px;
  font-weight: 650;
}
.group__title span {
  font-size: 10px;
  color: var(--sf-text-3);
}
.group__body {
  padding: 0 12px 8px;
  animation: fadeUp 200ms var(--sf-ease) both;
}

.row-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid var(--sf-line);
  width: 100%;
  text-align: left;
}
.row-item--stack {
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
}
.row-item--action:active {
  opacity: 0.7;
}
.row-item--info {
  font-size: 10.5px;
  color: var(--sf-text-3);
  line-height: 1.5;
}
.row-item__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.row-item__text strong {
  font-size: 12px;
  font-weight: 550;
}
.row-item__text strong.danger {
  color: #fca5a5;
}
.row-item__text span {
  font-size: 10px;
  color: var(--sf-text-3);
  line-height: 1.4;
}
.row-item__label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.row-item__label strong {
  font-size: 12px;
  font-weight: 550;
}
.row-item__value {
  font-size: 10.5px;
  color: var(--sf-flow-1);
  background: var(--sf-flow-soft);
  padding: 1px 7px;
  border-radius: 999px;
}
.seg--wrap {
  flex-wrap: wrap;
}
.seg--wrap {
  display: flex;
}
.seg--wrap button {
  flex: 1;
  height: 26px;
  padding: 0 10px;
  font-size: 11px;
}
.swatches {
  display: flex;
  gap: 8px;
}
.swatch {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
  border: 2px solid transparent;
  transition: all var(--sf-t-fast) var(--sf-ease);
}
.swatch.is-on {
  border-color: rgba(255, 255, 255, 0.8);
  transform: scale(1.06);
}
.slider {
  margin: 2px 0 4px;
}

.about {
  margin-top: 4px;
  padding: 14px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(110, 123, 255, 0.12), rgba(167, 139, 250, 0.06));
  border: 1px solid rgba(110, 123, 255, 0.2);
}
.about__brand {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--sf-flow-2);
}
.about__brand strong {
  font-size: 12.5px;
  color: var(--sf-text);
}
.about__brand span {
  font-size: 10px;
  color: var(--sf-text-3);
}
.about__text {
  margin: 7px 0 10px;
  font-size: 10.5px;
  line-height: 1.55;
  color: var(--sf-text-2);
}
.about__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.about__actions .pill {
  height: 28px;
  font-size: 10.5px;
  background: rgba(255, 255, 255, 0.06);
}

/* ── 账号卡片 ── */
.account__row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 2px;
  border-bottom: 1px solid var(--sf-line-soft, rgba(255,255,255,.07));
}
.account__row:last-of-type { border-bottom: none; }
.account__dot {
  width: 8px; height: 8px; border-radius: 999px; flex: none;
}
.account__name {
  flex: 1; min-width: 0; font-size: 12px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.account__state {
  font-size: 10.5px; color: var(--sf-dim, rgba(255,255,255,.5));
  max-width: 96px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.account__state.is-on { color: var(--sf-ok, #34d399); }
.account__editor {
  margin-top: 10px; padding: 10px;
  border-radius: 12px;
  background: var(--sf-glass-2, rgba(255,255,255,.04));
  border: 1px solid var(--sf-line, rgba(255,255,255,.1));
  display: flex; flex-direction: column; gap: 8px;
}
.account__label { font-size: 11px; color: var(--sf-dim, rgba(255,255,255,.6)); }
.account__input {
  width: 100%; box-sizing: border-box;
  padding: 8px 10px; border-radius: 10px;
  border: 1px solid var(--sf-line, rgba(255,255,255,.12));
  background: rgba(0,0,0,.24); color: inherit;
  font-size: 11.5px; line-height: 1.5;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  resize: vertical;
}
.account__actions { display: flex; gap: 6px; flex-wrap: wrap; }
.pill--primary { background: var(--sf-accent, #4d6bfe); color: #fff; border-color: transparent; }
.pill--danger { color: #f87171; border-color: rgba(248,113,113,.35); }
.account__hint {
  margin: 8px 0 0; font-size: 10.5px; line-height: 1.6;
  color: var(--sf-dim, rgba(255,255,255,.5));
}
</style>
