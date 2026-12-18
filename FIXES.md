# 1.0.1 修复记录

针对「进去黑屏」「设置页无法滑动」两个问题，逐条排查了宿主源码（`PluginWebViewFactory.kt`、
`PluginPageAssetHandler`、`PluginThemeTokens.kt`）与自己的产物，改动如下。

## 一、设置页无法滑动

**根因**：`base.css` 里有一条为视频页写的 `body { overflow: hidden }`。配置页复用了同一份
基础样式，但它自己没有滚动容器，于是内容超出屏幕后完全滚不动。

**修复**：

- `base.css` 新增 `body.sf-scroll`（`overflow-y: auto` + `-webkit-overflow-scrolling: touch`
  + `touch-action: pan-y` + `overscroll-behavior-y: contain`）；
- `config.html` 的 `<body>` 加上 `sf-scroll`，并用内联样式兜底；
- 视频页 / 浮层页不加这个类，避免整页橡皮筋。

验证：Chromium 412×892 下 `window.scrollTo(0, 700)` 后 `scrollY = 684`，可正常滚到底。

## 二、进去黑屏

黑屏可能由四层原因叠加，全部做了处理：

### 1. 首屏渲染被运行时阻塞（最可能）

旧版 `flow.booted` 要等 `state.load` 返回才置 true，启动期只有一个深色遮罩（46px 描边
logo + 11px 小字），在深色背景上几乎看不见 —— 视觉上就是纯黑。若插件运行时进程没起来
（容器缺 Node、宿主冷启动慢），这个状态会一直持续。

**修复**：

- `booted` 初始即为 `true`，UI 第一帧就渲染（顶栏 / 侧栏 / 底部信息 / 空态），数据后到再填；
- `boot()` 用 `withTimeout` 包裹：`context` 2.5s、`state.load` 7s、`feed.channels` 4s；
- 超时不阻塞，改为顶部一条可重试的错误条：「插件运行时没有响应」；
- 错误条出现时通过 `--sf-err-offset` 把 AI 面板整体下移 54px，两者不重叠。

### 2. 取流未完成时视频区是纯黑

旧版 `<video>` 直接铺在舞台上，没有封面兜底：直链过期 / 首帧黑场 / 自动播放被拒时，
用户看到的是一整块黑。

**修复**：

- 舞台增加封面层（`object-fit` 按竖屏 cover / 横屏 contain，带模糊与遮罩）；
- 视频只在 `playing` 事件后才淡入（`opacity 0 → 1`），没真正出画之前显示封面；
- 封面之上加 58px 圆形播放按钮 + 「点击播放 / 正在取流…」；
- 取流失败仍保留原有的错误卡片与「自动跳下一个」。

### 3. 页面脚本异常时没有任何可见反馈

旧版只靠 `#app` 是否为空判断，崩了就是黑屏。

**修复**（`index.html` 内联 + `index.ts`）：

- 内联启动页（纯 CSS，不依赖任何外部样式表），含 logo、进度条、文案；
- 全局 `error` / `unhandledrejection` 监听：脚本 404、语法错误、Promise 拒绝都会
  把错误文本打到启动页上；启动页已移除时则创建 `#sf-fatal` 浮层；
- `app.config.errorHandler` 捕获 Vue 渲染期异常，同样落到可见浮层；
- `#app` 内联 `color:#eef1f8`：即使 `base.css` 加载失败，也不会黑底黑字。

### 4. 兼容性降级

- 页面构建目标从 `es2018` 降到 `['es2017','chrome70','safari12']`；
- 去掉全部 `inset: 0`（23 处）→ 显式 `top/right/bottom/left`（Chrome 87 以下不支持 `inset`）；
- 去掉全部 `color-mix()`（10 处）→ 语义等价的 `var(--color)` / `rgba()`；
- `#app` 从 `height:100%` 改为 `position: fixed` + 四边 0，不再依赖父级高度链；
- `<video>` 的空 `src=""` / `poster=""` 改为 `undefined`（空串会被解析成当前页面 URL）。

### 5. 首屏失败面隔离

`AiHud` 与 9 个面板全部改为 `defineAsyncComponent` 懒加载：任何一个组件出问题，
主界面（舞台 / 顶栏 / 侧栏 / 底栏）仍能渲染，不会整页白/黑。首屏 JS 从 122 KiB 降到
约 60 KiB 起。

## 三、回归验证

