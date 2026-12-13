<template>
  <div class="hud" :class="[`hud--${settings.aiPosition}`, { 'hud--open': open }]">
    <!-- 收起态：一条不会挡视线的胶囊 -->
    <button v-if="!open" class="mini glass" @click="expand">
      <span class="mini__pulse" :class="`is-${active?.status || 'idle'}`">
        <i /><i /><i />
      </span>
      <span class="mini__text">
        <template v-if="runningCount">
          <strong>{{ runningCount }} 个会话在跑</strong>
          <em>·</em>
          <span class="mini__action">{{ active?.action || '正在思考' }}</span>
        </template>
        <template v-else-if="active">
          <strong class="ellipsis">{{ active.title }}</strong>
          <em>·</em>
          <span class="mini__action">{{ active.action }}</span>
        </template>
        <template v-else>AI 工作台 · 暂无会话</template>
      </span>
      <span v-if="ai.sessions.length" class="mini__count num">{{ ai.sessions.length }}</span>
      <Icon name="chevronUp" :size="14" class="mini__chev" />
    </button>

    <!-- 展开态 -->
    <section
      v-else
      class="panel glass"
      :class="{ 'glass--no-blur': !settings.aiPanelBlur }"
      :style="{ height: `${panelHeight}px`, maxHeight: '78vh', '--panel-o': panelOpacity }"
    >
      <header class="panel__head">
        <div class="panel__title">
          <Icon name="sparkles" :size="15" />
          <strong>AI 工作台</strong>
          <span v-if="runningCount" class="panel__live"><i />{{ runningCount }} 运行中</span>
          <span v-else class="panel__idle">空闲</span>
        </div>
        <div class="panel__tools">
          <button class="icon-btn icon-btn--sm" title="打开会话" @click="openChat">
            <Icon name="external" :size="16" />
          </button>
          <button class="icon-btn icon-btn--sm" title="收起" @click="collapse">
            <Icon name="chevronDown" :size="16" />
          </button>
        </div>
      </header>

      <div v-if="ai.sessions.length" class="chips hide-scroll">
        <button
          v-for="session in ai.sessions"
          :key="session.id"
          class="chip"
          :class="{ 'is-on': session.id === ai.activeId }"
          @click="focus(session.id)"
        >
          <i class="chip__dot" :class="`is-${session.status}`" />
          <span class="chip__title">{{ session.title }}</span>
          <span v-if="session.unread" class="chip__unread" />
        </button>
      </div>

      <div class="panel__body hide-scroll">
        <template v-if="active">
          <div class="status">
            <span class="status__badge" :class="`is-${active.status}`">
              <i v-if="active.status === 'thinking'" class="dots"><b /><b /><b /></i>
              <Icon v-else-if="active.status === 'writing'" name="pulse" :size="13" />
              <Icon v-else-if="active.status === 'working'" name="terminal" :size="13" />
              <Icon v-else-if="active.status === 'done'" name="check" :size="13" />
              <Icon v-else-if="active.status === 'error'" name="alert" :size="13" />
              <Icon v-else name="clock" :size="13" />
            </span>
            <div class="status__text">
              <strong>{{ active.action }}</strong>
              <span class="status__meta">
                <template v-if="active.running">已运行 {{ elapsed(active.runSince) }}</template>
                <template v-else>{{ active.messages }} 条消息</template>
                <template v-if="active.toolName && active.status === 'working'"> · {{ active.toolName }}</template>
              </span>
            </div>
            <button v-if="active.running" class="stop-btn" @click="stop">
              <Icon name="stop" :size="11" />
              停止
            </button>
          </div>

          <div v-if="settings.aiShowTodo && active.todos.length" class="todo" :class="{ 'is-open': todoOpen }">
            <button class="todo__bar" @click="todoOpen = !todoOpen">
              <span class="todo__ring">
                <svg viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="4" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="var(--sf-flow-1)"
                    stroke-width="4"
                    stroke-linecap="round"
                    :stroke-dasharray="`${todoPercent * 0.942} 94.2`"
                    transform="rotate(-90 18 18)"
                  />
                </svg>
                <span class="num">{{ doneCount }}/{{ active.todos.length }}</span>
              </span>
              <span class="todo__now">
                <strong>任务清单</strong>
                <em class="ellipsis">{{ currentTodo || `${doneCount} 项已完成` }}</em>
              </span>
              <Icon :name="todoOpen ? 'chevronUp' : 'chevronDown'" :size="13" class="dim" />
            </button>
            <ul v-if="todoOpen" class="todo__list">
              <li v-for="(todo, index) in active.todos.slice(0, 8)" :key="index" :class="`is-${todo.status}`">
                <span class="todo__mark">
                  <Icon v-if="todo.status === 'completed'" name="check" :size="11" />
                  <span v-else-if="todo.status === 'in_progress'" class="todo__spin" />
                </span>
                <span class="todo__subject">{{ todo.subject }}</span>
              </li>
            </ul>
          </div>

          <div v-if="active.stream || active.status === 'thinking'" class="stream">
            <div class="stream__label">
              <span>正文</span>
              <span v-if="active.status === 'writing'" class="stream__live">流式输出中</span>
            </div>
            <div
              v-if="active.stream"
              class="stream__body"
              :class="{ 'is-live': active.status === 'writing' }"
              v-html="render(active.stream)"
            />
            <div v-else class="stream__ghost">
              <span class="shimmer-text">正在组织语言…</span>
            </div>
          </div>

          <div v-if="settings.aiShowApprovals && ai.approvals.length" class="approve">
            <div v-for="approval in ai.approvals" :key="approval.id" class="approve__card">
              <div class="approve__head">
                <Icon name="lock" :size="13" />
                <strong>{{ approval.title }}</strong>
              </div>
              <p class="approve__summary">{{ approval.summary }}</p>
              <pre v-if="approval.details" class="approve__detail">{{ approval.details.slice(0, 240) }}</pre>
              <div class="approve__actions">
                <button class="btn-ghost approve__deny" :disabled="ai.approvalBusy" @click="resolve(approval, false)">拒绝</button>
                <button class="btn-primary" :disabled="ai.approvalBusy" @click="resolve(approval, true)">允许本次</button>
              </div>
            </div>
          </div>

          <div v-if="settings.aiShowReasoning && active.reasoning" class="think">
            <button class="think__toggle" @click="showThink = !showThink">
              <Icon name="brain" :size="13" />
              <span>思考过程</span>
              <Icon :name="showThink ? 'chevronUp' : 'chevronDown'" :size="12" />
            </button>
            <p v-if="showThink" class="think__body">{{ active.reasoning.slice(-1200) }}</p>
          </div>

          <div v-if="active.stream || active.status === 'thinking'" class="stream">
            <div class="stream__label">
              <span>正文</span>
              <span v-if="active.status === 'writing'" class="stream__live">流式输出中</span>
            </div>
            <div
              v-if="active.stream"
              class="stream__body"
              :class="{ 'is-live': active.status === 'writing' }"
              v-html="render(active.stream)"
            />
            <div v-else class="stream__ghost">
              <span class="shimmer-text">正在组织语言…</span>
            </div>
          </div>

          <div v-if="!active.stream && active.status === 'idle'" class="empty">
            <Icon name="brain" :size="20" />
            <p>这个会话在等你。发一句话让它继续。</p>
          </div>
        </template>

        <div v-else class="empty">
          <Icon name="sparkles" :size="22" />
          <p>还没有 AI 会话。去聊天页发第一条消息，这里会实时显示它在做什么。</p>
        </div>
      </div>

      <footer class="composer">
        <div class="composer__quick hide-scroll">
          <button v-for="prompt in quick" :key="prompt" class="quick" @click="useQuick(prompt)">{{ prompt }}</button>
        </div>
        <div class="composer__field">
          <textarea
            v-model="ai.composer"
            rows="1"
            placeholder="追加要求，例如：先别改样式，只修数据"
            @keydown.enter.exact.prevent="send"
            @input="autoGrow"
          />
          <button class="send" :disabled="!ai.composer.trim() || ai.sending || !active" @click="send">
            <Icon name="send" :size="16" />
          </button>
        </div>
      </footer>

      <div class="grip" @pointerdown.prevent="startResize">
        <span />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import Icon from './Icon.vue';
