# 流光 · ShortFlow 3.0

> 作者 QQ：**3962769069**

把 **B 站** 搬进 AiCode：仿 B 站的底部五页导航、完整视频详情页、B 站风格评论区、沉浸式竖屏播放页，
以及播放页顶部可折叠的 **AI 工作台**。所有弹窗都改成了独立页面，不再有弹窗遮挡、背景模糊消失的问题。

| 首页 | 详情页（简介） | 详情页（评论） |
|---|---|---|
| ![home](docs/screenshots/main.png) | ![detail](docs/screenshots/detail.png) | ![comments](docs/screenshots/comments.png) |

| 浅色详情 | AI 工作台 | 悬浮窗 |
|---|---|---|
| ![detail-light](docs/screenshots/detail-light.png) | ![ai](docs/screenshots/ai.png) | ![mini](docs/screenshots/mini.png) |

## 页面结构（全部是页面，不是弹窗）

底部导航：**首页 / 热门 / 搜索 / 我的 / 设置**。
点首页、热门、搜索、历史里的任意视频 → **视频详情页** → 可点「全屏」进入沉浸播放页。

- **详情页（仿 B 站）**
  - 顶部 16:9 内联播放器：封面氛围底图、弹幕层、播放/暂停、进度条拖拽、静音、全屏、暗色渐变控制条
  - 「简介 / 评论」切换行 + 右侧「点我发弹幕」胶囊；点开是内联弹幕输入框与快捷弹幕词
  - UP 主行：头像、昵称（主题色）、粉丝 / 视频数、`+ 关注`；点开 UP 卡片看签名、等级、获赞
  - 标题：分区标签 + 两行截断 + 展开箭头；展开后显示完整简介、分P 列表（多 P 视频）
  - 数据行：播放、弹幕、发布时间、正在看人数；`含AI生成内容` 等平台提示
  - 操作栏：点赞 / 不喜欢 / 投币 / 收藏 / 分享（带计数，点赞收藏投币关注可登录后真实生效）
  - 合集卡片：`合集 · 食物驯化`、当前第 3/13 集；展开可切换剧集
  - 标签：横向滚动 `#标签`，点击直达搜索
  - 接下来播放：封面 + 时长 + 标题 + UP 主 + 播放/弹幕数，点击直接进入下一个详情页（压栈，可逐层返回）
- **评论区（仿 B 站）**
  - 热门评论 / 最新评论，右侧「按热度 / 按最新」切换
  - 头像、昵称、LV 等级、大会员、UP 标识、置顶标识
  - 正文支持高亮蓝色跳转词（来自 `content.jump_url`）、B 站表情图片（`content.emote`）、评论配图
  - 时间 / IP 属地 / 回复；右侧点赞（可真实点赞）、踩、更多（回复 / 复制）
  - 「UP主觉得很赞」标签；楼中楼预览卡片（最多 3 条），底部「UP主等人 共 N 条回复 >」进入**回复页**
  - 底部输入框 + 表情面板 + 发送；未登录点输入框直接进入登录页
  - 未登录时 B 站只返回部分精选评论，页面会显示提示和「登录后查看全部 N 条评论」入口
- **独立页面**：登录（扫码 / Cookie）、我的笔记、网络诊断、播放设置与更多（画质 / 倍速 / 悬浮窗开关 / 保存 / 复制 / 浏览器打开 / 记笔记 / 循环 / 自动连播 / 跳到 UP 主）、评论页、回复页
- **沉浸播放页**：保留上下滑切换、双击点赞、长按 2×、两侧快进退；顶部 AI 胶囊、右侧操作栏、底部作者/标题/控制行/发弹幕/进度条；底部控制行里的「悬浮窗」点一下打开，再点一下关闭
- **我的 / 设置**：账号卡、统计、继续观看、观看记录、笔记入口、设置（外观 / 播放 / 手势 / 弹幕与评论 / 数据与诊断）

## 从 B 站接口实际取到的内容