| 项 | 结果 |
|---|---|
| `tsc --noEmit` | 0 error |
| 真实 NDJSON 协议跑 `dist/main.js` | `state.load` / `feed.list`（20+100 条）/ `feed.search` / `feed.play`（720P 直链）/ `feed.comments` / `feed.danmaku`（398 条）/ `overlay.state` / `tools.resolveLink` 全部通过 |
| 运行时无响应（`state.load` 永不返回） | 9s 后显示错误条 + 完整 UI + 重试，无黑屏 |
| 设置页滚动 | `scrollY` 0 → 684，可滚到底 |
| 弹幕 | 折叠面板后图层 `top=108px`，16 条轨道在视口内运动 |
| 宿主清单 schema | 0 error |

> 仍未在真机 WebView 上验证的部分：悬浮窗授权、扫码登录回调、Android 低版本 WebView
> 的 CSS 表现。若仍出现异常，启动页/浮层会显示具体错误文本，把那段文字发回来即可定位。

---

# 2.0.0 重构记录

针对反馈的「设置/搜索打不开、只剩模糊」「AI 展开后消失」「进度条不在底部」
「长简介把标题顶到中间」「悬浮窗关不掉 / 没声音」「顶部 UI 挡视野」等问题做了整体重构。

## 一、打不开 / 展开消失的根因：异步组件

1.0.1 为了隔离首屏风险，把 `AiHud` 和 9 个 sheet 改成了 `defineAsyncComponent(() => import(...))`。
真机上动态 import 的 chunk 走 `appassets` 的 `shouldInterceptRequest` 时不可靠，导致：

- 点设置 / 搜索 → 组件加载不出来 → 只剩背景模糊；
- AI 面板点击展开 → 组件未就绪 → 直接消失。

**修复**：全部改回同步静态导入，`defineAsyncComponent` 一处不留；设置与搜索从弹层改成
**独立页面**（底部导航 + 顶部搜索 tab），不再依赖动态加载。

## 二、UI 重构为「底部导航 5 页 + 沉浸播放页」

- 首页（双列卡片流）/ 热门（排行榜）/ 搜索 / 我的 / 设置，`v-show` 切换并保留各自滚动位置
- 播放页覆盖式打开（z-index 60），返回按钮与系统返回键都能回到来源 tab
- 只保留 B 站：删除 `douyin.ts`、`kuaishou.ts`、平台切换、链接解析的平台分支
- 播放页按 B 站布局重排：顶部栏、右侧操作栏、底部信息区、控制行、**进度条移到最后一行**、发弹幕框
- 标题固定两行 clamp；点击展开时 `max-height: 19vh` 内部滚动，不再把标题顶到画面中间

## 三、透明度

- 新增 `顶部栏透明度`（35%–100%）与 `AI 条透明度`（30%–100%）两个设置
- 顶部栏 `opacity` 直接绑定设置；AI 折叠胶囊与展开面板的背景 alpha 用同一个变量换算
- 默认值：顶部 72%、AI 80%；默认不自动隐藏控件（`autoHideChrome: false`），避免"想点进度条先点一下"

## 四、AI 工作台

- 折叠态胶囊 + 展开态面板（会话 chips / 状态 / 粘性任务清单 / 流式正文 / 思考过程 / 输入框）
- 展开时通过 `ui.aiOpen` 让右侧操作栏淡出，避免相互遮挡
- 状态写入 `settings.aiCollapsed`，下次进入保持

## 五、悬浮窗

- 关闭按钮直接调用 `aicode.overlay.close()`，不再先 `invoke('overlay.result')`（之前要等宿主超时）
- 新增声音按钮：用户手势内解除 `muted` 并 `play()`，失败自动回落静音
- 标题条独立底色；拖拽区缩到顶部 150×20，避免和关闭按钮抢触摸

## 六、设置页

- 设置页内部滚动容器改为普通块级（原 flex 列会把分组压扁），`scrollHeight 1342 > clientHeight 817`
- 配置页（configPage）与设置 tab 共用同一个 `SettingsTab` 组件

## 七、测试环境升级

- 用宿主真实的 `aicode.js` 替换自写 mock，只实现 `window.__aicodeBridge`（原生层）
- 页面挂在 `/plugin/` 前缀下，HTML 响应带与宿主一致的 CSP
- 跑通首页 / 播放页 / AI 展开 / 设置 / 我的 / 搜索 / 登录 / 评论 / 悬浮窗 / 配置页 10 张截图，控制台 0 异常

---

# 3.0.0 重构记录

## 一、文字看不清 / 流光设置白屏

- **根因**：`src/pages/index.html` 与 `config.html` 内联样式写了 `#app { color: #eef1f8; }`。
  `base.css` 只在 `html, body` 上写 `color: var(--sf-text)`，而 `#app` 的内联颜色优先级更高，
  所有不显式设置 color 的文字（标题、标签、行文本）在浅色主题下仍是近白色 → 白底白字。
  独立配置页整页看起来就是「白屏」，主页面设置 tab 则是「文字看不清」。
