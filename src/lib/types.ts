/** 运行时与页面共享的数据形状（只放类型，页面可安全 `import type`）。 */

export type Platform = 'bilibili' | 'douyin' | 'kuaishou';

export type ChannelId = string;

export interface FeedItem {
  id: string;
  platform: Platform;
  /** B 站 cid，用于取播放地址；其他平台可空。 */
  cid?: number;
  /** 用于取评论的 oid（B 站是 aid）。 */
  oid?: string;
  title: string;
  desc?: string;
  author: string;
  authorId?: string;
  avatar?: string;
  cover: string;
  duration: number;
  publishedAt?: number;
  stats: {
    view: number;
    like: number;
    comment: number;
    share: number;
    coin?: number;
    fav?: number;
  };
  tags?: string[];
  /** 视频原始页面，用于“在浏览器打开 / 复制链接”。 */
  pageUrl: string;
  /** 竖屏 / 横屏 / 方形，决定舞台的填充方式。 */
  shape?: 'portrait' | 'landscape' | 'square';
  /** 频道来源，用于卡片角标。 */
  channel?: string;
  /** 需要登录才能拿高清时的提示。 */
  qualityHint?: string;
  /** 分区名，例如「手机游戏」。 */
  tname?: string;
  /** 平台提示语，例如「含AI生成内容」。 */
  argue?: string;
  /** 分P 数量。 */
  videos?: number;
}

export interface FeedPage {
  platform: Platform;
  channel: ChannelId;
  items: FeedItem[];
  next: string | null;
  /** 降级说明：接口不可用时告诉用户发生了什么、还能怎么用。 */
  notes: string[];
  fetchedAt: number;
}

export interface PlayInfo {
  url: string;
  quality: number;
  label: string;
  /** 播放地址的过期时间（毫秒时间戳），0 表示未知。 */
  expiresAt: number;
  /** 是否为游客低清。 */
  guest: boolean;
  /** 备用地址（B 站 durl 可能有多段）。 */
  backups?: string[];
}

export interface CommentEmote {
  text: string;
  url: string;
}

export interface CommentItem {
  id: string;
  user: string;
  avatar?: string;
  content: string;
  likes: number;
  replies: number;
  time: number;
  liked?: boolean;
  location?: string;
  /** UP 主点赞过这条评论（「UP主觉得很赞」）。 */
  isUp?: boolean;
  /** 评论者是视频 UP 主本人。 */
  isOwner?: boolean;
  /** 用户等级，例如 6。 */
  level?: number;
  /** 大会员标识。 */
  vip?: boolean;
  /** 置顶评论。 */
  pinned?: boolean;
  /** 高亮词 → 站内链接（来自 content.jump_url）。 */
  jumpUrl?: Record<string, string>;
  /** 表情映射，例如 [doge] → 图片。 */
  emotes?: Record<string, CommentEmote>;
  /** 评论附图。 */
  pictures?: string[];
  /** 平台给的时间文案，例如「6小时前发布」。 */
  timeDesc?: string;
  /** 楼中楼预览（最多 3 条）。 */
  replyPreview?: CommentItem[];
  /** 根评论 ID（楼中楼用）。 */
  rootId?: string;
}

export interface CommentPage {
  items: CommentItem[];
  next: string | null;
  total: number;
  notes: string[];
}

export interface VideoPagePart {
  cid: number;
  page: number;
  part: string;
  duration: number;
}

export interface SeasonEpisode {
  id: string;
  aid: string;
  cid: number;
  title: string;
  cover: string;
  duration: number;
  view: number;
  publishedAt: number;
}

export interface SeasonInfo {
  id: string;
  title: string;
  intro?: string;
  epCount: number;
  episodes: SeasonEpisode[];
  currentIndex: number;
}

export interface UpInfo {
  mid: string;
  name: string;
  avatar?: string;
  sign?: string;
  fans: number;
  archives: number;
  likes: number;
  level?: number;
  following?: boolean;
}

export interface VideoDetail {
  item: FeedItem;
  up: UpInfo | null;
  tags: string[];
  related: FeedItem[];
  season: SeasonInfo | null;
  pages: VideoPagePart[];
  argue: string;
  guest: boolean;
}

export type ThemeMode = 'auto' | 'dark' | 'light';

export interface Settings {
  /* 外观 */
  theme: ThemeMode;
  topOpacity: number;
  aiOpacity: number;
  feedColumns: number;
  accent: string;
  ambientGlow: boolean;
  coverBlur: boolean;
  radiusScale: number;
  fontScale: number;
  reduceMotion: boolean;
  compact: boolean;
  /* 播放 */
  quality: 'auto' | 'low' | 'std' | 'high';
  muted: boolean;
  autoplay: boolean;
  loop: boolean;
  preloadNext: boolean;
  dataSaver: boolean;
  playbackRate: number;
  autoNext: boolean;
  resumeMode: 'always' | 'ask' | 'off';
  keepAwake: boolean;
  /* 手势 */
  gestureSwipe: boolean;
  gestureDoubleTapLike: boolean;
  gestureLongPressSpeed: boolean;
  gestureSideSeek: boolean;
  seekStep: number;
  swipeThreshold: number;
  /* 界面 */
  showProgress: boolean;
  showStats: boolean;
  showClock: boolean;
  showIndex: boolean;
  captionLines: number;
  captionSize: number;
  autoHideChrome: boolean;
  chromeDelay: number;
  railStyle: 'pill' | 'ghost';
  /* AI HUD */
  aiHud: boolean;
  aiPanelHeight: number;
  aiPanelOpacity: number;
  aiPanelBlur: boolean;
  aiPosition: 'top' | 'bottom';
  aiShowTodo: boolean;
  aiShowApprovals: boolean;
  aiShowReasoning: boolean;
  aiStreamSpeed: 'slow' | 'normal' | 'fast' | 'instant';
  aiPollMs: number;
  aiAutoFocus: boolean;
  aiNotifyDone: boolean;
  aiDockCollapsed: boolean;
  aiCollapsed: boolean;
  /* 数据 */
  diagEnabled: boolean;
  historyLimit: number;
  commentPageSize: number;
  commentSort: 'hot' | 'new';
  onboarded: boolean;
  lastChannel: string;
}

export interface HistoryEntry {
  id: string;
  platform: Platform;
  title: string;
  cover: string;
  author: string;
  at: number;
  position: number;
  duration: number;
}

export interface ResumeState {
  platform: Platform;
  channel: string;
  item: FeedItem;
  index: number;
  position: number;
  at: number;
}

export interface PlatformStats {
  watched: number;
  seconds: number;
  likes: number;
  favs: number;
  comments: number;
  opened: number;
}

export interface NoteEntry {
  id: string;
  platform: Platform;
  videoId: string;
  title: string;
  text: string;
  at: number;
  position: number;
}

export interface PersistedState {
  version: number;
  settings: Settings;
  resume: ResumeState | null;
  history: HistoryEntry[];
  stats: Record<Platform, PlatformStats>;
  notes: NoteEntry[];
}

export interface AuthStatus {
  platform: Platform;
  loggedIn: boolean;
  name?: string;
  avatar?: string;
  mid?: string;
  /** Cookie 里存在的关键字段数量，用于给用户一个“已配置”的直观信号。 */
  cookieKeys: number;
  expiresHint?: string;
}

export interface QrSession {
  platform: Platform;
  key: string;
  url: string;
  state: 'waiting' | 'scanned' | 'confirmed' | 'expired';
  message: string;
}
