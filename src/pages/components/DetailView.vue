<template>
  <div class="detail" :class="{ 'is-loading': d.loading }">
    <!-- 视频区（16:9，本地内联播放） -->
    <div class="video-wrap">
      <div class="ratio">
        <div class="screen">
          <img v-if="item.cover" class="vbg" :src="item.cover" alt="" @error="hideImg" />
          <img v-if="item.cover && !d.ready" class="poster" :src="item.cover" alt="" @error="hideImg" />
          <div class="shade" />
          <video
            ref="videoRef"
            class="video"
            :class="{ 'is-ready': d.ready }"
            :src="d.play?.url || undefined"
            :poster="item.cover || undefined"
            playsinline
            webkit-playsinline
            preload="auto"
            :muted="d.muted"
            :loop="settings.loop"
            @loadedmetadata="onMeta"
            @playing="onPlaying"
            @pause="onPause"
            @timeupdate="onTime"
            @progress="onProgress"
            @waiting="d.waiting = true"
            @error="onVideoError"
            @ended="onEnded"
            @click="togglePlay"
          />
          <DanmakuLayer
            v-if="d.danmakuOn && d.danmaku.length"
            :items="d.danmaku"
            :video="videoRef"
            :style="{ '--dm-top': '58px', '--dm-bottom': '68px' }"
          />

          <!-- 顶部悬浮栏 -->
          <header class="vtop" :style="{ opacity: settings.topOpacity }">
            <button class="vtop__btn" aria-label="返回" @click="backPage">
              <Icon name="chevronLeft" :size="22" />
            </button>
            <span class="vtop__title ellipsis">{{ item.title }}</span>
            <button class="vtop__btn" aria-label="搜索 UP 主" @click="searchAuthor">
              <Icon name="search" :size="19" />
            </button>
            <button class="vtop__btn" aria-label="更多" @click="openMore">
              <Icon name="moreVertical" :size="19" />
            </button>
          </header>

          <!-- 中央播放态 -->
          <button v-if="!d.playing && !d.playLoading && !d.playError" class="vcenter" @click="togglePlay">
            <span class="vcenter__disc"><Icon name="play" :size="26" /></span>
            <span class="vcenter__text">{{ d.play ? (d.currentTime > 1 ? '继续播放' : '点击播放') : settings.autoplay ? '正在准备播放…' : '点击播放' }}</span>
          </button>
          <div v-if="d.playLoading" class="vloading">
            <span class="loader"><i /><i /></span>
            <span>正在取流…</span>
          </div>
          <div v-else-if="d.playError" class="verror">
            <Icon name="alert" :size="20" />
            <strong>这个视频暂时播不了</strong>
            <p>{{ d.playError }}</p>
            <div class="verror__btns">
              <button @click="retryPlay">重试</button>
              <button v-if="d.related.length" @click="openNextRelated">看相关推荐</button>
            </div>
          </div>

          <!-- 底部播放控制 -->
          <div class="vctl" @click.stop>
            <button class="vctl__btn" aria-label="播放/暂停" @click="togglePlay">
              <Icon :name="d.playing ? 'pause' : 'play'" :size="15" />
            </button>
            <span class="vctl__time num">{{ fmtTime(d.currentTime) }}</span>
            <div
              ref="barRef"
              class="vprogress"
              @pointerdown.prevent="scrubStart"
              @pointermove.prevent="scrubMove"
              @pointerup.prevent="scrubEnd"
              @pointercancel="scrubEnd"
            >
              <div class="vprogress__buffer" :style="{ width: `${d.buffered * 100}%` }" />
              <div class="vprogress__fill" :style="{ width: `${percent * 100}%` }"><i /></div>
            </div>
            <span class="vctl__time num">{{ fmtTime(d.duration || item.duration) }}</span>
            <button class="vctl__btn" :class="{ 'is-on': !d.muted }" aria-label="静音" @click="toggleMute">
              <Icon :name="d.muted ? 'volumeOff' : 'volumeOn'" :size="15" />
            </button>
            <button class="vctl__btn" aria-label="沉浸播放" @click="openFullscreen">
              <Icon name="fullscreen" :size="15" />
            </button>
          </div>
        </div>
        <AiDock v-if="settings.aiHud" />
      </div>
    </div>

    <!-- 简介 / 评论 切换 -->
    <div class="tabs">
      <button class="tabs__item" :class="{ 'is-on': d.tab === 'intro' }" @click="d.tab = 'intro'">简介</button>
      <button class="tabs__item" :class="{ 'is-on': d.tab === 'comments' }" @click="openComments">
        评论 <span class="num">{{ fmtCount(item.stats.comment || 0) }}</span>
      </button>
      <span class="grow" />
      <button class="dm-pill" :class="{ 'is-on': d.dmPanel }" @click="toggleDmPanel">
        <span>点我发弹幕</span>
        <span class="dm-pill__ico" :class="{ 'is-off': !d.danmakuOn }" @click.stop="toggleDm">
          <Icon name="comment" :size="11" /><em>弹</em>
        </span>
      </button>
    </div>

    <div v-if="d.dmPanel" class="dmbar">
      <div class="dmbar__field">
        <input
          v-model="d.dmDraft"
          maxlength="60"
          placeholder="发个友善的弹幕见证当下"
          enterkeyhint="send"
          @keydown.enter.prevent="sendDanmaku"
        />
        <button :disabled="!d.dmDraft.trim()" aria-label="发送弹幕" @click="sendDanmaku"><Icon name="send" :size="14" /></button>
      </div>
      <div class="dmbar__quick">
        <button v-for="word in dmWords" :key="word" class="dmbar__chip" @click="d.dmDraft = word">{{ word }}</button>
      </div>
    </div>

    <!-- 内容滚动区 -->
    <div ref="scrollRef" class="scroll" :class="{ 'scroll--comments': d.tab === 'comments' }">
      <template v-if="d.tab === 'intro'">
        <!-- 加载骨架 -->
        <div v-if="d.loading && !d.up" class="intro-sk">
          <div class="sk-row">
            <div class="skel sk-avatar" />
            <div class="grow">
              <div class="skel sk-line" style="width: 36%" />
              <div class="skel sk-line" style="width: 24%" />
            </div>
            <div class="skel sk-pill" />
          </div>
          <div class="skel sk-title" />
          <div class="skel sk-title" style="width: 62%" />
          <div class="skel sk-meta" />
          <div class="sk-actions">
            <div v-for="i in 5" :key="i" class="skel sk-act" />
          </div>
        </div>

        <div v-else-if="d.error && !d.up" class="state-card">
          <span class="state-card__icon"><Icon name="alert" :size="22" /></span>
          <strong>视频详情没加载出来</strong>
          <p>{{ d.error }}</p>
          <button class="btn-primary" @click="loadDetail">重试</button>
        </div>

        <template v-else>
          <!-- UP 主 -->
          <section class="up">
            <button class="up__avatar" @click="d.upOpen = !d.upOpen">
              <img v-if="d.up?.avatar || item.avatar" :src="d.up?.avatar || item.avatar" alt="" />
              <span v-else>{{ item.author.slice(0, 1) }}</span>
            </button>
            <button class="up__info" @click="d.upOpen = !d.upOpen">
              <strong>{{ d.up?.name || item.author }}</strong>
              <span v-if="d.up">{{ fmtCount(d.up.fans) }} 粉丝 · {{ d.up.archives || '—' }} 视频</span>
              <span v-else>UP 主</span>
            </button>
            <button class="follow-btn" :class="{ 'is-on': d.followed }" @click="follow">
              {{ d.followed ? '已关注' : '+ 关注' }}
            </button>
          </section>

          <section v-if="d.upOpen && d.up" class="up-card">
            <div class="up-card__head">
              <span class="up-card__badge"><Icon name="user" :size="12" /> UP 主信息</span>
              <span v-if="d.up.level" class="up-card__lv">LV{{ d.up.level }}</span>
            </div>
            <p class="up-card__sign">{{ d.up.sign || '这位 UP 主很神秘，还没有签名。' }}</p>
            <div class="up-card__stats num">
              <div><strong>{{ fmtCount(d.up.fans) }}</strong><span>粉丝</span></div>
              <div><strong>{{ fmtCount(d.up.archives) }}</strong><span>投稿</span></div>
              <div><strong>{{ fmtCount(d.up.likes) }}</strong><span>获赞</span></div>
            </div>
            <button class="up-card__search" @click="searchAuthor"><Icon name="search" :size="12" /> 查看 TA 的视频</button>
          </section>

          <!-- 标题与简介 -->
          <section class="head">
            <div class="head__row">
              <span v-if="item.tname" class="badge">{{ item.tname }}</span>
              <h1 class="head__title" :class="{ 'is-open': d.descOpen }" @click="d.descOpen = !d.descOpen">{{ item.title }}</h1>
              <button class="head__chev" :aria-label="d.descOpen ? '收起' : '展开'" @click="d.descOpen = !d.descOpen">
                <Icon :name="d.descOpen ? 'chevronUp' : 'chevronDown'" :size="17" />
              </button>
            </div>
            <div class="head__desc" :class="{ 'is-open': d.descOpen }">
              <p v-if="item.desc">{{ item.desc }}</p>
              <p v-else class="dim">这个视频还没有填写简介。</p>
              <div v-if="d.pages.length > 1" class="parts">
                <span class="parts__label">分P（{{ d.pages.length }}）</span>
                <button
                  v-for="part in d.pages"
                  :key="part.cid"
                  class="parts__item"
                  :class="{ 'is-on': part.cid === item.cid }"
                  @click="d.descOpen = true"
                >
                  <span class="num">P{{ part.page }}</span>
                  <span class="ellipsis">{{ part.part }}</span>
                  <span class="num dim">{{ fmtTime(part.duration) }}</span>
                </button>
              </div>
            </div>
            <div class="meta num">
              <span><Icon name="play" :size="12" /> {{ fmtCount(item.stats.view || 0) }}</span>
              <span><Icon name="comment" :size="12" /> {{ fmtCount(item.stats.comment || 0) }}</span>
              <span v-if="item.publishedAt">{{ fmtFullDate(item.publishedAt) }}</span>
              <span v-if="item.videos && item.videos > 1">{{ item.videos }} 个分P</span>
            </div>
            <div v-if="d.argue" class="argue">
              <Icon name="info" :size="12" />
              <span>{{ d.argue }}</span>
            </div>
          </section>

          <!-- 操作栏 -->
          <section class="actions">
            <button class="act" :class="{ 'is-on': d.liked }" @click="like">
              <span class="act__ico"><Icon name="thumbUp" :size="22" /></span>
              <span class="act__label num">{{ fmtCount(item.stats.like || 0) }}</span>
              <span class="act__sub">{{ d.liked ? '已赞' : '点赞' }}</span>
            </button>
            <button class="act" :class="{ 'is-on': d.disliked }" @click="dislike">
              <span class="act__ico"><Icon name="thumbDown" :size="22" /></span>
              <span class="act__label">{{ d.disliked ? '已踩' : '不喜欢' }}</span>
              <span class="act__sub">内容反馈</span>
            </button>
            <button class="act" :class="{ 'is-on': d.coined }" @click="coin">
              <span class="act__ico"><Icon name="coin" :size="22" /></span>
              <span class="act__label num">{{ fmtCount(item.stats.coin || 0) }}</span>
              <span class="act__sub">{{ d.coined ? '已投币' : '投币' }}</span>
            </button>
            <button class="act" :class="{ 'is-on': d.faved }" @click="fav">
              <span class="act__ico"><Icon :name="d.faved ? 'starFill' : 'star'" :size="22" /></span>
              <span class="act__label num">{{ fmtCount(item.stats.fav || 0) }}</span>
              <span class="act__sub">{{ d.faved ? '已收藏' : '收藏' }}</span>
            </button>
            <button class="act" @click="share">
              <span class="act__ico"><Icon name="share" :size="22" /></span>
              <span class="act__label num">{{ fmtCount(item.stats.share || 0) }}</span>
              <span class="act__sub">分享</span>
            </button>
          </section>

          <!-- 合集 -->
          <section v-if="d.season" class="season">
            <button class="season__head" @click="d.seasonOpen = !d.seasonOpen">
              <span class="season__ico"><Icon name="layers" :size="16" /></span>
              <div class="season__text">
                <strong>合集 · {{ d.season.title }}</strong>
                <span>{{ d.season.epCount }} 集 · 当前第 {{ Math.max(0, d.season.currentIndex) + 1 }} 集</span>
              </div>
              <span class="season__idx num">{{ Math.max(0, d.season.currentIndex) + 1 }}/{{ d.season.episodes.length }}</span>
              <Icon :name="d.seasonOpen ? 'chevronUp' : 'chevronDown'" :size="15" class="dim" />
            </button>
            <div v-if="d.seasonOpen" class="season__list">
              <button
                v-for="(ep, index) in d.season.episodes"
                :key="ep.id"
                class="ep"
                :class="{ 'is-on': ep.id === item.id }"
                @click="openEpisode(ep)"
              >
                <span class="ep__idx num">{{ index + 1 }}</span>
                <span class="ep__title ellipsis">{{ ep.title }}</span>
                <span class="ep__dur num">{{ fmtTime(ep.duration) }}</span>
              </button>
            </div>
          </section>

          <!-- 标签 -->
          <div v-if="d.tags.length" class="tags">
            <button v-for="tag in d.tags" :key="tag" class="tag-chip" @click="openTag(tag)">
              <span>#</span>{{ tag }}
            </button>
          </div>

          <!-- 相关推荐 -->
          <section class="related">
            <div class="related__head">
              <strong>接下来播放</strong>
              <span class="dim">{{ settings.autoNext ? '自动连播已开启' : '自动连播已关闭' }}</span>
            </div>
            <ul v-if="d.related.length" class="related__list">
              <li v-for="row in d.related" :key="row.id" class="rel" @click="openRelated(row)">
                <div class="rel__cover">
                  <img :src="row.cover" alt="" loading="lazy" @error="hideImg" />
                  <span class="rel__dur num">{{ fmtTime(row.duration) }}</span>
                </div>
                <div class="rel__body">
                  <h3 class="rel__title clamp-2">{{ row.title }}</h3>
                  <span class="rel__up"><Icon name="user" :size="10" /> {{ row.author }}</span>
                  <div class="rel__stats num">
                    <span><Icon name="play" :size="10" /> {{ fmtCount(row.stats.view) }}</span>
                    <span><Icon name="comment" :size="10" /> {{ fmtCount(row.stats.comment) }}</span>
                  </div>
                </div>
                <button class="rel__more" aria-label="更多" @click.stop="openMoreFor(row)">
                  <Icon name="moreVertical" :size="15" />
                </button>
              </li>
            </ul>
            <div v-else-if="!d.loading" class="related__empty">
              <Icon name="film" :size="20" />
              <span>暂无相关推荐</span>
            </div>
          </section>

          <div class="end">— 已经到底了 —</div>
        </template>
      </template>

      <CommentPanel v-else ref="commentPanelRef" :item="item" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import Icon from './Icon.vue';
