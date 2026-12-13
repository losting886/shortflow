/** 登录与会话相关 handler：B 站扫码、三平台 Cookie 粘贴、状态探测。 */
import { hostCall } from '@jieapi/plugin-sdk';
import type { PluginHandler } from '@jieapi/plugin-sdk';
import { FlowError } from '../lib/http';
import { clearCookie, getCookie, setCookie } from '../lib/store';
import type { AuthStatus, Platform } from '../lib/types';
import { str, truncate } from '../lib/util';
import { authStatus } from '../platforms';
import * as bili from '../platforms/bilibili';

export type HandlerTable = Record<string, PluginHandler>;

const PLATFORMS: Platform[] = ['bilibili', 'douyin', 'kuaishou'];
const cache = new Map<string, { at: number; status: AuthStatus }>();
const TTL = 45_000;

export async function statusOf(platform: Platform, force = false): Promise<AuthStatus> {
  const hit = cache.get(platform);
  if (!force && hit && Date.now() - hit.at < TTL) return hit.status;
  const cookie = await getCookie(platform);
  const status = await authStatus(platform, cookie);
  cache.set(platform, { at: Date.now(), status });
  return status;
}

function normalizeCookie(raw: string): string {
  let text = raw.trim();
  if (!text) return '';
  // 允许直接粘贴整段请求头，例如 "Cookie: a=1; b=2"
  text = text.replace(/^cookie\s*:\s*/i, '');
  // 允许粘贴 JSON 形式的 cookie
  if (text.startsWith('{')) {
    try {
      const parsed = JSON.parse(text) as Record<string, string>;
      return Object.entries(parsed)
        .map(([key, value]) => `${key}=${value}`)
        .join('; ');
    } catch {
      return text;
    }
  }
  return text.replace(/\s*\n\s*/g, '; ').replace(/;+/g, ';');
}

export const authHandlers: HandlerTable = {
  'auth.status': async (args) => {
    const platform = str(args.platform) as Platform;
    if (platform && PLATFORMS.includes(platform)) {
      return { status: await statusOf(platform, args.force === true) };
    }
    const statuses: Record<string, AuthStatus> = {};
    for (const item of PLATFORMS) statuses[item] = await statusOf(item);
    return { statuses };
  },

  'auth.probe': async (args) => {
    const platform = str(args.platform, 'bilibili') as Platform;
    const cookie = str(args.cookie) || (await getCookie(platform));
    if (!cookie) throw new FlowError('NO_COOKIE', '还没有填 Cookie');
    if (platform === 'bilibili') {
      const result = await bili.probe(cookie);
      return { ok: result.ok, message: result.message };
    }
    return { ok: true, message: '已记录 Cookie（该平台没有免费的资料接口，实际以播放是否成功为准）' };
  },

  'auth.cookie.set': async (args) => {
    const platform = str(args.platform) as Platform;
    if (!PLATFORMS.includes(platform)) throw new FlowError('PARAM', '未知平台');
    const cookie = normalizeCookie(str(args.cookie));
    if (!cookie) throw new FlowError('PARAM', 'Cookie 为空');
    if (cookie.length > 60000) throw new FlowError('PARAM', 'Cookie 过长');
    if (platform === 'bilibili') {
      const probe = await bili.probe(cookie);
      if (!probe.ok) {
        throw new FlowError('COOKIE_INVALID', probe.message, '请确认复制的是浏览器里已登录状态下的完整 Cookie。');
      }
    }
    await setCookie(platform, cookie);
    cache.delete(platform);
    const status = await statusOf(platform, true);
    return { status, message: platform === 'bilibili' ? `已登录：${status.name || 'B 站用户'}` : 'Cookie 已保存' };
  },

  'auth.cookie.clipboard': async (args) => {
    const platform = str(args.platform) as Platform;
    const clip = (await hostCall('host.clipboard.read', {})) as { text: string };
    const text = normalizeCookie(str(clip?.text));
    if (!text || !text.includes('=')) {
      throw new FlowError('CLIP_EMPTY', '剪贴板里没有可用的 Cookie', '先在浏览器里复制 Cookie 再回来。');
    }
    return authHandlers['auth.cookie.set']({ platform, cookie: text });
  },

  'auth.logout': async (args) => {
    const platform = str(args.platform) as Platform;
    await clearCookie(platform);
    cache.delete(platform);
    return { ok: true, status: await statusOf(platform, true) };
  },

  'auth.qr.start': async () => {
    const session = await bili.qrStart();
    return { ...session, expiresIn: 180 };
  },

  'auth.qr.poll': async (args) => {
    const key = str(args.key);
    if (!key) throw new FlowError('PARAM', '缺少二维码 key');
    const result = await bili.qrPoll(key);
    if (result.state === 'confirmed' && result.cookie) {
      await setCookie('bilibili', result.cookie);
      cache.delete('bilibili');
      const status = await statusOf('bilibili', true);
      return { ...result, status, message: `登录成功，欢迎 ${truncate(status.name || '回来', 20)}` };
    }
    return result;
  },

  'auth.openLoginPage': async (args) => {
    const platform = str(args.platform, 'bilibili') as Platform;
    const urls: Record<string, string> = {
      bilibili: 'https://passport.bilibili.com/login',
      douyin: 'https://www.douyin.com/',
      kuaishou: 'https://www.kuaishou.com/'
    };
    await hostCall('host.ui.openUrl', { url: urls[platform] || urls.bilibili });
    return { ok: true, url: urls[platform] || urls.bilibili };
  }
};
