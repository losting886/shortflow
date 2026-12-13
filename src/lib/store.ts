/**
 * 落盘层：设置 / 观看记录 / 断点 / 笔记写 `data://state.json`；
 * Cookie 走 `host.secrets`（Android Keystore 加密），不写明文文件。
 */
import { hostCall } from '@jieapi/plugin-sdk';
import type {
  HistoryEntry,
  NoteEntry,
  PersistedState,
  Platform,
  PlatformStats,
  ResumeState,
  Settings
} from './types';
import { DEFAULT_SETTINGS } from './defaults';
import { clamp, num, safeJson, str } from './util';

function emptyStats(): PlatformStats {
  return { watched: 0, seconds: 0, likes: 0, favs: 0, comments: 0, opened: 0 };
}

function defaultState(): PersistedState {
  return {
    version: 1,
    settings: { ...DEFAULT_SETTINGS },
    resume: null,
    history: [],
    stats: { bilibili: emptyStats(), douyin: emptyStats(), kuaishou: emptyStats() },
    notes: []
  };
}

const STATE_PATH = 'data://state.json';
let state: PersistedState = defaultState();
let loaded = false;
let saveTimer: ReturnType<typeof setTimeout> | null = null;

function mergeSettings(input: unknown): Settings {
  const source = (input || {}) as Record<string, unknown>;
  const out: Settings = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]) {
    const value = source[key];
    if (value === undefined || value === null) continue;
    const fallback = DEFAULT_SETTINGS[key];
    if (typeof fallback === 'number') {
      const parsed = num(value, fallback);
      (out as unknown as Record<string, unknown>)[key] = parsed;
    } else if (typeof fallback === 'boolean') {
      (out as unknown as Record<string, unknown>)[key] = value === true || value === 'true';
    } else if (typeof fallback === 'string') {
      (out as unknown as Record<string, unknown>)[key] = str(value, fallback);
    } else {
      (out as unknown as Record<string, unknown>)[key] = value;
    }
  }
  out.aiPanelHeight = clamp(out.aiPanelHeight, 0.18, 0.72);
  out.aiPanelOpacity = clamp(out.aiPanelOpacity, 0.3, 1);
  out.aiPollMs = clamp(out.aiPollMs, 1200, 8000);
  out.chromeDelay = clamp(out.chromeDelay, 2, 15);
  out.seekStep = clamp(out.seekStep, 3, 30);
  out.captionLines = clamp(out.captionLines, 1, 6);
  out.captionSize = clamp(out.captionSize, 12, 20);
  out.historyLimit = clamp(out.historyLimit, 50, 500);
  out.commentPageSize = clamp(out.commentPageSize, 10, 40);
  out.fontScale = clamp(out.fontScale, 0.85, 1.25);
  out.radiusScale = clamp(out.radiusScale, 0.6, 1.4);
  out.playbackRate = clamp(out.playbackRate, 0.5, 2);
  if (!out.channelByPlatform || typeof out.channelByPlatform !== 'object') {
    out.channelByPlatform = { ...DEFAULT_SETTINGS.channelByPlatform };
  }
  if (out.theme !== 'dark' && out.theme !== 'light' && out.theme !== 'auto') out.theme = 'auto';
  if (out.aiPosition !== 'bottom') out.aiPosition = 'top';
  return out;
}

export async function loadState(force = false): Promise<PersistedState> {
  if (loaded && !force) return state;
  try {
    const result = (await hostCall('host.fs.read', { path: STATE_PATH })) as { content: string };
    const parsed = safeJson<PersistedState>(result.content);
    if (parsed && typeof parsed === 'object') {
      state = {
        ...defaultState(),
        ...parsed,
        settings: mergeSettings(parsed.settings),
        // 浅合并会让缺失的平台键变成 undefined（旧存档/写入中断），
        // 页面直接读 stats.bilibili.watched 就会抛 TypeError，这里逐个兜底。
        stats: {
          bilibili: { ...emptyStats(), ...(parsed.stats?.bilibili || {}) },
          douyin: { ...emptyStats(), ...(parsed.stats?.douyin || {}) },
          kuaishou: { ...emptyStats(), ...(parsed.stats?.kuaishou || {}) }
        },
        history: Array.isArray(parsed.history) ? parsed.history : [],
        notes: Array.isArray(parsed.notes) ? parsed.notes : []
      };
    }
  } catch {
    state = defaultState();
  }
  loaded = true;
  return state;
}