import AiDock from './AiDock.vue';
import DanmakuLayer from './DanmakuLayer.vue';
import CommentPanel from './CommentPanel.vue';
import type {
  FeedItem,
  PlayInfo,
  SeasonEpisode,
  SeasonInfo,
  UpInfo,
  VideoDetail,
  VideoPagePart
} from '../../lib/types';
import type { PageRoute } from '../lib/state';
import {
  actCoin,
  actFav,
  actFollow,
  actLike,
  actShare,
  authed,
  backPage,
  doSearch,
  flow,
  fmtCount,
  fmtFullDate,
  fmtTime,
  loadDanmakuFor,
  normalize,
  openDetail,
  openPage,
  openPlayer,
  pushError,
  pushToast,
  requireLogin,
  rpc,
  saveCurrentVideo,
  saveItemProgress,
  setView,
  settings,
  syncOverlayQueue
} from '../lib/state';

const props = defineProps<{ route: PageRoute; active: boolean }>();

const item = ref<FeedItem>(props.route.item as FeedItem);
const videoRef = ref<HTMLVideoElement | null>(null);
const barRef = ref<HTMLElement | null>(null);
const scrollRef = ref<HTMLElement | null>(null);
const commentPanelRef = ref<InstanceType<typeof CommentPanel> | null>(null);

