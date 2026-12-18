/** 悬浮窗相关 handler。浮层页面只能走 overlay.* 最小桥，数据由插件进程主动推送。 */
import type { PluginHandler } from '@jieapi/plugin-sdk';
import { hostCall } from '@jieapi/plugin-sdk';
import { FlowError } from '../lib/http';
import { dropPlayCache, jumpToIndex, peekQueue, snapshot, step, syncQueue, type OverlaySnapshot } from '../lib/overlay';
import type { FeedItem, Platform } from '../lib/types';
import { num, str } from '../lib/util';

export type HandlerTable = Record<string, PluginHandler>;

let overlayVisible = false;

function statePayload(snap: OverlaySnapshot): Record<string, unknown> {
  return {
    type: 'state',
    item: snap.item,
    play: snap.play,
    index: snap.index,
    total: snap.total,
    error: snap.error || ''
  };
}

async function pushStateToOverlay(snap?: OverlaySnapshot): Promise<void> {
  if (!overlayVisible) return;
  const result = snap || (await snapshot());
  await hostCall('host.overlay.postMessage', {
    surface: 'mini',
    payload: statePayload(result)
  }).catch(() => undefined);
}

export const overlayHandlers: HandlerTable = {
  /** 主页面同步播放队列，供浮层换片。 */
  'feed.queue.sync': (args) => {
    const items = Array.isArray(args.items) ? (args.items as FeedItem[]) : [];
    syncQueue({
      platform: str(args.platform, 'bilibili') as Platform,
      channel: str(args.channel, 'popular'),
      items,
      index: num(args.index)
    });
    void pushStateToOverlay();
    return { ok: true, total: items.length };
  },

  'overlay.state': () => snapshot(),

  'overlay.status': () => {
    const queue = peekQueue();
    return {
      open: overlayVisible,
      index: queue ? queue.index : 0,
      total: queue ? queue.items.length : 0
    };
  },

  'overlay.open': async (args) => {
    try {
      const info = await hostCall('host.overlay.create', {
        surface: 'mini',
        width: num(args.width, 216),
        height: num(args.height, 168),
        visibilityPolicy: 'always'
      });
      overlayVisible = true;
      void pushStateToOverlay();
      return { ok: true, overlay: info };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new FlowError(
        'OVERLAY_FAILED',
        '悬浮窗没有打开',
        /PERMISSION|AUTHOR/i.test(message)
          ? '需要授予「显示在其他应用上层」权限，并允许插件使用浮层。'
          : message
      );
    }
  },

  'overlay.close': async (args) => {
    const overlayId = str(args.overlayId);
    try {
      if (overlayId) await hostCall('host.overlay.close', { overlayId });
      else await hostCall('host.overlay.close', { surface: 'mini' });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (!/not found|OVERLAY_NOT_FOUND/i.test(message)) {
        throw new FlowError('OVERLAY_CLOSE_FAILED', '关闭悬浮窗失败', message);
      }
    }
    overlayVisible = false;
    return { ok: true };
  },

  /** 浮层按钮 → 进程：state / ready / next / prev / refresh / closed */
  'overlay.message': async (args) => {
    const payload = (args.payload || {}) as Record<string, unknown>;
    const action = str(payload.action, 'state');
    let result: OverlaySnapshot | null = null;

    if (action === 'closed') {
      overlayVisible = false;
      return { ok: true, closed: true };
    }
    overlayVisible = true;
    if (action === 'next') result = await step(1);
    else if (action === 'prev') result = await step(-1);
    else if (action === 'refresh') {
      dropPlayCache();
      result = await snapshot();
    } else if (action === 'jump') {
      result = await jumpToIndex(num(payload.index));
    } else {
      result = await snapshot();
    }
    await pushStateToOverlay(result || undefined);
    return { ok: true, ...(result || {}) };
  },

  /** 测试/兼容：直接取结果，不依赖事件总线。 */
  'overlay.result': async (args) => {
    const action = str(args.action, 'refresh');
    let result = await snapshot();
    if (action === 'next') result = await step(1);
    else if (action === 'prev') result = await step(-1);
    else if (action === 'refresh') {
      dropPlayCache();
      result = await snapshot();
    }
    return result;
  },

  'overlay.queue': () => {
    const queue = peekQueue();
    return queue ? { total: queue.items.length, index: queue.index, platform: queue.platform } : { total: 0 };
  }
};