import { ai, focusSession, markdown, resolveApproval, sendToAi } from '../lib/ai';
import { patchSettings, pushToast, settings, ui } from '../lib/state';

const open = ref(false);
const showThink = ref(false);
const quick = ['继续', '先停下', '解释一下', '换个思路'];

const active = computed(() => ai.sessions.find((item) => item.id === ai.activeId) || ai.sessions[0] || null);
const runningCount = computed(() => ai.sessions.filter((item) => item.running).length);
const doneCount = computed(() => active.value?.todos.filter((todo) => todo.status === 'completed').length || 0);
const todoPercent = computed(() => {
  const total = active.value?.todos.length || 0;
  return total ? Math.round((doneCount.value / total) * 100) : 0;
});

const panelHeight = ref(360);
const panelOpacity = computed(() => 0.55 + (settings.aiPanelOpacity - 0.3) * 0.55);
const todoOpen = ref(false);
const currentTodo = computed(() => {
  const list = active.value?.todos || [];
  return (list.find((item) => item.status === 'in_progress') || list.find((item) => item.status === 'pending') || list[list.length - 1])?.subject || '';
});

function syncHeight(): void {
  panelHeight.value = Math.round(window.innerHeight * settings.aiPanelHeight);
}

onMounted(() => {
  syncHeight();
  syncHudOffset();
  window.addEventListener('resize', syncHeight);
  if (!settings.aiDockCollapsed && ai.sessions.some((item) => item.running)) {
    open.value = true;
    ui.aiExpanded = true;
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', syncHeight);
  document.documentElement.style.removeProperty('--sf-hud-bottom');
});

watch(
  () => ai.sessions.filter((item) => item.running).length,
  (count) => {
    if (count > 0 && !open.value && !settings.aiDockCollapsed) expand();
  }
);

function syncHudOffset(): void {
  const root = document.documentElement;
  if (open.value) {
    root.style.setProperty('--sf-hud-bottom', `${Math.round(panelHeight.value + 66)}px`);
  } else {
    root.style.setProperty('--sf-hud-bottom', '104px');
  }
}

function expand(): void {
  open.value = true;
  syncHudOffset();
  ui.aiExpanded = true;
  syncHeight();
  if (!ai.activeId && ai.sessions[0]) focusSession(ai.sessions[0].id);
}

function collapse(): void {
  open.value = false;
  ui.aiExpanded = false;
  syncHudOffset();
  patchSettings({ aiDockCollapsed: true }, true);
}

function focus(id: string): void {
  focusSession(id);
  showThink.value = false;
}

function render(text: string): string {
  return markdown(text);
}

function elapsed(since: number): string {
  if (!since) return '刚刚';
  const seconds = Math.max(0, Math.floor((Date.now() - since) / 1000));
  if (seconds < 60) return `${seconds}s`;
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

function useQuick(prompt: string): void {
  ai.composer = prompt;
}

async function send(): Promise<void> {
  const text = ai.composer.trim();
  if (!text || ai.sending) return;
  const ok = await sendToAi(text);
  if (!ok) pushToast(ai.error || '发送失败', 'error');
}

async function stop(): Promise<void> {
  if (!active.value) return;
  try {
    await window.aicode.chat.stop(active.value.id);
    pushToast('已请求停止', 'info');
  } catch {
    pushToast('停止失败', 'error');
  }
}

async function openChat(): Promise<void> {
  if (!active.value) return;
  try {
    await window.aicode.chat.openSession(active.value.id);
  } catch {
    pushToast('打开会话失败', 'error');
  }
}

async function resolve(approval: Parameters<typeof resolveApproval>[0], allow: boolean): Promise<void> {
  await resolveApproval(approval, allow);
}

function autoGrow(event: Event): void {
  const el = event.target as HTMLTextAreaElement;
  el.style.height = 'auto';
  el.style.height = `${Math.min(96, el.scrollHeight)}px`;
}

let startY = 0;
let startHeight = 0;
let resizing = false;

function startResize(event: PointerEvent): void {
  resizing = true;
  startY = event.clientY;
  startHeight = panelHeight.value;
  const move = (e: PointerEvent) => {
    if (!resizing) return;
    const delta = settings.aiPosition === 'top' ? e.clientY - startY : startY - e.clientY;
    const next = Math.max(160, Math.min(window.innerHeight * 0.76, startHeight + delta));
    panelHeight.value = next;
    syncHudOffset();
    patchSettings({ aiPanelHeight: Number((next / window.innerHeight).toFixed(3)) });
  };
  const up = () => {
    resizing = false;
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
}

defineExpose({ expand, collapse });
</script>

<style scoped>
.hud {
  /* absolute 依赖父容器定位与高度，展开面板超出时会被裁掉（表现为「展开就消失」）。 */
  position: fixed;
  left: 0;
  right: 0;
  z-index: 26;
  padding: 0 10px;
  pointer-events: none;
  max-height: 100vh;
}
.hud--top {
  top: calc(env(safe-area-inset-top, 0px) + 62px + var(--sf-err-offset, 0px));
}
.hud--bottom {
  bottom: 168px;
}
.hud > * {
  pointer-events: auto;
}

.mini {
  display: flex;
  align-items: center;
  gap: 9px;
  height: 42px;
  padding: 0 12px;
  border-radius: 999px;
  max-width: 100%;
  color: var(--sf-text);
  animation: fadeUp 300ms var(--sf-ease) both;
}
.mini__pulse {
  display: inline-flex;
  align-items: flex-end;
  gap: 2.5px;
  height: 14px;
  flex: none;
}
.mini__pulse i {
  width: 2.5px;
  border-radius: 2px;
  background: var(--sf-flow-1);
  height: 5px;
  opacity: 0.5;
}
.mini__pulse.is-thinking i,
.mini__pulse.is-working i,
.mini__pulse.is-writing i {
  animation: eq 1s ease-in-out infinite;
  opacity: 1;
}
.mini__pulse.is-thinking i:nth-child(2) {
  animation-delay: 0.16s;
}
.mini__pulse.is-thinking i:nth-child(3) {
  animation-delay: 0.32s;
}
.mini__pulse.is-working i:nth-child(2) {
  animation-delay: 0.22s;
}
.mini__pulse.is-writing i:nth-child(2) {
  animation-delay: 0.1s;
}
@keyframes eq {
  0%,
  100% {
    height: 4px;
  }
  50% {
    height: 13px;
  }
}
.mini__text {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
}
.mini__text strong {
  font-size: 11.5px;
  font-weight: 650;
}
.mini__text em {
  font-style: normal;
  color: var(--sf-text-3);
}
.mini__action {
  color: var(--sf-text-2);
  overflow: hidden;
  text-overflow: ellipsis;
}
.mini__count {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  flex: none;
}
.mini__chev {
  color: var(--sf-text-3);
  flex: none;
}

.panel {
  display: flex;
  flex-direction: column;
  border-radius: calc(var(--sf-r-lg) * var(--sf-rs));
  background: rgba(9, 11, 17, var(--panel-o));
  overflow: hidden;
  animation: panelIn 280ms var(--sf-ease) both;
  position: relative;
}
@keyframes panelIn {
  from {
    opacity: 0;
    transform: translateY(-8px) scale(0.99);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.panel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 8px 4px 12px;
}
.panel__title {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: var(--sf-text);
}
.panel__title strong {
  font-size: 12.5px;
  letter-spacing: 0.01em;
}
.panel__live {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  color: var(--sf-flow-1);
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--sf-flow-soft);
}
.panel__live i {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--sf-flow-1);
  animation: breathe 1.6s infinite;
}
.panel__idle {
  font-size: 10px;
  color: var(--sf-text-3);
}
.panel__tools {
  display: flex;
  gap: 2px;
}
.icon-btn--sm {
  width: 30px;
  height: 30px;
}
.icon-btn--sm :deep(svg) {
  width: 16px;
}

.chips {
  display: flex;
  gap: 6px;
  padding: 4px 10px 8px;
  overflow-x: auto;
  flex: none;
  mask-image: linear-gradient(to right, #000 86%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, #000 86%, transparent 100%);
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-2);
  font-size: 10.5px;
  white-space: nowrap;
  transition: all var(--sf-t-fast) var(--sf-ease);
}
.chip.is-on {
  background: var(--sf-flow-soft);
  border-color: var(--sf-flow-1);
  color: var(--sf-text);
}
.chip__dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--sf-text-3);
}
.chip__dot.is-thinking,
.chip__dot.is-working,
.chip__dot.is-writing {
  background: var(--sf-flow-1);
  box-shadow: 0 0 6px var(--sf-flow-1);
  animation: breathe 1.4s infinite;
}
.chip__dot.is-done {
  background: var(--sf-ok);
}
.chip__dot.is-error {
  background: var(--sf-err);
}
.chip__title {
  max-width: 96px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.chip__unread {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--sf-flow-3);
}