const d = reactive({
  loading: true,
  error: '',
  up: null as UpInfo | null,
  tags: [] as string[],
  related: [] as FeedItem[],
  season: null as SeasonInfo | null,
  pages: [] as VideoPagePart[],
  argue: '',
  guest: true,
  play: null as PlayInfo | null,
  playLoading: false,
  playError: '',
  playing: false,
  waiting: false,
  ready: false,
  currentTime: props.route.startAt || 0,
  duration: props.route.item?.duration || 0,
  buffered: 0,
  muted: settings.muted,
  rate: settings.playbackRate || 1,
  liked: false,
  disliked: false,
  faved: false,
  coined: false,
  followed: false,
  tab: 'intro' as 'intro' | 'comments',
  descOpen: false,
  seasonOpen: false,
  upOpen: false,
  dmPanel: false,
  danmakuOn: false,
  danmaku: [] as Array<{ t: number; text: string; color: string; mode: number }>,
  danmakuNote: '',
  dmDraft: ''
});

const dmWords = ['前方高能', '2333', '这也太真实了', '好活当赏', '泪目', '下次一定'];
const percent = computed(() => {
  const total = d.duration || item.value.duration || 0;
  return total > 0 ? Math.max(0, Math.min(1, d.currentTime / total)) : 0;
});
const watching = computed(() => {
  const view = item.value.stats.view || 0;
  return view > 1000 ? fmtCount(Math.max(1, Math.round(view / 7800))) : '1';
});

