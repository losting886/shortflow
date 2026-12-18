/** 页面侧运行时封装：RPC、格式化、错误归一。 */
import type { FeedItem, Platform } from '../../lib/types';

export const bridge = window.aicode;

export interface HostError extends Error {
  code?: string;
  hint?: string;
}

export function normalizeError(error: unknown): HostError {
  if (error instanceof Error) return error as HostError;
  if (error && typeof error === 'object') {
    const record = error as { message?: string; code?: string; hint?: string };
    const wrapped = new Error(record.message || '操作失败') as HostError;
    wrapped.code = record.code;
    wrapped.hint = record.hint;
    return wrapped;
  }
  return new Error(String(error)) as HostError;
}

export async function rpc<T = unknown>(handler: string, args: Record<string, unknown> = {}): Promise<T> {
  try {
    return await bridge.invoke<T>(handler, args);
  } catch (error) {
    throw normalizeError(error);
  }
}

export function toast(text: string): void {
  void bridge.toast(text).catch(() => undefined);
}

export function fmtCount(value: number): string {
  if (!value || value < 0) return '0';
  if (value >= 100000000) return `${(value / 100000000).toFixed(1).replace(/\.0$/, '')}亿`;
  if (value >= 10000) return `${(value / 10000).toFixed(1).replace(/\.0$/, '')}万`;
  return String(value);
}

export function fmtTime(seconds: number): string {
  const total = Math.max(0, Math.round(seconds || 0));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

export function timeAgo(ts: number): string {
  if (!ts) return '';
  const diff = Date.now() - ts;
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`;
  if (diff < 2592000000) return `${Math.floor(diff / 86400000)} 天前`;
  const date = new Date(ts);
  return `${date.getMonth() + 1}-${String(date.getDate()).padStart(2, '0')}`;
}

export function fmtFullDate(ts: number): string {
  if (!ts) return '';
  const date = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function fmtDateShort(ts: number): string {
  if (!ts) return '';
  const date = new Date(ts);
  const now = new Date();
  if (date.getFullYear() === now.getFullYear()) {
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  }
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

export function platformName(platform: Platform): string {
  return platform === 'bilibili' ? 'B 站' : platform === 'douyin' ? '抖音' : '快手';
}

export function platformAccent(platform: Platform): string {
  return platform === 'bilibili' ? '#FB7299' : platform === 'douyin' ? '#25F4EE' : '#FF6A2B';
}

export function todayLabel(): string {
  const date = new Date();
  const week = ['日', '一', '二', '三', '四', '五', '六'][date.getDay()];
  return `${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')} 周${week}`;
}

export function itemKey(item: FeedItem | null): string {
  return item ? `${item.platform}:${item.id}` : '';
}