| 接口 | 用途 | 本地 UI |
|---|---|---|
| `/x/web-interface/popular` | 推荐流（20 条/页，翻页） | 首页双列卡片 |
| `/x/web-interface/ranking/v2` | 排行榜 100 条 | 热门页 |
| `/x/web-interface/popular/series/one` | 每周必看 | 首页「每周必看」频道 |
| `/x/web-interface/search/type` | 视频搜索（标题/作者/播放/点赞/收藏/评论/分区/标签） | 搜索页结果 |
| `/x/web-interface/search/square` | 实时热搜词 | 搜索页「大家都在搜」 |
| `/x/web-interface/view/detail` | **聚合详情**：`View` 基础信息、`Card` UP 主卡片（粉丝/投稿/获赞/签名/等级）、`Tags` 标签、`Related` 相关推荐 | 详情页全部内容 |
| `View.ugc_season` | 合集 / 系列与每集信息 | 合集卡片 + 剧集列表 |
| `View.pages` | 分P 列表 | 多 P 视频分P 列表 |
| `View.argue_info` | 「含AI生成内容」等提示 | 标题下方提示条 |
| `/x/web-interface/view` | 播放前补 `cid` / `aid`；链接解析 | 播放、搜索结果的详情补全 |
| `/x/player/playurl` | html5 单文件 mp4 直链（游客 480P / 登录 720P） | 内联播放器 / 沉浸播放页 / 悬浮窗 |
| `/x/v2/reply/wbi/main`（WBI 签名 + 旧接口回退） | 评论：内容、`jump_url` 高亮、表情、配图、等级、大会员、IP 属地、时间、点赞、`up_action.like`、置顶、楼中楼预览、翻页游标 | 评论区全部元素 |
| `/x/v2/reply/reply` | 楼中楼回复列表与翻页 | 回复页 |
| `/x/v2/reply/action` | 评论点赞 / 取消 | 评论点赞按钮 |
| `comment.bilibili.com/{cid}.xml` | 弹幕 XML（容器 curl 解压） | 详情播放器与沉浸播放页弹幕层 |
| `/x/v2/dm/post`、`/x/v2/reply/add`、`/x/web-interface/archive/like`、`/x/web-interface/coin/add`、`/x/v3/fav/resource/deal`、`/x/relation/modify` | 发弹幕、发评论 / 回复、点赞、投币、收藏、关注 | 详情页 / 评论 / 播放页互动 |
| `passport.bilibili.com` 扫码登录 | 二维码生成与轮询 | 登录页 |

## 文字颜色与设置页白屏修复

- 根因：`index.html` / `config.html` 的内联样式写了 `#app { color: #eef1f8 }`，优先级高于 `base.css` 的 `body { color: var(--sf-text) }`。
  浅色主题下背景变白，但绝大多数继承文字仍是近白色，于是「文字看不清」；独立配置页（流光设置）整页看起来就是白屏。
- 修复：内联颜色改为 `var(--sf-text, #eef1f8)`，背景改为 `var(--sf-bg, #0a0b11)`；`applyTheme` 统一维护 `data-mode` / 主色 / 字号 / 圆角。
- 同时把浅色主题的次级文字从半透明黑改为实色 `#46526a` / `#6f7b8f`，深色次级文字提高到 0.76 / 0.54 不透明度；
  AI 工作台固定使用深色玻璃上的高对比亮色令牌（不再受浅色主题 `--sf-text` 影响）。
- 配置页补了超时降级、全局错误展示与 `standalone` 复用，即使运行时无响应也会先渲染默认设置并显示错误原因。

## 弹窗导致的模糊 / 空白问题

- 旧版使用 `teleport` + `backdrop-filter: blur(...)` 的底部弹层（`SheetShell`），在部分 WebView/GPU 组合下整个 WebView 会被模糊清空。
- 现在：**删除 SheetShell 与全部 sheet**（评论、登录、笔记、诊断、更多）；全部改成 `ui.pages` 页面栈里的全屏页面；
  全项目 **0 处 `backdrop-filter`**、0 处动态 `import()` 分包；只用同步组件，任何一块出错也不会整页空白。

## 悬浮窗修复

