/** 平台分发：只保留 B 站。链接识别也只认 B 站。 */
import type { AuthStatus, CommentPage, FeedItem, FeedPage, PlayInfo, Platform } from '../lib/types';
import { FlowError } from '../lib/http';
import * as bili from './bilibili';

export interface ChannelDef {
  id: string;
  name: string;
  hint: string;
  mode: 'feed' | 'link' | 'mixed';
}

export const CHANNELS: Record<Platform, ChannelDef[]> = {
  bilibili: [
    { id: 'popular', name: '推荐', hint: '全站综合热度 · 免登录', mode: 'feed' },
    { id: 'ranking', name: '热门', hint: '排行榜 · 每小时更新', mode: 'feed' },
    { id: 'weekly', name: '每周必看', hint: '需要登录', mode: 'feed' }
  ],
  douyin: [],
  kuaishou: []
};

export const PLATFORM_META: Record<Platform, { name: string; short: string; accent: string; login: string }> = {
  bilibili: { name: '哔哩哔哩', short: 'B 站', accent: '#FB7299', login: '扫码' },
  douyin: { name: '抖音', short: '抖音', accent: '#25F4EE', login: 'Cookie' },
  kuaishou: { name: '快手', short: '快手', accent: '#FF6A2B', login: 'Cookie' }
};

export function detectPlatform(url: string): Platform | null {
  if (/bilibili\.com|b23\.tv/i.test(url)) return 'bilibili';
  return null;
}

export async function listFeed(
  platform: Platform,
  channel: string,
  cursor: string | null,
  cookie: string
): Promise<FeedPage> {
  if (platform !== 'bilibili') {
    throw new FlowError('UNSUPPORTED', '当前只支持 B 站');
  }
  return bili.listFeed(channel, cursor, cookie);
}

export async function play(item: FeedItem, cookie: string, quality: string): Promise<PlayInfo> {
  if (item.platform !== 'bilibili') throw new FlowError('UNSUPPORTED', '当前只支持 B 站');
  return bili.play(item, cookie, quality);
}

export async function comments(
  item: FeedItem,
  cursor: string | null,
  sort: 'hot' | 'new',
  pageSize: number,
  cookie: string
): Promise<CommentPage> {
  if (item.platform !== 'bilibili') throw new FlowError('UNSUPPORTED', '当前只支持 B 站');
  return bili.comments(item, cursor, sort, pageSize, cookie);
}

export async function authStatus(platform: Platform, cookie: string): Promise<AuthStatus> {
  if (platform === 'bilibili') return bili.nav(cookie);
  return { platform, loggedIn: false, cookieKeys: 0 };
}

export async function resolveLink(url: string, cookie: string): Promise<FeedItem> {
  const platform = detectPlatform(url);
  if (platform !== 'bilibili') {
    throw new FlowError('LINK_UNKNOWN', '只认识 B 站链接', '支持 BV 号、av 号与 b23.tv 短链。');
  }
  const match = /(BV[0-9A-Za-z]{10})/.exec(url);
  const av = /\/av(\d+)/i.exec(url);
  if (!match && !av) {
    throw new FlowError('BILI_LINK', '这个 B 站链接里没有识别到视频号', '支持 BV 号或 av 号链接。');
  }
  if (match) return bili.detailByBvid(match[1], cookie);
  return bili.detailByAid(av![1], cookie);
}

export { bili };