let scrubbing = false;
let lastSave = 0;
let wasPlaying = false;
let playSeq = 0;

function hideImg(event: Event): void {
  (event.target as HTMLElement).style.display = 'none';
}

async function loadDetail(): Promise<void> {
  d.loading = true;
  d.error = '';
  try {
    const detail = await rpc<VideoDetail>('feed.detail', { item: item.value });
    item.value = detail.item;
    d.up = detail.up;
    d.tags = detail.tags || [];
    d.related = detail.related || [];
    d.season = detail.season;
    d.pages = detail.pages || [];
    d.argue = detail.argue || detail.item.argue || '';
    d.guest = detail.guest;
    void syncOverlayQueue([item.value, ...d.related], 0);
  } catch (error) {
    d.error = normalize(error).message || '视频详情加载失败';
  } finally {
    d.loading = false;
  }
  if (!d.error) void loadPlay();
}

async function loadPlay(): Promise<void> {
  const seq = ++playSeq;
  d.playLoading = true;
  d.playError = '';
  d.ready = false;
  try {
    const res = await rpc<{ play: PlayInfo; guest: boolean }>('feed.play', {
      item: item.value,
      quality: settings.quality
    });
    if (seq !== playSeq) return;
    d.play = res.play;
    d.guest = res.guest;
  } catch (error) {
    if (seq !== playSeq) return;
    d.play = null;
    d.playError = normalize(error).message || '取播放地址失败';
  } finally {
    if (seq === playSeq) d.playLoading = false;
  }
}

function retryPlay(): void {
  void loadPlay();
}

function onMeta(): void {
  const video = videoRef.value;
  if (!video) return;
  if (isFinite(video.duration) && video.duration > 0) d.duration = video.duration;
  if (d.currentTime > 1 && video.currentTime < 1) {
    try {
      video.currentTime = Math.min(d.currentTime, Math.max(0, video.duration - 0.5));
    } catch {
      /* ignore */
    }
  }
  try {
    video.playbackRate = d.rate;
  } catch {
    /* ignore */
  }
  if (settings.autoplay) void video.play().catch(() => undefined);
}

function onPlaying(): void {
  d.playing = true;
  d.waiting = false;
  d.ready = true;
}

function onPause(): void {
  d.playing = false;
  if (d.currentTime > 2) void saveItemProgress(item.value, d.currentTime);
}

function onTime(): void {
  const video = videoRef.value;
  if (!video) return;
  d.currentTime = video.currentTime;
  if (isFinite(video.duration) && video.duration > 0) d.duration = video.duration;
  const now = Date.now();
  if (now - lastSave > 4000) {
    lastSave = now;
    if (d.currentTime > 2) void saveItemProgress(item.value, d.currentTime);
  }
}

function onProgress(): void {
  const video = videoRef.value;
  if (!video || !video.buffered.length || !video.duration) return;
  d.buffered = video.buffered.end(video.buffered.length - 1) / video.duration;
}

function onVideoError(): void {
  if (!d.play) return;
  d.playError = '视频源加载失败，直链可能已过期或被限制。';
  d.ready = false;
  d.playing = false;
}

