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
