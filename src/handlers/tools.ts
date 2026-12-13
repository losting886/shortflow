/** AI 工具：解析链接、下载视频、读观看统计、给当前视频记笔记。 */
import type { PluginHandler } from '@jieapi/plugin-sdk';
import { hostCall } from '@jieapi/plugin-sdk';
import { FlowError } from '../lib/http';
import { addNote, bumpStat, getCookie, peekState } from '../lib/store';
import type { FeedItem, Platform } from '../lib/types';
import { clock, num, shortId, str, truncate } from '../lib/util';
import { detectPlatform, play as playOf, resolveLink } from '../platforms';

export type HandlerTable = Record<string, PluginHandler>;

function sanitize(name: string): string {
  return (
    name
      .replace(/[/\\:*?"<>|\n\r\t]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 60) || 'video'
  );
}

function shellQuote(value: string): string {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}

async function runBash(command: string, timeout = 120): Promise<{ output: string; exitCode: number | null }> {
  const result = (await hostCall('host.bash', { command, timeout })) as {
    output: string;
    exitCode: number | null;
  };
  return { output: str(result.output), exitCode: result.exitCode };
}

async function resolveTarget(args: Record<string, unknown>): Promise<FeedItem> {
  const url = str(args.url).trim();
  if (url) {
    const platform = detectPlatform(url);
    const cookie = platform ? await getCookie(platform) : '';
    return resolveLink(url, cookie);
  }
  const platform = str(args.platform) as Platform;
  const id = str(args.id).trim();
  if (!platform || !id) {
    throw new FlowError('PARAM', '需要提供 url，或者 platform + id');
  }
  if (platform === 'bilibili') {
    const { detailByBvid, detailByAid } = await import('../platforms/bilibili');
    const cookie = await getCookie('bilibili');
    if (/^BV/i.test(id)) return detailByBvid(id, cookie);
    if (/^av\d+$/i.test(id)) return detailByAid(id.replace(/^av/i, ''), cookie);
    return detailByBvid(id, cookie);
  }
  const cookie = await getCookie(platform);
  return resolveLink(
    platform === 'douyin' ? `https://www.douyin.com/video/${id}` : `https://www.kuaishou.com/short-video/${id}`,
    cookie
  );
}

export const toolHandlers: HandlerTable = {
  'tools.resolveLink': async (args) => {
    const item = await resolveTarget(args);
    const cookie = await getCookie(item.platform);
    let playUrl = '';
    let quality = '';
    try {
      const play = await playOf(item, cookie, 'high');
      playUrl = play.url;
      quality = play.label;
    } catch {
      playUrl = '';
    }
    return {
      id: item.id,
      platform: item.platform,
      title: item.title,
      author: item.author,
      duration: clock(item.duration),
      cover: item.cover,
      pageUrl: item.pageUrl,
      playUrl,
      quality,
      stats: item.stats,
      hint: playUrl
        ? 'playUrl 是带时效的直链，可直接交给播放器，但不要长期缓存。'
        : '这个作品没有取到直链，可能需要登录或已被限制。'
    };
  },

  'tools.saveVideo': async (args) => {
    const item = await resolveTarget(args);
    const cookie = await getCookie(item.platform);
    const play = await playOf(item, cookie, 'high');
    const fileName = `${sanitize(item.title)}.mp4`;
    const target = `Downloads/shortflow/${fileName.replace(/'/g, '')}`;
    const command =
      `mkdir -p Downloads/shortflow && ` +
      `(curl -sSL --max-time 600 -o ${shellQuote(target)} ${shellQuote(play.url)} || ` +
      `wget -q -T 600 -O ${shellQuote(target)} ${shellQuote(play.url)}) && ` +
      `ls -l ${shellQuote(target)}`;

    const result = await runBash(command, 300);
    if (result.exitCode !== 0) {
      throw new FlowError(
        'DOWNLOAD_FAILED',
        '下载失败',
        truncate(result.output || '容器里可能缺少 curl / wget，可在终端里手动下载。', 300)
      );
    }
    await bumpStat(item.platform, 'watched');
    const sizeText = /(\d[\d,]*)\s+\d{1,2}:\d{2}/.exec(result.output)?.[1] || '';
    return {
      ok: true,
      path: target,
      bytes: num(sizeText.replace(/,/g, '')),
      title: item.title,
      author: item.author,
      quality: play.label,
      note: result.output.trim().split('\n').slice(-1)[0]
    };
  },

  'tools.watchStats': () => {
    const state = peekState();
    const platformLine = (Object.keys(state.stats) as Platform[])
      .map((platform) => {
        const item = state.stats[platform];
        return `${platform}: 看过 ${item.watched} 个 / 累计 ${Math.round(item.seconds / 60)} 分钟 / 赞 ${item.likes} / 藏 ${item.favs}`;
      })
      .join('\n');
    const recent = state.history
      .slice(0, 10)
      .map((item, index) => `${index + 1}. [${item.platform}] ${item.title} — ${item.author}（看到 ${clock(item.position)}）`)
      .join('\n');
    return {
      summary: `${platformLine}\n\n最近观看：\n${recent || '（暂无记录）'}`,
      resume: state.resume
        ? {
            platform: state.resume.platform,
            title: state.resume.item.title,
            author: state.resume.item.author,
            position: clock(state.resume.position)
          }
        : null,
      history: state.history.slice(0, 20).map((item) => ({
        id: item.id,
        platform: item.platform,
        title: item.title,
        author: item.author,
        at: item.at,
        position: clock(item.position)
      })),
      notes: state.notes.slice(0, 20)
    };
  },

  'tools.noteAdd': (args) => {
    const text = str(args.text).trim();
    if (!text) throw new FlowError('PARAM', '笔记内容为空');
    const state = peekState();
    if (!state.resume) {
      throw new FlowError('NO_VIDEO', '流光里还没有正在播放的视频', '先打开流光播一个视频，再记笔记。');
    }
    const note = {
      id: shortId('note'),
      platform: state.resume.platform,
      videoId: state.resume.item.id,
      title: truncate(state.resume.item.title, 80),
      text: truncate(text, 500),
      at: Date.now(),
      position: state.resume.position
    };
    // 这里不 await，工具返回要快；落盘由 store 的 debounce 完成。
    void addNote(note);
    return { ok: true, note, video: state.resume.item.title };
  }
};
