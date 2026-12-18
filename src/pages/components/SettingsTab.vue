<template>
  <div class="settings">
    <header class="settings__head">
      <h1>设置</h1>
      <span>改动即时生效并自动保存</span>
    </header>

    <div class="settings__scroll">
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
            <div v-if="row.type === 'switch'" class="row">
              <div class="row__text">
                <strong>{{ row.label }}</strong>
                <span v-if="row.desc">{{ row.desc }}</span>
              </div>
              <button class="switch" :class="{ 'is-on': Boolean(settings[row.key]) }" @click="toggleSwitch(row.key)">
                <i />
              </button>
            </div>

            <div v-else-if="row.type === 'segment'" class="row row--stack">
              <div class="row__text">
                <strong>{{ row.label }}</strong>
                <span v-if="row.desc">{{ row.desc }}</span>
              </div>
              <div class="seg">
                <button
                  v-for="opt in row.options"
                  :key="String(opt.value)"
                  :class="{ 'is-on': settings[row.key] === opt.value }"
                  @click="set(row.key, opt.value)"
                >
                  {{ opt.label }}
                </button>
              </div>
            </div>

            <div v-else-if="row.type === 'range'" class="row row--stack">
              <div class="row__label">
                <strong>{{ row.label }}</strong>
                <span class="row__value num">{{ formatValue(row) }}</span>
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

            <div v-else-if="row.type === 'color'" class="row row--stack">
              <div class="row__text">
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

            <button v-else-if="row.type === 'action'" class="row row--action" @click="runAction(row.action)">
              <div class="row__text">
                <strong :class="{ danger: row.danger }">{{ row.label }}</strong>
                <span v-if="row.desc">{{ row.desc }}</span>
              </div>
              <Icon name="chevronRight" :size="15" class="dim" />
            </button>
          </template>
        </div>
      </section>

      <p class="about">
        流光 ShortFlow <span class="num">v3.0.0</span> · 为 AiCode 打造<br />
        视频与数据来自 B 站公开接口 · Cookie 存在本机 Keystore
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';

defineProps<{ standalone?: boolean }>();
import Icon from './Icon.vue';
import type { Settings } from '../../lib/types';
import { openPage, patchSettings, pushToast, settings } from '../lib/state';
import { rpc } from '../lib/bridge';

interface Row {
  type: 'switch' | 'segment' | 'range' | 'color' | 'action';
  key?: keyof Settings;
  label: string;
  desc?: string;
  options?: Array<{ label: string; value: string | number }>;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  action?: string;
  danger?: boolean;
}