- **修复**：两处都改为 `color: var(--sf-text, #eef1f8); background: var(--sf-bg, #0a0b11);`；
  `base.css` 增加 `#app { color: var(--sf-text); }`；提高浅色/深色次级文字对比度；
  AI 工作台改用固定的亮色令牌（`--ai-text*`），不再跟随浅色主题变成深色字。
- 配置页新增 `withTimeout`、`errorHandler`、全局 `error` 展示、`standalone` 复用，运行时不可用时仍展示默认设置。

## 二、所有弹窗改为页面 View

- 删除 `SheetShell.vue`、`CommentSheet.vue`、`LoginSheet.vue`、`NoteSheet.vue`、`DiagSheet.vue`，以及播放页里的 `more` 底部面板。
- 新增 `ui.pages` 页面栈与 `PageHeader`，全部改为全屏页面：
  `DetailView`、`CommentsPage`、`RepliesPage`、`LoginPage`、`NotePage`、`DiagPage`、`MorePage`、`PlayerView`。
- 全项目移除 `teleport` 弹层与所有 `backdrop-filter`；删除全部动态 `import()`，只保留同步组件，避免真机分包加载失败导致整页空白。

## 三、首页 → 视频详情页（仿 B 站）

- 首页/热门/搜索/历史点击卡片不再直接进播放页，而是 `openDetail(item)` 进入 `DetailView`；详情页「全屏」才进入沉浸播放页。
- `feed.detail` 调 `/x/web-interface/view/detail` 聚合接口（失败回退 `/x/web-interface/view`），返回：
  UP 主卡片（粉丝/投稿/获赞/签名/等级）、标签、相关推荐、合集 `ugc_season`、分P `pages`、`argue_info` 提示、完整简介。
- 详情页布局：16:9 内联播放器（氛围底图、弹幕、进度条、静音、全屏）+ 简介/评论 tab + UP 行 + 标题/简介展开 + 数据行
  + 点赞/不喜欢/投币/收藏/分享 + 合集卡片与剧集列表 + 标签 + 接下来播放列表；相关推荐与合集点击继续压栈，可逐层返回。

## 四、评论区（仿 B 站截图 3）

- `comments()` 改用 WBI 签名接口 `/x/v2/reply/wbi/main`（失败自动回退旧 `/x/v2/reply`），解析：
  等级、大会员、UP 主本人、`up_action.like`（UP主觉得很赞）、置顶、IP 属地、`time_desc`、
  `content.jump_url`（蓝色高亮词）、`content.emote`（表情图）、`content.pictures`（配图）、楼中楼预览 `replies`、游标翻页。
- 新增 `feed.replies` 调 `/x/v2/reply/reply`、`feed.comment.like` 调 `/x/v2/reply/action`，支持发评论的 `root/parent` 回复。
- `CommentPanel` / `CommentItem` / `CommentContent`：热门/最新切换、骨架/空态/错误态、未登录提示与登录 CTA、表情面板、
  回复上下文条、楼中楼预览卡片、回复页 `RepliesPage`。

## 五、悬浮窗协议与交互

- 根因：浮层页面桥 `PluginOverlayBridge` 只支持 `overlay.*` 与 `context`，不支持 `plugin.invoke`；旧 `mini.vue` 调
  `aicode.invoke` 必然报 `unknown method: plugin.invoke`，导致取不到片源、按钮无响应。
- 重写为：页面 `overlay.postMessage({action})` → 插件 `overlay.message` → `host.overlay.postMessage({surface:'mini', payload})`
  → 页面 `overlay.onMessage`；`overlay.open/close/status` 维护开关状态。
- 拖动：原生拖拽条扩大为顶部 26px（右侧避开关闭按钮）+ 握把点；页面内 `pointermove` 调 `overlay.moveBy` 支持整窗拖动。
- 关闭：右上角 26px 独立关闭按钮，直接 `overlay.close()` 并通知进程；视频页控制行与「更多」页新增「悬浮窗 / 关悬浮窗」一键切换。

## 六、其他

- 搜索页接入 `/x/web-interface/search/square` 实时热搜词；补全搜索结果点赞/收藏/评论/分区字段。
- 「每周必看」恢复可用（`popular/series/one`）。
- 默认主色改为 B 站粉，旧设置里的 `flow/dy/ks` 自动迁移到新主色选项；新增「AI 面板高度」设置。