function onEnded(): void {
  if (settings.loop) {
    const video = videoRef.value;
    if (video) {
      video.currentTime = 0;
      void video.play().catch(() => undefined);
    }
    return;
  }
  if (settings.autoNext) openNextRelated();
}

async function togglePlay(): Promise<void> {
  const video = videoRef.value;
  if (d.playError) {
    retryPlay();
    return;
  }
  if (!d.play) {
    if (!d.playLoading) void loadPlay();
    return;
  }
  if (!video) return;
  if (video.paused) {
    try {
      await video.play();
    } catch {
      /* 自动播放被拒时保留按钮 */
    }
  } else {
    video.pause();
  }
}

function toggleMute(): void {
  d.muted = !d.muted;
  const video = videoRef.value;
  if (video) video.muted = d.muted;
}

function seekAtEvent(event: PointerEvent): void {
  const bar = barRef.value;
  const video = videoRef.value;
  if (!bar || !video) return;
  const rect = bar.getBoundingClientRect();
  if (!rect.width) return;
  const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const total = d.duration || video.duration || 0;
  if (!total) return;
  const value = ratio * total;
  d.currentTime = value;
  try {
    video.currentTime = value;
  } catch {
    /* ignore */
  }
}

function scrubStart(event: PointerEvent): void {
  scrubbing = true;
  const target = event.currentTarget as HTMLElement | null;
  if (target && target.setPointerCapture) {
    try {
      target.setPointerCapture(event.pointerId);
    } catch {
      /* ignore */
    }
  }
  seekAtEvent(event);
}

function scrubMove(event: PointerEvent): void {
  if (scrubbing) seekAtEvent(event);
}

function scrubEnd(): void {
  scrubbing = false;
}

function openFullscreen(): void {
  const queue = [item.value].concat(d.related.slice(0, 12));
  openPlayer(queue, 0, 'home', d.currentTime);
}

function openNextRelated(): void {
  const next = d.related[0];
  if (next) openDetail(next);
}

function openRelated(row: FeedItem): void {
  openDetail(row);
}

function openEpisode(ep: SeasonEpisode): void {
  const base = item.value;
  openDetail({
    id: ep.id,
    platform: 'bilibili',
    cid: ep.cid,
    oid: ep.aid,
    title: ep.title,
    author: base.author,
    authorId: base.authorId,
    avatar: base.avatar,
    cover: ep.cover || base.cover,
    duration: ep.duration,
    publishedAt: ep.publishedAt,
    stats: { view: ep.view, like: 0, comment: 0, share: 0 },
    pageUrl: `https://www.bilibili.com/video/${ep.id}`,
    shape: 'landscape'
  });
}

function openMore(): void {
  openPage('more', { item: item.value });
}

function openMoreFor(row: FeedItem): void {
  openPage('more', { item: row });
}

async function searchAuthor(): Promise<void> {
  const author = d.up?.name || item.value.author;
  if (!author) return;
  flow.search.keyword = author;
  setView('search');
  void doSearch(author);
}

function openTag(tag: string): void {
  flow.search.keyword = tag;
  setView('search');
  void doSearch(tag);
}

function openComments(): void {
  d.tab = 'comments';
  if (scrollRef.value) scrollRef.value.scrollTop = 0;
}

function toggleDmPanel(): void {
  d.dmPanel = !d.dmPanel;
  if (d.dmPanel && !d.danmakuOn) {
    d.danmakuOn = true;
    if (!d.danmaku.length) void loadDm();
  }
}

async function toggleDm(): Promise<void> {
  d.danmakuOn = !d.danmakuOn;
  if (d.danmakuOn && !d.danmaku.length) await loadDm();
}

async function loadDm(): Promise<void> {
  try {
    const res = await loadDanmakuFor(item.value);
    d.danmaku = res.items;
    d.danmakuNote = res.note || '';
    if (!res.items.length && res.note) pushToast(res.note, 'info');
  } catch (error) {
    pushError(error, '弹幕加载失败');
  }
}

async function sendDanmaku(): Promise<void> {
  const text = d.dmDraft.trim();
  if (!text) return;
  if (!requireLogin('发弹幕')) return;
  try {
    await rpc('feed.danmaku.send', { item: item.value, text, timeMs: Math.round(d.currentTime * 1000) });
    d.danmaku.push({ t: d.currentTime, color: '#ffffff', mode: 1, text });
    d.dmDraft = '';
    pushToast('弹幕已发送', 'ok');
  } catch (error) {
    pushError(error, '弹幕发送失败');
  }
}

async function like(): Promise<void> {
  if (!requireLogin('点赞')) return;
  const next = !d.liked;
  d.liked = next;
  try {
    const message = await actLike(item.value, next);
    pushToast(message, 'ok');
  } catch (error) {
    d.liked = !next;
    pushError(error, '点赞失败');
  }
}

function dislike(): void {
  d.disliked = !d.disliked;
  pushToast(d.disliked ? '已收到反馈，将减少类似内容推荐' : '已取消不喜欢', 'ok');
}

async function coin(): Promise<void> {
  if (!requireLogin('投币')) return;
  if (d.coined) {
    pushToast('已经投过币了', 'info');
    return;
  }
  try {
    const message = await actCoin(item.value);
    d.coined = true;
    pushToast(message, 'ok');
  } catch (error) {
    pushError(error, '投币失败');
  }
}