export function peekState(): PersistedState {
  return state;
}

function scheduleSave(): void {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    void flushState();
  }, 350);
}

export async function flushState(): Promise<void> {
  try {
    await hostCall('host.fs.write', {
      path: STATE_PATH,
      content: JSON.stringify(state)
    });
  } catch {
    /* 落盘失败不阻塞交互，下一次变更会再试 */
  }
}

export interface StatePatch {
  settings?: Partial<Settings>;
  resume?: ResumeState | null;
  history?: HistoryEntry[];
  stats?: Record<Platform, PlatformStats>;
  notes?: NoteEntry[];
}

export async function patchState(patch: StatePatch): Promise<PersistedState> {
  await loadState();
  if (patch.settings) state.settings = mergeSettings({ ...state.settings, ...patch.settings });
  if (patch.resume !== undefined) state.resume = patch.resume;
  if (patch.history) state.history = patch.history.slice(0, state.settings.historyLimit);
  if (patch.stats) state.stats = patch.stats;
  if (patch.notes) state.notes = patch.notes.slice(0, 300);
  scheduleSave();
  return state;
}

export async function pushHistory(entry: HistoryEntry): Promise<void> {
  await loadState();
  const list = state.history.filter((item) => !(item.id === entry.id && item.platform === entry.platform));
  list.unshift(entry);
  state.history = list.slice(0, state.settings.historyLimit);
  scheduleSave();
}

export async function bumpStat(
  platform: Platform,
  key: keyof PlatformStats,
  delta = 1
): Promise<void> {
  await loadState();
  const stats = state.stats[platform] || emptyStats();
  stats[key] = Math.max(0, (stats[key] || 0) + delta);
  state.stats[platform] = stats;
  scheduleSave();
}

export async function addNote(note: NoteEntry): Promise<void> {
  await loadState();
  state.notes.unshift(note);
  state.notes = state.notes.slice(0, 300);
  scheduleSave();
}

/* ── Cookie：host.secrets 加密存储 ── */

const cookieCache = new Map<string, string>();

export async function getCookie(platform: Platform): Promise<string> {
  const cached = cookieCache.get(platform);
  if (cached !== undefined) return cached;
  try {
    const result = (await hostCall('host.secrets.get', { key: `cookie.${platform}` })) as {
      value: string;
    };
    const value = str(result?.value);
    cookieCache.set(platform, value);
    return value;
  } catch {
    cookieCache.set(platform, '');
    return '';
  }
}

export async function setCookie(platform: Platform, cookie: string): Promise<void> {
  const value = cookie.trim();
  cookieCache.set(platform, value);
  if (!value) {
    await hostCall('host.secrets.delete', { key: `cookie.${platform}` }).catch(() => undefined);
    return;
  }
  await hostCall('host.secrets.set', { key: `cookie.${platform}`, value });
}

export async function clearCookie(platform: Platform): Promise<void> {
  cookieCache.delete(platform);
  await hostCall('host.secrets.delete', { key: `cookie.${platform}` }).catch(() => undefined);
}

/* ── 设备标识：B 站接口需要稳定的 buvid3，缺了会 412 ── */

interface DeviceState {
  buvid: string;
}

let deviceCache: DeviceState | null = null;

export async function getDeviceId(): Promise<string> {
  if (deviceCache?.buvid) return deviceCache.buvid;
  try {
    const result = (await hostCall('host.fs.read', { path: 'data://device.json' })) as { content: string };
    const parsed = safeJson<DeviceState>(result.content);
    if (parsed?.buvid) {
      deviceCache = parsed;
      return parsed.buvid;
    }
  } catch {
    /* 首次运行没有文件 */
  }
  let buvid = '';
  const hex = '0123456789ABCDEF';
  for (let index = 0; index < 32; index += 1) buvid += hex[Math.floor(Math.random() * 16)];
  buvid += 'infoc';
  deviceCache = { buvid };
  await hostCall('host.fs.write', {
    path: 'data://device.json',
    content: JSON.stringify(deviceCache)
  }).catch(() => undefined);
  return buvid;
}
