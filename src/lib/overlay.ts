/**
 * 悬浮窗（系统浮层）状态机。
 * 主页面把当前播放队列同步过来，浮层只负责“上一个 / 下一个 / 刷新”，
 * 这样即使主页面在后台，浮层也能继续换片。
 */
import { getCookie, patchState } from './store';
import type { FeedItem, Platform, PlayInfo } from './types';
import { play as playOf } from '../platforms';

export interface QueueState {
  platform: Platform;
  channel: string;
  items: FeedItem[];
  index: number;
}

let queue: QueueState | null = null;
const playCache = new Map<string, { at: number; info: PlayInfo }>();

export function syncQueue(input: QueueState): void {
  queue = {
    platform: input.platform,
    channel: input.channel,
    items: Array.isArray(input.items) ? input.items.slice(0, 60) : [],
    index: Math.max(0, Math.min(input.index || 0, (input.items || []).length - 1))
  };
}

export function peekQueue(): QueueState | null {
  return queue;
}

async function playOfItem(item: FeedItem): Promise<PlayInfo> {
  const key = `${item.platform}:${item.id}`;
  const hit = playCache.get(key);
  if (hit && Date.now() - hit.at < 20 * 60 * 1000) return hit.info;
  const cookie = await getCookie(item.platform);
  const info = await playOf(item, cookie, 'auto');
  playCache.set(key, { at: Date.now(), info });
  return info;
}

export interface OverlaySnapshot {
  item: FeedItem | null;
  play: PlayInfo | null;
  index: number;
  total: number;
  error?: string;
}

export async function snapshot(): Promise<OverlaySnapshot> {
  if (!queue || !queue.items.length) {
    return { item: null, play: null, index: 0, total: 0, error: '主页面还没有播放队列' };
  }
  const item = queue.items[queue.index];
  try {
    const play = await playOfItem(item);
    return { item, play, index: queue.index, total: queue.items.length };
  } catch (error) {
    return {
      item,
      play: null,
      index: queue.index,
      total: queue.items.length,
      error: error instanceof Error ? error.message : '取播放地址失败'
    };
  }
}

export async function step(delta: number): Promise<OverlaySnapshot> {
  if (!queue || !queue.items.length) return snapshot();
  const next = queue.index + delta;
  queue.index = (next + queue.items.length) % queue.items.length;
  const item = queue.items[queue.index];
  await patchState({
    resume: {
      platform: item.platform,
      channel: queue.channel,
      item,
      index: queue.index,
      position: 0,
      at: Date.now()
    }
  });
  return snapshot();
}

export async function jumpToIndex(index: number): Promise<OverlaySnapshot> {
  if (!queue || !queue.items.length) return snapshot();
  queue.index = Math.max(0, Math.min(index, queue.items.length - 1));
  return snapshot();
}

export function dropPlayCache(): void {
  playCache.clear();
}