.panel__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 12px 8px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.panel__body > * {
  flex: none;
}
.panel__body {
  mask-image: linear-gradient(to bottom, #000 90%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, #000 90%, transparent 100%);
}

.status {
  display: flex;
  align-items: center;
  gap: 9px;
}
.status__badge {
  width: 26px;
  height: 26px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  flex: none;
}
.status__badge.is-done {
  background: rgba(52, 211, 153, 0.14);
  color: var(--sf-ok);
}
.status__badge.is-error {
  background: rgba(248, 113, 113, 0.14);
  color: var(--sf-err);
}
.status__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}
.status__text strong {
  font-size: 12px;
  font-weight: 650;
}
.status__meta {
  font-size: 10px;
  color: var(--sf-text-3);
}
.dots {
  display: inline-flex;
  gap: 2px;
}
.dots b {
  width: 3px;
  height: 3px;
  border-radius: 999px;
  background: currentColor;
  animation: dotBlink 1.1s infinite;
}
.dots b:nth-child(2) {
  animation-delay: 0.16s;
}
.dots b:nth-child(3) {
  animation-delay: 0.32s;
}
.stop-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid var(--sf-line-2);
  font-size: 10px;
  color: var(--sf-text-2);
}

.todo {
  position: sticky;
  top: 0;
  z-index: 2;
  border-radius: 12px;
  background: rgba(12, 14, 21, 0.94);
  border: 1px solid var(--sf-line);
  backdrop-filter: blur(10px);
  overflow: hidden;
}
.todo__bar {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 9px;
  text-align: left;
}
.todo__ring {
  width: 26px;
  height: 26px;
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
}
.todo__ring svg {
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  width: 26px;
  height: 26px;
}
.todo__ring .num {
  font-size: 7.5px;
  font-weight: 700;
  color: var(--sf-text-2);
}
.todo__now {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.todo__now strong {
  font-size: 10.5px;
  font-weight: 650;
}
.todo__now em {
  font-style: normal;
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.todo.is-open .todo__now em {
  display: none;
}
.todo__list {
  margin: 0;
  padding: 2px 10px 8px;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-height: 132px;
  overflow-y: auto;
}
.todo__list li {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 10.5px;
  color: var(--sf-text-2);
  line-height: 1.35;
}
.todo__list li.is-completed .todo__subject {
  text-decoration: line-through;
  color: var(--sf-text-3);
}
.todo__list li.is-in_progress .todo__subject {
  color: var(--sf-text);
}
.todo__mark {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  border: 1.4px solid var(--sf-line-2);
  display: grid;
  place-items: center;
  flex: none;
  margin-top: 1px;
}
.todo__list li.is-completed .todo__mark {
  background: var(--sf-ok);
  border-color: transparent;
  color: #04120c;
}
.todo__list li.is-in_progress .todo__mark {
  border-color: var(--sf-flow-1);
}
.todo__spin {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  border: 1.4px solid var(--sf-flow-1);
  border-top-color: transparent;
  animation: spin 700ms linear infinite;
}
.todo__subject {
  min-width: 0;
}

.approve__card {
  border-radius: 14px;
  padding: 10px;
  background: rgba(251, 191, 36, 0.08);
  border: 1px solid rgba(251, 191, 36, 0.28);
}
.approve__head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: #fcd34d;
  margin-bottom: 4px;
}
.approve__summary {
  margin: 0 0 6px;
  font-size: 11px;
  color: var(--sf-text-2);
  line-height: 1.45;
}
.approve__detail {
  margin: 0 0 8px;
  padding: 7px 8px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.28);
  font-family: var(--aicode-font-mono, ui-monospace, monospace);
  font-size: 9.5px;
  color: var(--sf-text-2);
  overflow-x: auto;
  max-height: 90px;
  white-space: pre-wrap;
  word-break: break-all;
}
.approve__actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}
.approve__actions .btn-primary,
.approve__actions .btn-ghost {
  height: 30px;
  padding: 0 12px;
  font-size: 11px;
}
.approve__deny {
  color: var(--sf-text-2);
}