async function fav(): Promise<void> {
  if (!requireLogin('收藏')) return;
  if (d.faved) {
    pushToast('已经收藏过了', 'info');
    return;
  }
  try {
    const message = await actFav(item.value);
    d.faved = true;
    pushToast(message, 'ok');
  } catch (error) {
    pushError(error, '收藏失败');
  }
}

async function follow(): Promise<void> {
  if (!requireLogin('关注 UP 主')) return;
  const next = !d.followed;
  try {
    const message = await actFollow(item.value, next);
    d.followed = next;
    if (d.up) d.up.following = next;
    pushToast(message, 'ok');
  } catch (error) {
    pushError(error, '关注失败');
  }
}

async function share(): Promise<void> {
  try {
    await actShare(item.value);
    pushToast('链接已复制', 'ok');
  } catch (error) {
    pushError(error, '分享失败');
  }
}

watch(
  () => props.active,
  (on) => {
    const video = videoRef.value;
    if (!video) return;
    if (!on) {
      wasPlaying = !video.paused;
      video.pause();
    } else if (wasPlaying) {
      void video.play().catch(() => undefined);
    }
  }
);

onMounted(() => {
  void loadDetail();
});

onBeforeUnmount(() => {
  const video = videoRef.value;
  if (video) {
    if (d.currentTime > 2) void saveItemProgress(item.value, d.currentTime);
    video.pause();
  }
  void authed;
  void saveCurrentVideo;
});
</script>

<style scoped>
.detail {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--sf-bg);
  color: var(--sf-text);
  overflow: hidden;
}

/* ── 视频区 ── */
.video-wrap {
  position: relative;
  flex: none;
  width: 100%;
  background: #05060a;
  z-index: 1;
}
.ratio {
  position: relative;
  width: 100%;
  padding-top: 56.25%;
  overflow: visible;
}
.screen {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  overflow: hidden;
  background: #05060a;
}
.vbg {
  position: absolute;
  top: -8%;
  left: -8%;
  width: 116%;
  height: 116%;
  object-fit: cover;
  filter: blur(24px) brightness(0.42) saturate(1.15);
  opacity: 0.9;
  pointer-events: none;
}
.poster {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0.9;
}
.shade {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.42), transparent 34%, transparent 62%, rgba(0, 0, 0, 0.55));
  pointer-events: none;
}
.video {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: transparent;
  opacity: 0;
  transition: opacity 280ms var(--sf-ease);
}
.video.is-ready {
  opacity: 1;
}
.vtop {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: calc(env(safe-area-inset-top, 0px) + 4px) 6px 4px;
  color: #fff;
}
.vtop__btn {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
  flex: none;
  background: rgba(8, 10, 16, 0.36);
}
.vtop__btn:active {
  background: rgba(8, 10, 16, 0.62);
}
.vtop__title {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  font-weight: 600;
  color: #fff;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);
  padding: 0 4px;
}
.vcenter {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 8;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #fff;
}
.vcenter__disc {
  width: 56px;
  height: 56px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  padding-left: 3px;
  background: rgba(10, 12, 18, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: 0 12px 30px -12px rgba(0, 0, 0, 0.9);
}
.vcenter__text {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.92);
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.45);
}
.vloading {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  z-index: 9;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 11px;
}
.loader {
  display: inline-flex;
  gap: 4px;
}
.loader i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--sf-flow-1);
  animation: dotBlink 1s infinite;
}
.loader i:nth-child(2) {
  animation-delay: 0.15s;
}
@keyframes dotBlink {
  0%,
  80%,
  100% {
    opacity: 0.25;
    transform: translateY(0);
  }
  40% {
    opacity: 1;
    transform: translateY(-3px);
  }
}
.verror {
  position: absolute;
  left: 24px;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 9;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 14px;
  border-radius: 14px;
  background: rgba(8, 10, 16, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #fff;
  text-align: center;
}
.verror strong {
  font-size: 12.5px;
}
.verror p {
  margin: 0;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.72);
  line-height: 1.5;
}
.verror__btns {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}
.verror__btns button {
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  color: #fff;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
.vctl {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 12;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 8px;
  color: #fff;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.72), transparent);
}
.vctl__btn {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
  flex: none;
}
.vctl__btn.is-on {
  color: var(--sf-flow-1);
}
.vctl__time {
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.88);
  flex: none;
  min-width: 30px;
  text-align: center;
}
.vprogress {
  position: relative;
  flex: 1;
  height: 18px;
  display: flex;
  align-items: center;
  touch-action: none;
}
.vprogress::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 3px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.25);
}
.vprogress__buffer {
  position: absolute;
  left: 0;
  height: 3px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.4);
}
.vprogress__fill {
  position: absolute;
  left: 0;
  height: 3px;
  border-radius: 3px;
  background: var(--sf-flow-1);
}
.vprogress__fill i {
  position: absolute;
  right: -6px;
  top: 50%;
  width: 12px;
  height: 12px;
  margin-top: -6px;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
}

