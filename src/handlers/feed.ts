/** 信息流、播放、评论、互动相关的 handler。 */
import { hostCall } from '@jieapi/plugin-sdk';
import { FlowError } from '../lib/http';
import {
  addNote,
  bumpStat,
  getCookie,
  loadState,
  patchState,
  peekState,
  pushHistory
} from '../lib/store';
import type { CommentPage, FeedItem, FeedPage, Platform, PlayInfo } from '../lib/types';
import { num, shortId, str, truncate } from '../lib/util';
import { CHANNELS, PLATFORM_META, detectPlatform, listFeed, play as playOf, comments as commentsOf, resolveLink } from '../platforms';
import * as bili from '../platforms/bilibili';
import type { PluginHandler } from '@jieapi/plugin-sdk';

export type HandlerTable = Record<string, PluginHandler>;

async function requireCookie(platform: Platform, action: string): Promise<string> {
  const cookie = await getCookie(platform);
  if (!cookie) {
    throw new FlowError(
      'NEED_LOGIN',
      `${PLATFORM_META[platform].short}${action}需要先登录`,
      platform === 'bilibili' ? '右上角头像 → 扫码登录，10 秒搞定。' : '右上角头像 → 粘贴 Cookie。'
    );
  }
  return cookie;
}

function shuffle<T>(list: T[]): T[] {
  const out = list.slice();
  for (let index = out.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [out[index], out[target]] = [out[target], out[index]];
  }
  return out;
}

function itemOf(args: Record<string, unknown>): FeedItem {
  const item = args.item as FeedItem | undefined;
  if (!item || !item.id || !item.platform) {
    throw new FlowError('PARAM', '缺少视频信息');
  }
  return item;
}