.think__toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  font-size: 10px;
  color: var(--sf-text-2);
}
.think__body {
  margin: 6px 0 0;
  padding: 9px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  border-left: 2px solid var(--sf-line-2);
  font-size: 10.5px;
  line-height: 1.55;
  color: var(--sf-text-3);
  white-space: pre-wrap;
  max-height: 120px;
  overflow-y: auto;
}

.stream__label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 9.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--sf-text-3);
  margin-bottom: 4px;
}
.stream__live {
  color: var(--sf-flow-1);
  letter-spacing: 0;
  text-transform: none;
}
.stream__body {
  font-size: 12px;
  line-height: 1.62;
  color: var(--sf-text);
  word-break: break-word;
}
.stream__body :deep(p) {
  margin: 0 0 6px;
}
.stream__body :deep(code) {
  padding: 1px 5px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.08);
  font-family: var(--aicode-font-mono, monospace);
  font-size: 10.5px;
}
.stream__body :deep(pre) {
  padding: 8px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.34);
  overflow-x: auto;
  font-size: 10px;
}
.stream__body.is-live :deep(p:last-child)::after {
  content: '';
  display: inline-block;
  width: 2px;
  height: 1em;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--sf-flow-1);
  animation: caret 1s step-end infinite;
}
.stream__ghost {
  font-size: 12px;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 18px 12px;
  color: var(--sf-text-3);
  text-align: center;
}
.empty p {
  margin: 0;
  font-size: 11px;
  line-height: 1.5;
  max-width: 240px;
}