/* ── Tabs 行 ── */
.tabs {
  flex: none;
  display: flex;
  align-items: center;
  gap: 18px;
  height: 44px;
  padding: 0 14px;
  background: var(--sf-bg);
  border-bottom: 1px solid var(--sf-line);
}
.tabs__item {
  position: relative;
  height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 13.5px;
  font-weight: 550;
  color: var(--sf-text-2);
}
.tabs__item span {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--sf-text-3);
}
.tabs__item.is-on {
  color: var(--sf-flow-1);
  font-weight: 700;
}
.tabs__item.is-on::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 22px;
  height: 3px;
  margin-left: -11px;
  border-radius: 3px;
  background: var(--sf-flow-1);
}
.dm-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 5px 0 11px;
  border-radius: 999px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-2);
  font-size: 11px;
  flex: none;
}
.dm-pill.is-on {
  border-color: var(--sf-flow-1);
  color: var(--sf-flow-1);
}
.dm-pill__ico {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--sf-flow-1);
  color: #fff;
  font-size: 9px;
}
.dm-pill__ico em {
  font-style: normal;
  font-weight: 700;
}
.dm-pill__ico.is-off {
  background: var(--sf-text-3);
}
.dmbar {
  flex: none;
  padding: 8px 12px;
  background: var(--sf-card);
  border-bottom: 1px solid var(--sf-line);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dmbar__field {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 6px 0 12px;
  border-radius: 999px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
}
.dmbar__field:focus-within {
  border-color: var(--sf-flow-1);
}
.dmbar__field input {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  color: var(--sf-text);
  background: transparent;
}
.dmbar__field input::placeholder {
  color: var(--sf-text-3);
}
.dmbar__field button {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
  background: var(--sf-flow-1);
  flex: none;
}
.dmbar__field button:disabled {
  opacity: 0.4;
}
.dmbar__quick {
  display: flex;
  gap: 5px;
  overflow-x: auto;
}
.dmbar__chip {
  flex: none;
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-2);
  font-size: 10px;
}

/* ── 内容滚动区 ── */
.scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}
.scroll--comments {
  display: flex;
  flex-direction: column;
}
.intro-sk {
  padding: 14px;
}
.sk-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}
.sk-avatar {
  width: 42px;
  height: 42px;
  border-radius: 999px;
  flex: none;
}
.sk-pill {
  width: 64px;
  height: 30px;
  border-radius: 999px;
  flex: none;
}
.sk-line {
  height: 10px;
  margin-bottom: 6px;
  border-radius: 6px;
}
.sk-title {
  height: 16px;
  border-radius: 6px;
  margin-bottom: 8px;
}
.sk-meta {
  height: 10px;
  width: 58%;
  border-radius: 6px;
  margin: 12px 0 16px;
}
.sk-actions {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}
.sk-act {
  flex: 1;
  height: 54px;
  border-radius: 12px;
}
.state-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  padding: 40px 20px;
  text-align: center;
  color: var(--sf-text-2);
}
.state-card__icon {
  width: 46px;
  height: 46px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: var(--sf-card-2);
  color: var(--sf-text-3);
}
.state-card strong {
  font-size: 13px;
  color: var(--sf-text);
}
.state-card p {
  margin: 0 0 6px;
  font-size: 11px;
  color: var(--sf-text-3);
}

