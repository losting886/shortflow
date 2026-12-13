/**
 * AI 工作台数据层。
 *
 * 宿主没有 token 级流式事件，所以策略是：
 * 1) 订阅 chat.messages.changed / chat.run.finished 立即刷新；
 * 2) 运行中的会话按 aiPollMs 轮询 listMessages；
 * 3) 用“目标文本 + 逐帧补字”把增量渲染成流式打字机效果（aiStreamSpeed 可调）。
 */
import { reactive } from 'vue';
import type { ChatMessage, ChatSession } from '@jieapi/plugin-sdk/page';

export type AiStatus = 'idle' | 'thinking' | 'working' | 'writing' | 'done' | 'error';

export interface TodoItem {
  subject: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority?: number;
}

export interface AiSessionView {
  id: string;
  title: string;
  mode: string;
  updatedAt: number;
  status: AiStatus;
  action: string;
  toolName: string;
  target: string;
  stream: string;
  reasoning: string;
  thinking: string;
  todos: TodoItem[];
  messages: number;
  lastUser: string;
  error: string;
  unread: boolean;
  running: boolean;
  runSince: number;
  fetchedAt: number;
}

export interface ApprovalView {
  kind: 'tool' | 'question' | 'plan';
  id: string;
  title: string;
  summary: string;
  details: string;
}

export const ai = reactive({
  sessions: [] as AiSessionView[],
  activeId: '',
  error: '',
  ready: false,
  polling: false,
  approvals: [] as ApprovalView[],
  approvalBusy: false,
  composer: '',
  sending: false,
  lastSync: 0
});

const TOOL_VERBS: Record<string, string> = {
  read: '读取文件',
  read_file: '读取文件',
  write: '写入文件',
  write_file: '写入文件',
  edit: '修改代码',
  edit_file: '修改代码',
  multiedit: '批量修改',
  bash: '执行命令',
  shell: '执行命令',
  grep: '搜索代码',
  glob: '查找文件',
  ls: '浏览目录',
  todo: '更新任务清单',
  webfetch: '抓取网页',
  websearch: '联网搜索',
  web_search: '联网搜索',
  task: '调度子代理',
  agent: '调度子代理'
};

function verbOf(name: string): string {
  const key = name.toLowerCase();
  return TOOL_VERBS[key] || `调用 ${name}`;
}

function parseArgs(raw: unknown): Record<string, unknown> {
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  if (typeof raw === 'object') return raw as Record<string, unknown>;
  return {};
}

function pickTodos(messages: ChatMessage[]): TodoItem[] {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    const calls = message.toolCalls || [];
    for (let callIndex = calls.length - 1; callIndex >= 0; callIndex -= 1) {
      const call = calls[callIndex];
      if (call.name !== 'todo' && call.name !== 'TodoWrite' && call.name !== 'todos') continue;
      const args = parseArgs(call.arguments);
      const items = Array.isArray(args.items) ? (args.items as Array<Record<string, unknown>>) : [];
      const todos: TodoItem[] = items
        .map<TodoItem>((row) => ({
          subject: String(row.subject || row.title || '').trim(),
          description: row.description ? String(row.description) : undefined,
          status:
            row.status === 'completed' ? 'completed' : row.status === 'in_progress' ? 'in_progress' : 'pending',
          priority: Number(row.priority) || 0
        }))
        .filter((row) => row.subject);
      if (todos.length) return todos;
    }
  }
  return [];
}

function lastAssistant(messages: ChatMessage[]): ChatMessage | null {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    if (messages[index].role === 'assistant') return messages[index];
  }
  return null;
}

function lastUser(messages: ChatMessage[]): string {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (message.role === 'user' && message.content) return message.content;
  }
  return '';
}

function pendingTool(messages: ChatMessage[]): { name: string; args: Record<string, unknown> } | null {
  const assistant = lastAssistant(messages);
  if (!assistant) return null;
  const calls = assistant.toolCalls || [];
  if (!calls.length) return null;
  const call = calls[calls.length - 1];
  return { name: call.name, args: parseArgs(call.arguments) };
}

