<template>
  <div class="dock" :style="{ '--o': panelOpacity }">
    <!-- 折叠：一条半透明胶囊，尽量不挡画面 -->
    <button v-if="!open" class="pill" @click="expand">
      <span class="pulse" :class="`is-${active?.status || 'idle'}`"><i /><i /><i /></span>
      <span class="pill__text">
        <template v-if="runningCount">
          <strong>{{ runningCount }} 个会话在跑</strong>
          <em>·</em>
          <span>{{ active?.action || '正在思考' }}</span>
        </template>
        <template v-else-if="active">
          <strong class="ellipsis">{{ active.title }}</strong>
          <em>·</em>
          <span>{{ active.action }}</span>
        </template>
        <template v-else>AI 工作台 · 暂无会话</template>
      </span>
      <Icon name="chevronDown" :size="13" />
    </button>

    <section v-else class="panel" :style="{ maxHeight: panelMax + 'px' }">
      <header class="panel__head">
        <div class="panel__title">
          <Icon name="sparkles" :size="14" />
          <strong>AI 工作台</strong>
          <span v-if="runningCount" class="live"><i />{{ runningCount }} 运行中</span>
          <span v-else class="idle">空闲</span>
        </div>
        <div class="panel__tools">
          <button v-if="active" class="tool-btn" title="打开会话" @click="openChat">
            <Icon name="external" :size="15" />
          </button>
          <button class="tool-btn" title="收起" @click="collapse">
            <Icon name="chevronUp" :size="15" />
          </button>
        </div>
      </header>

      <div v-if="ai.sessions.length" class="chips">
        <button
          v-for="s in ai.sessions"
          :key="s.id"
          class="chip"
          :class="{ 'is-on': s.id === ai.activeId }"
          @click="focus(s.id)"
        >
          <i class="chip__dot" :class="`is-${s.status}`" />
          <span class="chip__title">{{ s.title }}</span>
        </button>
      </div>

      <div class="panel__body">
        <template v-if="active">
          <div class="status">
            <span class="status__badge" :class="`is-${active.status}`">
              <i v-if="active.status === 'thinking'" class="dots"><b /><b /><b /></i>
              <Icon v-else-if="active.status === 'writing'" name="pulse" :size="12" />
              <Icon v-else-if="active.status === 'working'" name="terminal" :size="12" />
              <Icon v-else-if="active.status === 'done'" name="check" :size="12" />
              <Icon v-else-if="active.status === 'error'" name="alert" :size="12" />
              <Icon v-else name="clock" :size="12" />
            </span>
            <div class="status__text">
              <strong>{{ active.action }}</strong>
              <span>{{ active.running ? `已运行 ${elapsed(active.runSince)}` : `${active.messages} 条消息` }}</span>
            </div>
            <button v-if="active.running" class="stop" @click="stop">
              <Icon name="stop" :size="10" />
              停止
            </button>
          </div>

          <div v-if="settings.aiShowTodo && active.todos.length" class="todo" :class="{ 'is-open': todoOpen }">
            <button class="todo__bar" @click="todoOpen = !todoOpen">
              <span class="ring">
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
              <Icon :name="todoOpen ? 'chevronUp' : 'chevronDown'" :size="12" class="dim" />
            </button>
            <ul v-if="todoOpen" class="todo__list">
              <li v-for="(t, i) in active.todos.slice(0, 8)" :key="i" :class="`is-${t.status}`">
                <span class="mark">
                  <Icon v-if="t.status === 'completed'" name="check" :size="10" />
                  <span v-else-if="t.status === 'in_progress'" class="spin-dot" />
                </span>
                <span>{{ t.subject }}</span>
              </li>
            </ul>
          </div>

          <div v-if="active.stream || active.status === 'thinking'" class="stream">
            <div class="stream__label">
              <span>正文</span>
              <span v-if="active.status === 'writing'" class="stream__live">流式输出中</span>
            </div>
            <div v-if="active.stream" class="stream__body" :class="{ 'is-live': active.status === 'writing' }" v-html="md(active.stream)" />
            <div v-else class="stream__ghost shimmer-text">正在组织语言…</div>
          </div>

          <div v-if="settings.aiShowReasoning && active.reasoning" class="think">
            <button class="think__toggle" @click="showThink = !showThink">
              <Icon name="brain" :size="12" />
              思考过程
              <Icon :name="showThink ? 'chevronUp' : 'chevronDown'" :size="11" />
            </button>
            <p v-if="showThink" class="think__body">{{ active.reasoning.slice(-1000) }}</p>
          </div>
        </template>

        <div v-else class="empty">
          <Icon name="sparkles" :size="20" />
          <p>还没有 AI 会话。去聊天页发第一条消息，这里会实时显示它在做什么。</p>
        </div>
      </div>

      <footer class="composer">
        <div class="composer__field">
          <textarea
            v-model="ai.composer"
            rows="1"
            placeholder="追加要求，例如：先别改样式，只修数据"
            @keydown.enter.exact.prevent="send"
          />
          <button class="send" :disabled="!ai.composer.trim() || ai.sending || !active" @click="send">
            <Icon name="send" :size="15" />
          </button>
        </div>
      </footer>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import Icon from './Icon.vue';
