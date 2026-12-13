/**
 * 网络层：所有请求都走宿主的 `host.http.request`（不跟随重定向、不注入宿主凭据）。
 * 这里统一补 UA / Referer / Cookie，并记录一份可诊断的请求日志。
 */
import { hostCall } from '@jieapi/plugin-sdk';
import { safeJson, str } from './util';

export type Platform = 'bilibili' | 'douyin' | 'kuaishou';

export const PLATFORM_LABEL: Record<Platform, string> = {
  bilibili: 'B 站',
  douyin: '抖音',
  kuaishou: '快手'
};

const UA_DESKTOP =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36';
const UA_ANDROID =
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36';
const UA_IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

export interface PlatformProfile {
  ua: string;
  referer: string;
  origin: string;
}

export const PROFILES: Record<Platform, PlatformProfile> = {
  bilibili: { ua: UA_ANDROID, referer: 'https://www.bilibili.com/', origin: 'https://www.bilibili.com' },
  douyin: { ua: UA_IPHONE, referer: 'https://www.douyin.com/', origin: 'https://www.douyin.com' },
  kuaishou: { ua: UA_ANDROID, referer: 'https://www.kuaishou.com/', origin: 'https://www.kuaishou.com' }
};

export class FlowError extends Error {
  code: string;
  hint?: string;
  status?: number;

  constructor(code: string, message: string, hint?: string, status?: number) {
    super(message);
    this.name = 'FlowError';
    this.code = code;
    this.hint = hint;
    this.status = status;
  }
}

export interface DiagEntry {
  at: number;
  platform: string;
  method: string;
  url: string;
  status: number;
  ms: number;
  bytes: number;
  error?: string;
}

const diagLog: DiagEntry[] = [];
const DIAG_LIMIT = 60;

export function pushDiag(entry: DiagEntry): void {
  diagLog.push(entry);
  if (diagLog.length > DIAG_LIMIT) diagLog.splice(0, diagLog.length - DIAG_LIMIT);
}

export function listDiag(): DiagEntry[] {
  return diagLog.slice().reverse();
}

export function clearDiag(): void {
  diagLog.length = 0;
}

export interface HttpOptions {
  platform?: Platform;
  cookie?: string;
  headers?: Record<string, string>;
  timeout?: number;
  referer?: string;
  ua?: string;
  retry?: number;
  contentType?: string;
}

export interface HttpResult {
  status: number;
  headers: Record<string, string>;
  body: string;
  url: string;
}

function headerValue(headers: Record<string, string>, name: string): string {
  const target = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === target) return str(value);
  }
  return '';
}

export function headerOf(headers: Record<string, string>, name: string): string {
  return headerValue(headers, name);
}

/** `set-cookie` 可能被合并成一行，也可能是数组；统一拆成单条。 */
export function setCookies(headers: Record<string, string>): string[] {
  const raw = headerValue(headers, 'set-cookie');
  if (!raw) return [];
  return raw
    .split(/,(?=[^;,\s]+=)/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function request(
  url: string,
  options: HttpOptions & { method?: string; body?: string } = {}
): Promise<HttpResult> {
  const platform = options.platform;
  const profile = platform ? PROFILES[platform] : undefined;
  const headers: Record<string, string> = {
    'User-Agent': options.ua || profile?.ua || UA_DESKTOP,
    Accept: 'application/json, text/plain, */*',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    ...(options.headers || {})
  };
  if (profile) {
    headers.Referer = options.referer || profile.referer;
    headers.Origin = profile.origin;
  }
  if (options.cookie) headers.Cookie = options.cookie;
  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = options.contentType || 'application/x-www-form-urlencoded; charset=UTF-8';
  }

  const retry = options.retry ?? 1;
  let lastError: unknown;
  for (let attempt = 0; attempt <= retry; attempt += 1) {
    const started = Date.now();
    try {
      const result = (await hostCall('host.http.request', {
        url,
        method: options.method || 'GET',
        headers,
        body: options.body,
        timeout: Math.min(60, Math.max(5, options.timeout ?? 20))
      })) as { status: number; headers: Record<string, string>; body: string };

      const ms = Date.now() - started;
      pushDiag({
        at: Date.now(),
        platform: platform || '-',
        method: options.method || 'GET',
        url,
        status: result.status,
        ms,
        bytes: result.body ? result.body.length : 0
      });
      return {
        status: result.status,
        headers: result.headers || {},
        body: result.body || '',
        url
      };
    } catch (error) {
      lastError = error;
      pushDiag({
        at: Date.now(),
        platform: platform || '-',
        method: options.method || 'GET',
        url,
        status: 0,
        ms: Date.now() - started,
        bytes: 0,
        error: error instanceof Error ? error.message : String(error)
      });
      if (attempt < retry) await new Promise((resolve) => setTimeout(resolve, 320 + attempt * 400));
    }
  }

  const message = lastError instanceof Error ? lastError.message : String(lastError);
  throw new FlowError('NETWORK', `请求失败：${message}`, '检查网络或稍后重试；也可能是接口地址已变更。');
}

export async function requestJson<T>(
  url: string,
  options: HttpOptions = {}
): Promise<{ data: T; status: number; headers: Record<string, string> }> {
  const result = await request(url, options);
  if (result.status < 200 || result.status >= 300) {
    throw new FlowError(
      'HTTP_STATUS',
      `接口返回 HTTP ${result.status}`,
      result.status === 412 ? '被风控拦截，请先在流光里登录对应平台。' : '接口暂时不可用。',
      result.status
    );
  }
  const data = safeJson<T>(result.body);
  if (data === null) {
    throw new FlowError('BAD_JSON', '接口返回的不是 JSON', '通常是接口需要登录或已改版。', result.status);
  }
  return { data, status: result.status, headers: result.headers };
}

/**
 * 手动跟随重定向。宿主的 http.request 不跟随 302，而抖音/快手的分享短链需要逐跳读 Location。
 */
export async function follow(
  url: string,
  options: HttpOptions = {},
  maxHops = 5
): Promise<{ url: string; body: string; headers: Record<string, string> }> {
  let current = url;
  let last: HttpResult | null = null;
  for (let hop = 0; hop < maxHops; hop += 1) {
    const result = await request(current, { ...options, retry: 0 });
    last = result;
    if (result.status >= 300 && result.status < 400) {
      const location = headerOf(result.headers, 'location');
      if (!location) break;
      current = new URL(location, current).toString();
      continue;
    }
    break;
  }
  if (!last) throw new FlowError('NETWORK', '无法解析链接');
  return { url: current, body: last.body, headers: last.headers };
}