function derive(view: AiSessionView, messages: ChatMessage[], run: { running: boolean; status?: string; error?: string }) {
  const assistant = lastAssistant(messages);
  const tool = messages.filter((message) => message.role === 'tool').slice(-1)[0];
  const todos = pickTodos(messages);
  if (todos.length) view.todos = todos;

  view.messages = messages.length;
  view.lastUser = lastUser(messages).slice(0, 160);
  const content = assistant?.content || '';
  const reasoning = assistant?.reasoning || '';
  const hasTool = Boolean(assistant?.toolCalls?.length);
  const toolPending = pendingTool(messages);

  if (content) {
    view.target = content;
    if (view.stream.length > content.length || !content.startsWith(view.stream)) {
      view.stream = content.slice(0, Math.min(view.stream.length, content.length));
    }
  }

  if (view.running) {
    if (content && (!hasTool || content.length > 0)) {
      view.status = 'writing';
      view.action = '正在写正文';
    } else if (reasoning) {
      view.status = 'thinking';
      view.action = '正在思考';
      if (view.thinking.length < reasoning.length) view.thinking = reasoning;
    } else if (toolPending) {
      view.status = 'working';
      view.toolName = toolPending.name;
      view.action = verbOf(toolPending.name);
    } else if (tool && tool.toolName) {
      view.status = 'working';
      view.toolName = tool.toolName;
      view.action = verbOf(tool.toolName);
    } else {
      view.status = 'thinking';
      view.action = '正在思考';
    }
  } else if (run.error) {
    view.status = 'error';
    view.action = '运行失败';
    view.error = run.error;
  } else if (content) {
    view.status = 'done';
    view.action = '已完成';
    view.target = content;
  } else {
    view.status = 'idle';
    view.action = '空闲';
  }
}

let refreshTimer: number | null = null;
let polling = false;

export async function refreshAi(force = false): Promise<void> {
  if (polling) return;
  polling = true;
  ai.polling = true;
  try {
    const sessions = await window.aicode.chat.listSessions({ limit: 12 });
    const sorted = (sessions.sessions || [])
      .slice()
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      .slice(0, 6);

    const views: AiSessionView[] = [];
    for (const session of sorted) {
      const existing = ai.sessions.find((item) => item.id === session.id);
      const view: AiSessionView =
        existing ||
        {
          id: session.id,
          title: session.title || '未命名会话',
          mode: session.mode || 'build',
          updatedAt: session.updatedAt || 0,
          status: 'idle',
          action: '空闲',
          toolName: '',
          target: '',
          stream: '',
          reasoning: '',
          thinking: '',
          todos: [],
          messages: 0,
          lastUser: '',
          error: '',
          unread: false,
          running: false,
          runSince: 0,
          fetchedAt: 0
        };
      view.title = session.title || view.title;
      view.mode = session.mode || view.mode;
      view.updatedAt = session.updatedAt || view.updatedAt;

      const stale = !view.fetchedAt || Date.now() - view.fetchedAt > 2600;
      let run: { running: boolean; status: string; error?: string } = {
        running: false,
        status: 'idle'
      };
      if (force || stale || sorted.length <= 4) {
        try {
          const state = await window.aicode.chat.getRunState(session.id);
          run = {
            running: Boolean(state.run?.running),
            status: state.run?.status || 'idle',
            error: state.run?.error
          };
        } catch {
          run = { running: false, status: 'idle' };
        }
      } else if (existing) {
        run = { running: existing.running, status: existing.status };
      }
      view.running = run.running;
      if (run.running && !view.runSince) view.runSince = Date.now();
      if (!run.running) view.runSince = 0;

      const shouldLoad = force || run.running || !view.fetchedAt || Date.now() - view.fetchedAt > 8000;
      if (shouldLoad) {
        try {
          const messages = await window.aicode.chat.listMessages(session.id, { limit: 14 });
          const rows = (messages.messages || []).slice().sort((a, b) => a.timestamp - b.timestamp);
          const previous = view.status;
          derive(view, rows, run);
          view.fetchedAt = Date.now();
          if (previous === 'writing' && view.status === 'done' && ai.activeId && ai.activeId !== view.id) {
            view.unread = true;
          }
          if (!view.stream && view.target) view.stream = '';
        } catch (error) {
          view.error = error instanceof Error ? error.message : '读取会话失败';
        }
      } else if (!run.running && view.status === 'writing') {
        view.status = 'done';
        view.action = '已完成';
      }
      views.push(view);
    }
    ai.sessions = views;
    ai.ready = true;
    ai.error = '';
    ai.lastSync = Date.now();

    if (!ai.activeId || !views.some((item) => item.id === ai.activeId)) {
      const running = views.find((item) => item.running);
      ai.activeId = (running || views[0])?.id || '';
    }
  } catch (error) {
    ai.error = error instanceof Error ? error.message : 'AI 会话读取失败';
  } finally {
    ai.polling = false;
    polling = false;
  }
  void loadApprovals();
}

