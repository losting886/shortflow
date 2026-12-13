/** 平台分发：统一频道表、链接识别与各平台能力差异。 */
import type { AuthStatus, CommentPage, FeedItem, FeedPage, PlayInfo, Platform } from '../lib/types';
import { FlowError } from '../lib/http';
import * as bili from './bilibili';
import * as douyin from './douyin';
import * as kuaishou from './kuaishou';

export interface ChannelDef {
  id: string;
  name: string;
  hint: string;
  /** feed：可直接拉流；link：只能粘贴链接；mixed：两者都有 */
  mode: 'feed' | 'link' | 'mixed';
}

export const CHANNELS: Record<Platform, ChannelDef[]> = {
  bilibili: [
    { id: 'popular', name: '热门', hint: '全站综合热度 · 免登录', mode: 'feed' },
    { id: 'ranking', name: '排行榜', hint: '每小时更新 · 免登录', mode: 'feed' },
    { id: 'weekly', name: '每周必看', hint: '需要登录', mode: 'feed' }
  ],
  douyin: [
    { id: 'hot', name: '热榜', hint: '尽力而为 · 可能被签名拦截', mode: 'mixed' },
    { id: 'link', name: '粘贴链接', hint: '复制分享链接即可播放', mode: 'link' }
  ],
  kuaishou: [
    { id: 'hot', name: '热榜', hint: '需要签名 · 多数情况不可用', mode: 'mixed' },
    { id: 'link', name: '粘贴链接', hint: '复制作品链接即可播放', mode: 'link' }
  ]
};

export const PLATFORM_META: Record<Platform, { name: string; short: string; accent: string; login: string }> = {
  bilibili: { name: '哔哩哔哩', short: 'B 站', accent: '#FB7299', login: '扫码' },
  douyin: { name: '抖音', short: '抖音', accent: '#25F4EE', login: 'Cookie' },
  kuaishou: { name: '快手', short: '快手', accent: '#FF6A2B', login: 'Cookie' }
};

export function detectPlatform(url: string): Platform | null {
  if (/bilibili\.com|b23\.tv/i.test(url)) return 'bilibili';
  if (/douyin\.com|iesdouyin\.com/i.test(url)) return 'douyin';
  if (/kuaishou\.com|chenzhongtech\.com|gifshow\.com/i.test(url)) return 'kuaishou';
  return null;
}

export async function listFeed(
  platform: Platform,
  channel: string,
  cursor: string | null,
  cookie: string
): Promise<FeedPage> {
  if (platform === 'bilibili') return bili.listFeed(channel, cursor, cookie);
  if (platform === 'douyin') return douyin.listFeed(channel, cursor, cookie);
  return kuaishou.listFeed(channel);
}

export async function play(item: FeedItem, cookie: string, quality: string): Promise<PlayInfo> {
  if (item.platform === 'bilibili') return bili.play(item, cookie, quality);
  if (item.platform === 'douyin') return douyin.play(item, cookie);
  return kuaishou.play(item, cookie);
}

export async function comments(
  item: FeedItem,
  cursor: string | null,
  sort: 'hot' | 'new',
  pageSize: number,
  cookie: string
): Promise<CommentPage> {
  if (item.platform === 'bilibili') return bili.comments(item, cursor, sort, pageSize, cookie);
  if (item.platform === 'douyin') return douyin.comments(item);
  return kuaishou.comments();
}

export async function authStatus(platform: Platform, cookie: string): Promise<AuthStatus> {
  if (platform === 'bilibili') return bili.nav(cookie);
  const keys = cookie ? cookie.split(';').filter((part) => part.includes('=')).length : 0;
  return {
    platform,
    loggedIn: Boolean(cookie),
    cookieKeys: keys,
    name: cookie ? '已配置 Cookie' : undefined,
    expiresHint: cookie ? 'Cookie 有效性由平台侧决定' : undefined
  };
}

export async function resolveLink(url: string, cookie: string): Promise<FeedItem> {
  const platform = detectPlatform(url);
  if (platform === 'bilibili') {
    const match = /(BV[0-9A-Za-z]{10})/.exec(url);
    const av = /\/av(\d+)/i.exec(url);
    if (!match && !av) {
      throw new FlowError('BILI_LINK', '这个 B 站链接里没有识别到视频号', '支持 BV 号或 av 号链接。');
    }
    if (match) return bili.detailByBvid(match[1], cookie);
    return bili.detailByAid(av![1], cookie);
  }
  if (platform === 'douyin') return douyin.resolveLink(url, cookie);
  if (platform === 'kuaishou') return kuaishou.resolveLink(url, cookie);
  throw new FlowError('LINK_UNKNOWN', '不认识这个链接', '目前支持 B 站、抖音、快手的分享链接。');
}

export { bili, douyin, kuaishou };
