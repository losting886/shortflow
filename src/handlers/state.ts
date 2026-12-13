/** 设置 / 断点 / 历史 / 统计 / 诊断。 */
import type { PluginHandler } from '@jieapi/plugin-sdk';
import { clearDiag, listDiag } from '../lib/http';
import { DEFAULT_SETTINGS } from '../lib/defaults';
import { flushState, loadState, patchState } from '../lib/store';
import type { Platform, Settings } from '../lib/types';
import { num, str } from '../lib/util';
import { statusOf } from './auth';

export type HandlerTable = Record<string, PluginHandler>;

export const stateHandlers: HandlerTable = {
  'state.load': async () => {
    const state = await loadState(true);
    const statuses = {
      bilibili: await statusOf('bilibili').catch(() => null),
      douyin: await statusOf('douyin').catch(() => null),
      kuaishou: await statusOf('kuaishou').catch(() => null)
    };
    return { state, statuses, defaults: DEFAULT_SETTINGS };
  },

  'state.patch': async (args) => {
    const settings = (args.settings || undefined) as Partial<Settings> | undefined;
    const state = await patchState({ settings });
    return { ok: true, state };
  },

  'state.resume': async (args) => {
    const resume = args.resume as never;
    await patchState({ resume });
    return { ok: true };
  },

  'state.history.clear': async () => {
    await patchState({ history: [], resume: null });
    await flushState();
    return { ok: true };
  },

  'state.stats.reset': async () => {
    const empty = {
      watched: 0,
      seconds: 0,
      likes: 0,
      favs: 0,
      comments: 0,
      opened: 0
    };
    await patchState({
      stats: { bilibili: { ...empty }, douyin: { ...empty }, kuaishou: { ...empty } }
    });
    await flushState();
    return { ok: true };
  },

  'state.tick': async (args) => {
    const state = await loadState();
    const platform = str(args.platform, 'bilibili') as Platform;
    const seconds = Math.max(0, num(args.seconds));
    if (platform in state.stats) {
      state.stats[platform].seconds += seconds;
    }
    return { ok: true };
  },

  'diag.list': () => ({ entries: listDiag() }),

  'diag.clear': () => {
    clearDiag();
    return { ok: true };
  },

  'app.info': () => ({ now: Date.now() })
};