- 根因：浮层页面的宿主桥只有 `overlay.*` 最小能力，**没有 `plugin.invoke`**；旧版 `mini.vue` 调 `aicode.invoke('overlay.state')` 直接报
  `unknown method: plugin.invoke`，导致浮层取不到数据、按钮无效。
- 现在：浮层页面只使用 `overlay.postMessage / overlay.onMessage / overlay.close / overlay.setDragRegion / overlay.moveBy`；
  插件进程实现 `overlay.message`，通过 `host.overlay.postMessage({ surface: 'mini' })` 主动推送 `{type:'state', item, play, index, total, error}`；
  `overlay.open / close / status` 记录开关状态。
- 拖动：顶部 26px 原生拖拽条（右侧给关闭按钮留位）+ 页面内整窗 `pointermove → overlay.moveBy` 双保险；顶部有握把点提示。
- 按钮：4 个 29px 控制按钮（上一个 / 声音 / 刷新 / 下一个）+ 右上角 26px 关闭按钮，关闭直接调 `overlay.close()` 并通知进程标记已关闭。
- 视频页底部控制行 / 详情页「更多」提供「悬浮窗 / 关悬浮窗」一键切换，状态与浮层真实开关同步。

## 构建与打包

```bash
export PATH=/opt/node22/bin:$PATH
npm install --no-audit --no-fund
npx tsc --noEmit -p tsconfig.json
node build.mjs --minify
node package.mjs        # 产出 losting886.shortflow_3.0.0.zip
```

## 目录

```
src/
├─ index.ts / lib/{env,http,store,defaults,overlay,types,util}.ts
├─ platforms/{index,bilibili}.ts        # view/detail、WBI 评论、楼中楼、热搜、每周必看
├─ handlers/{feed,auth,state,overlay,tools,index}.ts
└─ pages/
   ├─ index.vue / config.vue / mini.vue
   ├─ components/
   │  ├─ HomeTab / HotTab / SearchTab / MeTab / SettingsTab
   │  ├─ DetailView / PlayerView / AiDock / DanmakuLayer
   │  ├─ CommentPanel / CommentItem / CommentContent / CommentsPage / RepliesPage
   │  ├─ LoginPage / NotePage / DiagPage / MorePage / PageHeader
   │  └─ AppNav / ToastHost / Icon
   ├─ lib/{state,ai,bridge,icons}.ts
   └─ styles/base.css
```

## 验证方式

测试环境 `/tmp/harness2` 使用**宿主真实资源**（`aicode.js`、`aicode-ui-vue.js`、`ui.css`、`vue.global.prod.js`），页面挂在 `/plugin/` 前缀下、
CSP 与 `PluginWebViewFactory.kt` 一致，只替换 `window.__aicodeBridge` 原生层。页面挂在 412×892 设备模拟下逐页截图，控制台无异常。

- `tsc --noEmit` 0 error；`plugin.json` 过宿主 schema 0 error
- 真实 NDJSON 驱动 `dist/main.js`：`feed.list`（推荐/排行/每周）、`feed.detail`（UP/标签/相关/合集 13 集/`含AI生成内容`）、
  `feed.play`（720P 直链）、`feed.comments`（WBI 热门/最新、楼中楼预览、跳转词）、`feed.replies`（20 条）、`feed.danmaku`（500 条）、
  `feed.hotwords`、`overlay.open/status/message/close` 全部通过
- 交互验证：首页卡片点击进详情、详情弹幕层生成、播放页悬浮窗按钮切换为「关悬浮窗」、浮层「下一个」1/6 → 2/6、配置页浅色可滚动且文字为深色

## 已知限制

- 只支持 B 站；直链约 25 分钟过期，过期后在详情页/播放页重试即可。
- 未登录时 B 站评论接口只返回少量精选评论与部分回复；登录后会加载完整评论。
- 弹幕依赖容器内 `curl`；发弹幕 / 发评论 / 点赞 / 投币 / 收藏 / 关注 / 评论点赞需要登录。
- 悬浮窗需要系统「显示在其他应用上层」权限。
