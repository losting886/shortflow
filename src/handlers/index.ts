import type { PluginHandler } from '@jieapi/plugin-sdk';
import { authHandlers } from './auth';
import { feedHandlers } from './feed';
import { overlayHandlers } from './overlay';
import { stateHandlers } from './state';
import { toolHandlers } from './tools';

export const handlers: Record<string, PluginHandler> = {
  ...feedHandlers,
  ...authHandlers,
  ...stateHandlers,
  ...overlayHandlers,
  ...toolHandlers
};