/* UP 主 */
.up {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px 8px;
}
.up__avatar {
  width: 42px;
  height: 42px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--sf-card-2);
  color: var(--sf-text-2);
  display: grid;
  place-items: center;
  font-size: 15px;
  font-weight: 700;
  flex: none;
  border: 1px solid var(--sf-line);
}
.up__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.up__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  text-align: left;
}
.up__info strong {
  font-size: 13px;
  font-weight: 650;
  color: var(--sf-flow-1);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.up__info span {
  font-size: 10px;
  color: var(--sf-text-3);
}
.follow-btn {
  flex: none;
  height: 32px;
  padding: 0 16px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--sf-flow-1), var(--sf-flow-2));
  color: #fff;
  font-size: 11.5px;
  font-weight: 700;
  box-shadow: 0 8px 18px -8px var(--sf-flow-1);
  transition: transform var(--sf-t-fast);
}
.follow-btn:active {
  transform: scale(0.95);
}
.follow-btn.is-on {
  background: var(--sf-card-2);
  color: var(--sf-text-2);
  border: 1px solid var(--sf-line-2);
  box-shadow: none;
}
.up-card {
  margin: 2px 14px 10px;
  padding: 11px 12px;
  border-radius: 12px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: fadeUp 200ms var(--sf-ease) both;
}
.up-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.up-card__badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  font-weight: 650;
  color: var(--sf-text-2);
}
.up-card__lv {
  font-size: 9px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 4px;
  color: #fff;
  background: linear-gradient(135deg, #ff5b5b, #ff8a3d);
}
.up-card__sign {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.55;
  color: var(--sf-text-2);
  white-space: pre-wrap;
  word-break: break-word;
}
.up-card__stats {
  display: flex;
  gap: 18px;
}
.up-card__stats div {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.up-card__stats strong {
  font-size: 13px;
  font-weight: 700;
}
.up-card__stats span {
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.up-card__search {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  font-size: 10.5px;
  font-weight: 600;
}

/* 标题与简介 */
.head {
  padding: 2px 14px 10px;
}
.head__row {
  display: flex;
  align-items: flex-start;
  gap: 7px;
}
.badge {
  flex: none;
  margin-top: 2px;
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 6px;
  border-radius: 5px;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  font-size: 10px;
  font-weight: 650;
}
.head__title {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--sf-text);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.head__title.is-open {
  display: block;
  -webkit-line-clamp: unset;
  overflow: visible;
}
.head__chev {
  flex: none;
  width: 30px;
  height: 30px;
  margin: -4px -6px 0 0;
  display: grid;
  place-items: center;
  color: var(--sf-text-3);
}
.head__desc {
  max-height: 0;
  overflow: hidden;
  transition: max-height 240ms var(--sf-ease);
}
.head__desc.is-open {
  max-height: 240px;
  overflow-y: auto;
  margin-top: 8px;
}
.head__desc p {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--sf-text-2);
  white-space: pre-wrap;
  word-break: break-word;
}
.parts {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.parts__label {
  font-size: 10.5px;
  color: var(--sf-text-3);
  font-weight: 600;
}
.parts__item {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  padding: 7px 9px;
  border-radius: 8px;
  background: var(--sf-card-2);
  font-size: 11.5px;
  color: var(--sf-text-2);
  text-align: left;
}
.parts__item .num:first-child {
  color: var(--sf-flow-1);
  font-weight: 700;
  flex: none;
}
.parts__item .ellipsis {
  flex: 1;
  min-width: 0;
}
.parts__item.is-on {
  border: 1px solid var(--sf-flow-1);
}
.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
  font-size: 10.5px;
  color: var(--sf-text-3);
}
.meta span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.argue {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 7px;
  padding: 3px 7px;
  border-radius: 6px;
  background: var(--sf-card-2);
  color: var(--sf-text-3);
  font-size: 10px;
}

/* 操作栏 */
.actions {
  display: flex;
  align-items: stretch;
  margin: 2px 14px 12px;
  padding: 10px 4px;
  border-radius: 14px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
}
.act {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  color: var(--sf-text-2);
  padding: 2px 0;
}
.act__ico {
  width: 34px;
  height: 30px;
  display: grid;
  place-items: center;
  transition: transform var(--sf-t-fast) var(--sf-spring);
}
.act:active .act__ico {
  transform: scale(0.88);
}
.act__label {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--sf-text);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.act__sub {
  font-size: 9px;
  color: var(--sf-text-3);
}
.act.is-on {
  color: var(--sf-flow-1);
}
.act.is-on .act__label {
  color: var(--sf-flow-1);
}

/* 合集 */
.season {
  margin: 0 14px 12px;
  border-radius: 12px;
  background: var(--sf-card);
  border: 1px solid var(--sf-line);
  overflow: hidden;
}
.season__head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 11px;
  text-align: left;
}
.season__ico {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  flex: none;
}
.season__text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.season__text strong {
  font-size: 12px;
  font-weight: 650;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.season__text span {
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.season__idx {
  font-size: 10.5px;
  color: var(--sf-text-2);
  flex: none;
}
.season__list {
  border-top: 1px solid var(--sf-line);
  max-height: 210px;
  overflow-y: auto;
  padding: 4px;
}
.ep {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border-radius: 8px;
  text-align: left;
  font-size: 11.5px;
  color: var(--sf-text-2);
}
.ep__idx {
  width: 18px;
  text-align: center;
  color: var(--sf-text-3);
  font-size: 10px;
  flex: none;
}
.ep__title {
  flex: 1;
  min-width: 0;
}
.ep__dur {
  font-size: 9.5px;
  color: var(--sf-text-3);
  flex: none;
}
.ep.is-on {
  background: var(--sf-flow-soft);
  color: var(--sf-flow-1);
  font-weight: 600;
}
.ep.is-on .ep__idx {
  color: var(--sf-flow-1);
}

/* 标签 */
.tags {
  display: flex;
  gap: 6px;
  padding: 0 14px 12px;
  overflow-x: auto;
}
.tag-chip {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 1px;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--sf-card-2);
  border: 1px solid var(--sf-line);
  color: var(--sf-text-2);
  font-size: 10.5px;
}
.tag-chip span {
  color: var(--sf-flow-1);
  font-weight: 700;
}

/* 相关推荐 */
.related {
  padding: 0 14px;
}
.related__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.related__head strong {
  font-size: 13px;
  font-weight: 700;
}
.related__head span {
  font-size: 10px;
}
.related__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.rel {
  display: flex;
  gap: 9px;
  align-items: flex-start;
}
.rel__cover {
  position: relative;
  width: 136px;
  height: 76px;
  border-radius: 8px;
  overflow: hidden;
  background: var(--sf-card-2);
  flex: none;
}
.rel__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.rel__dur {
  position: absolute;
  right: 4px;
  bottom: 4px;
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.68);
  color: #fff;
  font-size: 8.5px;
}
.rel__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.rel__title {
  margin: 0;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--sf-text);
}
.rel__up {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 10px;
  color: var(--sf-text-3);
}
.rel__stats {
  display: flex;
  gap: 8px;
  font-size: 9.5px;
  color: var(--sf-text-3);
}
.rel__stats span {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.rel__more {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  color: var(--sf-text-3);
  flex: none;
}
.related__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 22px 0;
  color: var(--sf-text-3);
  font-size: 11px;
}
.end {
  text-align: center;
  font-size: 10px;
  color: var(--sf-text-3);
  padding: 18px 0 calc(env(safe-area-inset-bottom, 0px) + 22px);
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
</style>