import { ai, focusSession, markdown, resolveApproval, sendToAi } from '../lib/ai';
import { patchSettings, pushToast, settings, ui } from '../lib/state';

const open = ref(false);
const todoOpen = ref(false);
const showThink = ref(false);
const panelHeight = ref(340);
const panelMax = computed(() => Math.min(panelHeight.value, Math.round(window.innerHeight * 0.6)));

const active = computed(() => ai.sessions.find((item) => item.id === ai.activeId) || ai.sessions[0] || null);
const runningCount = computed(() => ai.sessions.filter((item) => item.running).length);
const doneCount = computed(() => active.value?.todos.filter((todo) => todo.status === 'completed').length || 0);
const todoPercent = computed(() => {
  const total = active.value?.todos.length || 0;
  return total ? Math.round((doneCount.value / total) * 100) : 0;
});
const panelOpacity = computed(() => 0.84 + (settings.aiOpacity - 0.3) * 0.2);
const currentTodo = computed(() => {
  const list = active.value?.todos || [];
  return (
    (list.find((item) => item.status === 'in_progress') || list.find((item) => item.status === 'pending') || list[list.length - 1])
      ?.subject || ''
  );
});

void resolveApproval;

function syncHeight(): void {
  panelHeight.value = Math.round(window.innerHeight * settings.aiPanelHeight);
}

function expand(): void {
  open.value = true;
  ui.aiOpen = true;
  syncHeight();
  patchSettings({ aiCollapsed: false }, true);
}

function collapse(): void {
  open.value = false;
  ui.aiOpen = false;
  patchSettings({ aiCollapsed: true }, true);
}

function focus(id: string): void {
  focusSession(id);
  showThink.value = false;
}

function md(text: string): string {
  return markdown(text);
}

function elapsed(since: number): string {
  if (!since) return '刚刚';
  const s = Math.max(0, Math.floor((Date.now() - since) / 1000));
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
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

watch(
  () => ai.sessions.filter((item) => item.running).length,
  (count) => {
    if (count > 0 && !open.value && !settings.aiCollapsed) expand();
  }
);

onMounted(() => {
  syncHeight();
  window.addEventListener('resize', syncHeight);
  open.value = !settings.aiCollapsed && ai.sessions.length > 0;
});

onBeforeUnmount(() => window.removeEventListener('resize', syncHeight));
</script>

<style scoped>
.dock {
  --ai-text: #f4f6fc;
  --ai-text-2: rgba(244, 246, 252, 0.84);
  --ai-text-3: rgba(244, 246, 252, 0.62);
  position: absolute;
  left: 8px;
  right: 8px;
  top: calc(env(safe-area-inset-top, 0px) + 48px);
  z-index: 30;
  pointer-events: none;
  color: var(--ai-text);
}
.dock > * {
  pointer-events: auto;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  height: 34px;
  padding: 0 10px;
  border-radius: 999px;
  background: rgba(10, 12, 18, var(--o));
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  box-shadow: 0 8px 22px -12px rgba(0, 0, 0, 0.8);
}
.pulse {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 12px;
  flex: none;
}
.pulse i {
  width: 2.5px;
  height: 4px;
  border-radius: 2px;
  background: var(--sf-flow-1);
  opacity: 0.5;
}
.pulse i:nth-child(2) {
  height: 7px;
  opacity: 0.7;
}
.pulse i:nth-child(3) {
  height: 5px;
}
.pulse.is-thinking i,
.pulse.is-writing i,
.pulse.is-working i {
  animation: eq 1s ease-in-out infinite;
  opacity: 1;
}
.pulse.is-thinking i:nth-child(2) {
  animation-delay: 0.15s;
}
.pulse.is-thinking i:nth-child(3) {
  animation-delay: 0.3s;
}
@keyframes eq {
  0%,
  100% {
    height: 3px;
  }
  50% {
    height: 12px;
  }
}
.pill__text {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
}
.pill__text strong {
  font-weight: 650;
}
.pill__text em {
  font-style: normal;
  opacity: 0.5;
}
.pill__text span {
  opacity: 0.82;
  overflow: hidden;
  text-overflow: ellipsis;
}

.panel {
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  background: rgba(10, 12, 19, var(--o));
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.9);
  overflow: hidden;
}
.panel__head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 8px 4px 12px;
}
.panel__title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--ai-text);
}
.panel__title strong {
  font-size: 12px;
}
.live {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 9.5px;
  color: var(--sf-flow-1);
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--sf-flow-soft);
}
.live i {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--sf-flow-1);
  animation: breathe 1.6s infinite;
}
.idle {
  font-size: 9.5px;
  color: var(--ai-text-3);
}
.panel__tools {
  display: flex;
  gap: 2px;
}
.tool-btn {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: var(--ai-text-2);
}
.tool-btn:active {
  background: rgba(255, 255, 255, 0.08);
}