const groups: Array<{ id: string; title: string; desc: string; icon: string; rows: Row[] }> = [
  {
    id: 'look',
    title: '外观',
    desc: '主题、主色、透明度',
    icon: 'sun',
    rows: [
      {
        type: 'segment',
        key: 'theme',
        label: '主题',
        desc: '跟随宿主时随系统深浅色切换',
        options: [
          { label: '跟随', value: 'auto' },
          { label: '深色', value: 'dark' },
          { label: '浅色', value: 'light' }
        ]
      },
      { type: 'color', key: 'accent', label: '主色', desc: '用于按钮、进度条与选中态' },
      { type: 'range', key: 'topOpacity', label: '顶部栏透明度', desc: '播放页顶部信息的不透明度', min: 0.35, max: 1, step: 0.05 },
      { type: 'range', key: 'aiOpacity', label: 'AI 条透明度', desc: 'AI 进度条的不透明度，越低越不挡画面', min: 0.3, max: 1, step: 0.05 },
      { type: 'range', key: 'aiPanelHeight', label: 'AI 面板高度', desc: '展开后最多占屏幕的比例，越低越不挡画面', min: 0.25, max: 0.62, step: 0.02 },
      { type: 'range', key: 'radiusScale', label: '圆角', min: 0.6, max: 1.4, step: 0.05, unit: '×' },
      { type: 'range', key: 'fontScale', label: '字号', min: 0.85, max: 1.25, step: 0.05, unit: '×' },
      { type: 'switch', key: 'reduceMotion', label: '减少动效' },
      { type: 'switch', key: 'ambientGlow', label: '封面氛围背景' }
    ]
  },
  {
    id: 'play',
    title: '播放',
    desc: '画质、静音、续播',
    icon: 'play',
    rows: [
      {
        type: 'segment',
        key: 'quality',
        label: '画质',
        desc: '游客最高 480P，登录后 720P',
        options: [
          { label: '自动', value: 'auto' },
          { label: '省流', value: 'low' },
          { label: '标准', value: 'std' },
          { label: '高清', value: 'high' }
        ]
      },
      { type: 'switch', key: 'autoplay', label: '自动播放', desc: '进入播放页自动起播' },
      { type: 'switch', key: 'muted', label: '默认静音' },
      { type: 'switch', key: 'loop', label: '单个循环' },
      { type: 'switch', key: 'autoNext', label: '播完自动下一个' },
      { type: 'switch', key: 'preloadNext', label: '预加载下一个' },
      {
        type: 'segment',
        key: 'playbackRate',
        label: '默认倍速',
        options: [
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
    desc: '滑动、双击、长按',
    icon: 'fingerprint',
    rows: [
      { type: 'switch', key: 'gestureSwipe', label: '上下滑动切换视频' },
      { type: 'switch', key: 'gestureDoubleTapLike', label: '双击点赞' },
      { type: 'switch', key: 'gestureLongPressSpeed', label: '长按 2× 快进' },
      { type: 'switch', key: 'gestureSideSeek', label: '两侧点击快进/快退' },
      { type: 'range', key: 'seekStep', label: '快进步长', min: 3, max: 30, step: 1, unit: ' 秒' },
      { type: 'range', key: 'swipeThreshold', label: '滑动触发距离', min: 30, max: 120, step: 2, unit: ' px' }
    ]
  },
  {
    id: 'danmaku',
    title: '弹幕与评论',
    desc: '字号、排序、分页',
    icon: 'comment',
    rows: [
      { type: 'range', key: 'captionSize', label: '弹幕字号', min: 12, max: 20, step: 1, unit: ' px' },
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
      { type: 'switch', key: 'aiShowTodo', label: 'AI 面板显示任务清单' },
      { type: 'switch', key: 'aiShowReasoning', label: 'AI 面板显示思考过程' }
    ]
  },
  {
    id: 'data',
    title: '数据与诊断',
    desc: '记录、导出、网络诊断',
    icon: 'chart',
    rows: [
      { type: 'switch', key: 'diagEnabled', label: '记录网络诊断' },
      { type: 'action', label: '网络诊断', desc: '查看每次请求的状态码与耗时', action: 'diag' },
      { type: 'action', label: '复制当前配置', desc: '以 JSON 复制到剪贴板', action: 'copy' },
      { type: 'action', label: '清空观看记录', desc: '不会删除登录 Cookie', action: 'clear', danger: true }
    ]
  }
];

const open = reactive<Record<string, boolean>>({ look: true, play: true, gesture: false, danmaku: false, data: false });

const accents = [
  { id: 'bili', css: 'linear-gradient(135deg,#FB7299,#FF9EBB)' },
  { id: 'blue', css: 'linear-gradient(135deg,#6E7BFF,#A78BFA)' },
  { id: 'cyan', css: 'linear-gradient(135deg,#1FB6D8,#38BDF8)' },
  { id: 'orange', css: 'linear-gradient(135deg,#FF7A2F,#FFB03A)' }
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
  if (row.key === 'topOpacity' || row.key === 'aiOpacity' || row.key === 'aiPanelHeight') return `${Math.round(value * 100)}%`;
  if (row.key === 'radiusScale' || row.key === 'fontScale') return `${value.toFixed(2)}×`;
  return `${value}${row.unit || ''}`;
}

async function runAction(action?: string): Promise<void> {
  if (action === 'diag') {
    openPage('diag');
  } else if (action === 'copy') {
    await window.aicode.clipboard.write(JSON.stringify(settings, null, 2)).catch(() => undefined);
    pushToast('配置已复制', 'ok');
  } else if (action === 'clear') {
    await rpc('state.history.clear').catch(() => undefined);
    pushToast('观看记录已清空', 'ok');
  }
}
</script>

<style scoped>
.settings {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.settings__head {
  flex: none;
  padding: calc(env(safe-area-inset-top, 0px) + 14px) 16px 10px;
}
.settings__head h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}
.settings__head span {
  font-size: 10.5px;
  color: var(--sf-text-3);
}
.settings__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 0 12px 24px;
}
.group + .group {
  margin-top: 10px;
}

.group {
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  overflow: hidden;
}
.group__head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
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
  padding: 0 12px 6px;
}

.row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid var(--sf-line);
  width: 100%;
  text-align: left;
}
.row--stack {
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
}
.row--action:active {
  opacity: 0.7;
}
.row__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.row__text strong {
  font-size: 12px;
  font-weight: 550;
}
.row__text strong.danger {
  color: var(--sf-err);
}
.row__text span {
  font-size: 10px;
  color: var(--sf-text-3);
  line-height: 1.4;
}
.row__label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.row__label strong {
  font-size: 12px;
  font-weight: 550;
}
.row__value {
  font-size: 10.5px;
  color: var(--sf-flow-1);
  background: var(--sf-flow-soft);
  padding: 1px 7px;
  border-radius: 999px;
}
.seg {
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: 999px;
  background: var(--sf-card-2);
}
.seg button {
  flex: 1;
  height: 28px;
  border-radius: 999px;
  font-size: 11px;
  color: var(--sf-text-2);
}
.seg button.is-on {
  background: var(--sf-text);
  color: var(--sf-bg);
  font-weight: 650;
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
}
.swatch.is-on {
  border-color: var(--sf-text);
}
.slider {
  margin: 2px 0 4px;
}
.about {
  text-align: center;
  font-size: 9.5px;
  line-height: 1.7;
  color: var(--sf-text-3);
  margin: 6px 0 0;
}
</style>