export async function loadApprovals(): Promise<void> {
  if (!ai.activeId) {
    ai.approvals = [];
    return;
  }
  try {
    const result = await window.aicode.chat.listApprovals(ai.activeId);
    const out: ApprovalView[] = [];
    if (result.tool) {
      out.push({
        kind: 'tool',
        id: result.tool.id,
        title: result.tool.title || result.tool.toolName || '工具调用',
        summary: result.tool.summary || '',
        details: result.tool.argsPreview || result.tool.details || ''
      });
    }
    if (result.question) {
      out.push({
        kind: 'question',
        id: result.question.id,
        title: 'AI 想确认一个问题',
        summary: (result.question.questions || []).map((item) => item.question).join(' / '),
        details: (result.question.questions || [])
          .flatMap((item) => (item.options || []).map((option) => `${option.label}：${option.description}`))
          .join('\n')
      });
    }
    if (result.plan) {
      out.push({
        kind: 'plan',
        id: result.plan.id,
        title: '计划待审批',
        summary: result.plan.reason || '',
        details: ''
      });
    }
    ai.approvals = out;
  } catch {
    ai.approvals = [];
  }
}

export async function resolveApproval(view: ApprovalView, allow: boolean): Promise<void> {
  if (!ai.activeId || ai.approvalBusy) return;
  ai.approvalBusy = true;
  try {
    if (view.kind === 'tool') {
      await window.aicode.chat.resolveToolApproval(ai.activeId, view.id, allow ? 'once' : 'reject');
    } else if (view.kind === 'question') {
      await window.aicode.chat.resolveQuestion(ai.activeId, view.id, []);
    } else {
      await window.aicode.chat.resolvePlanApproval(ai.activeId, view.id, allow ? 'approve' : 'refine');
    }
    ai.approvals = ai.approvals.filter((item) => item.id !== view.id);
  } finally {
    ai.approvalBusy = false;
  }
  void refreshAi(true);
}

export async function sendToAi(text: string): Promise<boolean> {
  const session = ai.sessions.find((item) => item.id === ai.activeId);
  if (!session) return false;
  const trimmed = text.trim();
  if (!trimmed) return false;
  ai.sending = true;
  try {
    await window.aicode.chat.sendMessage(session.id, trimmed);
    ai.composer = '';
    session.lastUser = trimmed;
    session.status = 'thinking';
    session.action = '已收到追加要求';
    window.setTimeout(() => void refreshAi(true), 600);
    return true;
  } catch (error) {
    ai.error = error instanceof Error ? error.message : '发送失败';
    return false;
  } finally {
    ai.sending = false;
  }
}

export function focusSession(id: string): void {
  ai.activeId = id;
  const session = ai.sessions.find((item) => item.id === id);
  if (session) session.unread = false;
  void loadApprovals();
}

export function startPolling(): () => void {
  const tick = () => {
    void refreshAi();
    refreshTimer = window.setTimeout(tick, Math.max(1200, settingsPoll()));
  };
  refreshTimer = window.setTimeout(tick, 120);
  return () => {
    if (refreshTimer) window.clearTimeout(refreshTimer);
    refreshTimer = null;
  };
}

let pollMs = 1800;
export function setPollInterval(value: number): void {
  pollMs = value;
}
function settingsPoll(): number {
  return pollMs;
}

/* ── 流式打字机 ── */

const speedOf = (): number => {
  const mode = document.documentElement.dataset.stream || 'normal';
  if (mode === 'instant') return 9999;
  if (mode === 'fast') return 90;
  if (mode === 'slow') return 16;
  return 40;
};

let rafId = 0;
export function startStreaming(): () => void {
  const step = () => {
    const speed = speedOf();
    for (const session of ai.sessions) {
      if (!session.target) continue;
      if (session.stream.length >= session.target.length) continue;
      const remain = session.target.length - session.stream.length;
      const take = speed >= 9999 ? remain : Math.max(1, Math.min(speed, Math.ceil(remain / 8)));
      session.stream = session.target.slice(0, session.stream.length + take);
    }
    rafId = window.requestAnimationFrame(step);
  };
  rafId = window.requestAnimationFrame(step);
  return () => window.cancelAnimationFrame(rafId);
}

export function bindAiEvents(): () => void {
  const off = window.aicode.events.on((event) => {
    const name = event.name;
    if (
      name === 'chat.messages.changed' ||
      name === 'chat.run.finished' ||
      name === 'chat.approval.changed' ||
      name === 'chat.session.created'
    ) {
      void refreshAi(true);
    }
  });
  return off;
}

export function markdown(text: string): string {
  if (!text) return '';
  const ui = window.AicodeUI;
  if (ui && typeof ui.renderMarkdown === 'function') {
    try {
      return ui.renderMarkdown(text);
    } catch {
      /* 退回纯文本 */
    }
  }
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}