.chips {
  flex: none;
  display: flex;
  gap: 5px;
  padding: 4px 10px 8px;
  overflow-x: auto;
  scrollbar-width: none;
}
.chips::-webkit-scrollbar {
  display: none;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--ai-text-2);
  font-size: 10px;
  white-space: nowrap;
}
.chip.is-on {
  background: var(--sf-flow-soft);
  border-color: var(--sf-flow-1);
  color: var(--ai-text);
}
.chip__dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--ai-text-3);
}
.chip__dot.is-thinking,
.chip__dot.is-working,
.chip__dot.is-writing {
  background: var(--sf-flow-1);
}
.chip__dot.is-done {
  background: var(--sf-ok);
}
.chip__title {
  max-width: 88px;
  overflow: hidden;
  text-overflow: ellipsis;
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

.status {
  display: flex;
  align-items: center;
  gap: 8px;
}
.status__badge {
  width: 24px;
  height: 24px;
  border-radius: 8px;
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
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.status__text strong {
  font-size: 11.5px;
  font-weight: 650;
}
.status__text span {
  font-size: 9.5px;
  color: var(--ai-text-3);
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
  animation-delay: 0.15s;
}
.dots b:nth-child(3) {
  animation-delay: 0.3s;
}
.stop {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid var(--sf-line-2);
  font-size: 9.5px;
  color: var(--ai-text-2);
}

.todo {
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.07);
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
.ring {
  width: 24px;
  height: 24px;
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
}
.ring svg {
  position: absolute;
  inset: 0;
  width: 24px;
  height: 24px;
}
.ring span {
  font-size: 7px;
  font-weight: 700;
  color: var(--ai-text-2);
}
.todo__now {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.todo__now strong {
  font-size: 10px;
  font-weight: 650;
}
.todo__now em {
  font-style: normal;
  font-size: 9px;
  color: var(--ai-text-3);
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
  max-height: 120px;
  overflow-y: auto;
}
.todo__list li {
  display: flex;
  gap: 6px;
  align-items: flex-start;
  font-size: 10px;
  color: var(--ai-text-2);
  line-height: 1.35;
}
.todo__list li.is-completed {
  text-decoration: line-through;
  color: var(--ai-text-3);
}
.todo__list li.is-in_progress {
  color: var(--ai-text);
}
.mark {
  width: 11px;
  height: 11px;
  border-radius: 999px;
  border: 1.3px solid var(--sf-line-2);
  display: grid;
  place-items: center;
  flex: none;
  margin-top: 1px;
}
.is-completed .mark {
  background: var(--sf-ok);
  border-color: transparent;
  color: #04120c;
}
.is-in_progress .mark {
  border-color: var(--sf-flow-1);
}
.spin-dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  border: 1.3px solid var(--sf-flow-1);
  border-top-color: transparent;
  animation: spin 700ms linear infinite;
}

.stream__label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 9px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ai-text-3);
  margin-bottom: 3px;
}
.stream__live {
  color: var(--sf-flow-1);
  letter-spacing: 0;
  text-transform: none;
}
.stream__body {
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--ai-text);
  word-break: break-word;
}
.stream__body :deep(p) {
  margin: 0 0 5px;
}
.stream__body :deep(code) {
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.08);
  font-family: var(--aicode-font-mono, monospace);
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
  font-size: 11px;
}

.think__toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  font-size: 9.5px;
  color: var(--ai-text-2);
}
.think__body {
  margin: 5px 0 0;
  padding: 8px 9px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.03);
  border-left: 2px solid var(--sf-line-2);
  font-size: 10px;
  line-height: 1.5;
  color: var(--ai-text-3);
  white-space: pre-wrap;
  max-height: 108px;
  overflow-y: auto;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  padding: 18px 12px;
  color: var(--ai-text-3);
  text-align: center;
}
.empty p {
  margin: 0;
  font-size: 10.5px;
  line-height: 1.5;
  max-width: 230px;
}

.composer {
  flex: none;
  padding: 6px 9px 9px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}
.composer__field {
  display: flex;
  align-items: flex-end;
  gap: 7px;
  padding: 4px 4px 4px 11px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.composer__field textarea {
  flex: 1;
  min-width: 0;
  resize: none;
  max-height: 80px;
  padding: 6px 0;
  font-size: 11.5px;
  line-height: 1.4;
  background: transparent;
  border: none;
  outline: none;
  color: var(--ai-text);
}
.composer__field textarea::placeholder {
  color: var(--ai-text-3);
}
.send {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, var(--sf-flow-1), var(--sf-flow-2));
  color: #fff;
  flex: none;
}
.send:disabled {
  opacity: 0.3;
}
</style>