.composer {
  flex: none;
  padding: 6px 10px 8px;
  border-top: 1px solid var(--sf-line);
  background: linear-gradient(to top, rgba(0, 0, 0, 0.16), transparent);
}
.composer__quick {
  display: flex;
  gap: 5px;
  overflow-x: auto;
  padding-bottom: 6px;
}
.quick {
  height: 22px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid var(--sf-line);
  background: rgba(255, 255, 255, 0.04);
  font-size: 10px;
  color: var(--sf-text-2);
  white-space: nowrap;
}
.composer__field {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  padding: 5px 5px 5px 12px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--sf-line);
}
.composer__field:focus-within {
  border-color: var(--sf-flow-1);
}
.composer__field textarea {
  flex: 1;
  min-width: 0;
  resize: none;
  max-height: 96px;
  padding: 6px 0;
  font-size: 12px;
  line-height: 1.45;
}
.composer__field textarea::placeholder {
  color: var(--sf-text-3);
}
.send {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, var(--sf-flow-1), var(--sf-flow-2));
  color: #fff;
  flex: none;
  box-shadow: 0 6px 16px -6px var(--sf-flow-1);
  transition: transform var(--sf-t-fast) var(--sf-ease);
}
.send:active {
  transform: scale(0.92);
}
.send:disabled {
  opacity: 0.3;
  box-shadow: none;
}

.grip {
  height: 14px;
  display: grid;
  place-items: center;
  cursor: ns-resize;
  flex: none;
}
.grip span {
  width: 36px;
  height: 3px;
  border-radius: 999px;
  background: var(--sf-line-2);
}
.hud--bottom .grip {
  order: -1;
}
</style>