export const feedHandlers: HandlerTable = {
  'feed.channels': () => ({ channels: CHANNELS, platforms: PLATFORM_META }),

  'feed.list': async (args) => {
    const platform: Platform = 'bilibili';
    const channel = str(args.channel, CHANNELS.bilibili[0].id);
    const cursor = args.cursor ? str(args.cursor) : null;
    const cookie = await getCookie(platform);
    const page: FeedPage = await listFeed(platform, channel, cursor, cookie);
    const guest = !cookie;
    const items = guest ? shuffle(page.items) : page.items;
    const notes = page.notes.slice();
    if (guest) {
      notes.unshift('游客模式：随机顺序 + 低画质。登录后解锁高清与点赞收藏。');
    }
    const state = await loadState();
    if (!cursor) state.stats[platform].opened += 1;
    return {
      ...page,
      items: items.map((item) => ({ ...item, qualityHint: guest ? '游客低清' : undefined })),
      notes,
      guest
    };
  },

  'feed.resolve': async (args) => {
    const url = str(args.url).trim();
    if (!url) throw new FlowError('PARAM', '请先粘贴链接');
    const detected = detectPlatform(url);
    const cookie = detected ? await getCookie(detected) : '';
    const item = await resolveLink(url, cookie);
    await bumpStat(item.platform, 'opened');
    return { item };
  },

  'feed.play': async (args) => {
    const item = itemOf(args);
    const quality = str(args.quality, 'auto');
    const cookie = await getCookie(item.platform);
    const info: PlayInfo = await playOf(item, cookie, quality);
    const state = await loadState();
    state.stats[item.platform].watched += 1;
    return { play: info, guest: !cookie };
  },

  'feed.search': async (args) => {
    const keyword = str(args.keyword).trim();
    if (!keyword) throw new FlowError('PARAM', '请输入要搜索的关键词');
    const cookie = await getCookie('bilibili');
    const page = Math.max(1, num(args.page, 1));
    const result = await bili.search(keyword, page, cookie);
    return { ...result, keyword };
  },

  'feed.detail': async (args) => {
    const item = itemOf(args);
    const cookie = await getCookie('bilibili');
    return bili.detail(item, cookie, args.force === true);
  },

  'feed.replies': async (args) => {
    const item = itemOf(args);
    const rootId = str(args.rootId).trim();
    if (!rootId) throw new FlowError('PARAM', '缺少要查看的评论');
    const cookie = await getCookie('bilibili');
    const cursor = args.cursor ? str(args.cursor) : null;
    return bili.replies(item, rootId, cursor, cookie);
  },

  'feed.hotwords': async () => {
    const cookie = await getCookie('bilibili');
    const words = await bili.hotwords(cookie);
    return { words };
  },

  'feed.danmaku.send': async (args) => {
    const item = itemOf(args);
    const text = str(args.text).trim();
    if (!text) throw new FlowError('PARAM', '弹幕内容为空');
    if (text.length > 60) throw new FlowError('PARAM', '弹幕最多 60 个字');
    const cookie = await requireCookie('bilibili', '发弹幕');
    await bili.sendDanmaku(item, text, cookie, num(args.timeMs, 0));
    return { ok: true, message: '弹幕已发送' };
  },

  'feed.danmaku': async (args) => {
    const item = itemOf(args);
    return bili.danmaku(item);
  },

  'feed.comments': async (args) => {
    const item = itemOf(args);
    const cookie = await getCookie(item.platform);
    const cursor = args.cursor ? str(args.cursor) : null;
    const sort = str(args.sort, 'hot') === 'new' ? 'new' : 'hot';
    const pageSize = Math.min(40, Math.max(10, num(args.pageSize, 20)));
    const page: CommentPage = await commentsOf(item, cursor, sort, pageSize, cookie);
    return page;
  },

  'feed.action': async (args) => {
    const item = itemOf(args);
    const action = str(args.action);
    const cookie = await requireCookie(item.platform, '互动');
    if (action === 'like') {
      await bili.like(item, args.value !== false, cookie);
      await bumpStat('bilibili', 'likes');
      return { ok: true, message: args.value === false ? '已取消点赞' : '已点赞' };
    }
    if (action === 'coin') {
      await bili.coin(item, cookie);
      return { ok: true, message: '投币成功' };
    }
    if (action === 'follow') {
      await bili.follow(item, args.value !== false, cookie);
      return { ok: true, message: args.value === false ? '已取消关注' : '已关注' };
    }
    if (action === 'fav') {
      await bili.fav(item, cookie);
      await bumpStat('bilibili', 'favs');
      return { ok: true, message: '已收藏到默认收藏夹' };
    }
    throw new FlowError('UNSUPPORTED', `未知操作 ${action}`);
  },

  'feed.comment.like': async (args) => {
    const item = itemOf(args);
    const rpid = str(args.rpid).trim();
    if (!rpid) throw new FlowError('PARAM', '缺少评论 ID');
    const cookie = await requireCookie('bilibili', '评论点赞');
    await bili.likeComment(item, rpid, args.value !== false, cookie);
    return { ok: true, message: args.value === false ? '已取消点赞' : '已点赞' };
  },

  'feed.comment.add': async (args) => {
    const item = itemOf(args);
    const text = str(args.text).trim();
    if (!text) throw new FlowError('PARAM', '评论不能为空');
    if (text.length > 900) throw new FlowError('PARAM', '评论太长了');
    const cookie = await requireCookie(item.platform, '发评论');
    await bili.sendComment(item, text, cookie, str(args.root), str(args.parent));
    await bumpStat('bilibili', 'comments');
    return { ok: true, message: '评论已发送' };
  },

  'feed.share': async (args) => {
    const item = itemOf(args);
    const text = `${item.title}\n${item.author}\n${item.pageUrl}`;
    await hostCall('host.share.text', { text, title: item.title }).catch(() => undefined);
    await hostCall('host.clipboard.write', { text }).catch(() => undefined);
    return { ok: true, text };
  },

  'feed.progress': async (args) => {
    const item = itemOf(args);
    const position = num(args.position);
    const state = await loadState();
    const existed = state.resume && state.resume.item.id === item.id && state.resume.platform === item.platform;
    const resume = {
      platform: item.platform,
      channel: str(args.channel, 'popular'),
      item,
      index: Math.max(0, num(args.index)),
      position: Math.max(0, position),
      at: Date.now()
    };
    await patchState({ resume });
    if (position > 3) {
      await pushHistory({
        id: item.id,
        platform: item.platform,
        title: item.title,
        cover: item.cover,
        author: item.author,
        at: Date.now(),
        position,
        duration: item.duration
      });
    }
    return { ok: true, existed: Boolean(existed) };
  },

  'feed.note.add': async (args) => {
    const text = str(args.text).trim();
    if (!text) throw new FlowError('PARAM', '笔记内容为空');
    const state = peekState();
    let item = args.item as FeedItem | undefined;
    let position = num(args.position, -1);
    if (!item) {
      const resume = state.resume;
      if (!resume) throw new FlowError('NO_VIDEO', '当前没有正在播放的视频');
      item = resume.item;
      if (position < 0) position = resume.position;
    }
    if (position < 0) position = 0;
    await addNote({
      id: shortId('note'),
      platform: item.platform,
      videoId: item.id,
      title: truncate(item.title, 80),
      text: truncate(text, 500),
      at: Date.now(),
      position
    });
    return { ok: true };
  }
};
