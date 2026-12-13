/** 悬浮窗相关 handler。 */
import type { PluginHandler } from '@jieapi/plugin-sdk';
import { emit, hostCall } from '@jieapi/plugin-sdk';
import { FlowError } from '../lib/http';
import { dropPlayCache, jumpToIndex, peekQueue, snapshot, step, syncQueue } from '../lib/overlay';
import type { FeedItem, Platform } from '../lib/types';
import { num, str } from '../lib/util';

export type HandlerTable = Record<string, PluginHandler>;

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
    return { ok: true, total: items.length };
  },

  'overlay.state': () => snapshot(),

  'overlay.open': async (args) => {
    try {
      const info = await hostCall('host.overlay.create', {
        surface: 'mini',
        width: num(args.width, 216),
        height: num(args.height, 168),
        visibilityPolicy: 'always'
      });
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
    if (!overlayId) throw new FlowError('PARAM', '缺少 overlayId');
    await hostCall('host.overlay.close', { overlayId });
    return { ok: true };
  },

  /**
   * 浮层 → 进程。
   *
   * 浮层页没有 plugin.invoke，所有请求都通过 overlay.postMessage 发到这里。
   * 处理完必须用 host.overlay.postMessage 把状态推回浮层，
   * 否则浮层拿不到任何数据，会一直停在「取流中」。
   */
  'overlay.message': async (args) => {
    const payload = (args.payload || {}) as Record<string, unknown>;
    const overlayId = str(args.overlayId);
    const type = str(payload.type, 'state.request');
    const action = str(payload.action, 'refresh');

    let result = await snapshot();

    if (type === 'state.request') {
      // 只回状态，不改队列。
    } else if (type === 'action') {
      if (action === 'next') result = await step(1);
      else if (action === 'prev') result = await step(-1);
      else if (action === 'refresh') {
        dropPlayCache();
        result = await snapshot();
      } else if (action === 'jump') {
        result = await jumpToIndex(num(payload.index));
      } else if (action === 'close') {
        if (overlayId) await hostCall('host.overlay.close', { overlayId }).catch(() => undefined);
        return { ok: true, closed: true };
      }
    }

    const state = {
      item: result.item,
      play: result.play,
      index: result.index,
      total: result.total,
      error: result.error || null
    };

    // 推回浮层（浮层桥只支持 overlay.postMessage，靠它拿数据）。
    await hostCall('host.overlay.postMessage', {
      surface: 'mini',
      payload: { type: 'state', state }
    } as never).catch(() => undefined);

    if (result.item) emit('overlay:item', state as never);
    return { ok: true, ...result };
  },

  /** 浮层按钮直接取结果（不依赖事件总线）。 */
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
