# 流光 · ShortFlow

把短视频搬进 AiCode：**全屏竖屏信息流 + 顶部 AI 工作台**。
视频在下面，AI 在上面——它想什么、做到哪一步、要不要你批一下，都不用切屏。

![主界面](docs/screenshots/main.png)

## 为什么是「视频 + AI」而不是又一个播放器

写代码时想刷两条视频，切 App 会打断心流；AI 跑长任务时，你又想知道它卡在哪。
流光的做法是把两件事放进同一个屏幕，并且互相让位：

- AI 面板默认可折叠、可拖高度、可调不透明度，收起后只剩一条 42px 的胶囊；
- 面板展开时侧栏自动淡出，不抢视频的视线；
- 面板里能直接追加要求、停止运行、允许/拒绝工具调用——不用回到聊天页。

## 平台能力（真实状态，不吹）

| 平台 | 信息流 | 搜索 | 评论 | 弹幕 | 点赞/收藏/投币 | 登录 |
|---|---|---|---|---|---|---|
| B 站 | ✅ 热门 / 排行榜 / 每周必看 | ✅ | ✅ | ✅ | ✅（需登录） | ✅ 扫码 + Cookie |
| 抖音 | ⚠️ 热榜接口需 `a_bogus` 签名，失败会给出可操作提示 | — | — | — | — | ✅ Cookie |
| 快手 | ⚠️ 需 `__NS_sig3` 签名 | — | — | — | — | ✅ Cookie |

抖音 / 快手走的是**分享链接解析**：在 App 里「分享 → 复制链接」，回流光粘贴即可播放。
这条路不依赖签名，实测稳定；信息流接口拿不到时，插件不会假装成功，而是把原因和替代方案写在卡片上。

## 功能清单（60+）

**播放**
全屏竖屏信息流 · 上下滑 / 滚轮 / 键盘切换 · 静音起播 · 断点续播（退出即存） · 进度条拖拽 · 缓冲进度 ·
5 档倍速 · 单曲循环 · 播完自动下一个 · 预加载 · 省流模式 · 4 档画质 · 直链过期自动重取 · 取流失败自动跳过

**手势**
上滑下一个 · 下滑上一个（带阻尼回弹） · 双击点赞（心形爆闪） · 长按 2× 快进 · 两侧点击快退/快进 · 点按暂停

**内容**
B 站热门 / 排行 / 每周必看 · B 站全站搜索 · 评论列表（热门/最新） · 发评论 · 点赞 · 投币 · 收藏 ·
弹幕（颜色、5 轨道、随播放进度） · 频道下拉 · 平台切换

**AI 工作台**
多会话 chips · 状态机（思考 / 写正文 / 调工具 / 完成 / 失败） · 流式打字机 4 档 · 粘性任务清单（进度环 + 当前项） ·
思考过程展开 · 工具审批（允许本次 / 拒绝） · 追加指令 · 4 个快捷指令 · 停止运行 · 打开会话 ·
面板高度拖拽 · 不透明度 · 顶部/底部 · 轮询间隔 · 自动展开与记住折叠

**登录与隐私**
B 站官方 passport 扫码（10 秒） · Cookie 粘贴（自动清洗 `Cookie:` 前缀 / JSON 形式） · 剪贴板一键读取 ·
Cookie 校验 · 退出登录 · 全部走 Android Keystore

**系统与数据**
悬浮窗（显示在其他应用上层，小窗带 上一个/刷新/下一个） · 保存视频到 `Downloads/shortflow/` · 复制分享链接 ·
浏览器打开原页 · 观看记录 · 统计 · 带时间戳的笔记 · 网络诊断台 · 清空记录 · 导出配置

**AI 可调用的 4 个工具**
`resolve_link`（解析链接拿标题/作者/时长/直链） · `save_video`（下载到工作区） ·
`watch_stats`（看观看记录与统计） · `note_add`（给当前视频记笔记），另附 1 个 skill 与 1 个策划子代理。

**界面**
深浅色跟随宿主 · 4 套主色 · 圆角/字号缩放 · 减少动效 · 毛玻璃开关 · 侧栏样式 · 弹幕字号 ·
标题行数 · 控件自动隐藏 · 沉浸模式 · 50+ 手绘 SVG 图标（无图标库）

## 安装

### 方式一：侧载（开发调试）

```bash
# 1. 把本目录拷进容器
cp -r aicode-shortflow ~/.aicode/plugin-dev/shortflow
cd ~/.aicode/plugin-dev/shortflow

# 2. 必须用 Node 22，且不要在 sdcardfs 里装依赖
cp -r . /tmp/shortflow-build && cd /tmp/shortflow-build
export PATH=/opt/node22/bin:$PATH
npm install --no-audit --no-fund
node build.mjs --minify
cp -r dist ~/.aicode/plugin-dev/shortflow/

# 3. AiCode → 设置 → 插件 → 右上角设置 → 开启「开发者侧载」
#    设置 → 插件 → 开发中 → 安装 → 启用
```

### 方式二：装 zip

`losting886.shortflow_1.0.1.zip` 的根目录就是 `plugin.json`，可直接在插件页选择安装。

## 构建

```bash
export PATH=/opt/node22/bin:$PATH
npx tsc --noEmit -p tsconfig.json   # 类型检查
node build.mjs --minify             # 运行时 → dist/main.js；页面 → dist/pages/
node package.mjs                    # 产出 {id}_{version}.zip
```

## 目录结构

```
src/
├─ index.ts                 # 清 IPC 环境变量 + 注册 handler
├─ lib/                     # http（UA/Referer/诊断）、store（落盘 + Keystore）、overlay 队列
├─ platforms/               # bilibili / douyin / kuaishou 适配器
├─ handlers/                # feed / auth / state / overlay / tools
└─ pages/
   ├─ index.vue             # 主界面（舞台 + 顶栏 + AI HUD + 侧栏 + 底部信息）
   ├─ mini.vue              # 系统浮层小窗
   ├─ config.vue            # 插件设置页
   ├─ components/           # 16 个 SFC
   ├─ lib/                  # 页面 store、AI 轮询、图标表
   └─ styles/base.css       # 设计令牌与基础组件
```

## 四条踩坑记录（都已在代码里修掉）

1. **弹幕接口恒返回 raw deflate**，宿主的 `http.request` 只做 UTF-8 解码，拿回来就是乱码。
   所以弹幕走 `host.bash` + `curl --compressed` 解压后再读文本；容器里没有 curl 时给出明确提示。
2. **B 站图床按 Referer 拦截**，任何非 bilibili.com 的来源都返回 403（本机 WebView 也一样）。
   三个页面统一加了 `<meta name="referrer" content="no-referrer">`。
3. **`x/web-interface/view` 缺 `buvid3` 直接 412**。插件首次运行会生成稳定的 buvid3 存到 `data://device.json`，
   之后所有 B 站请求自动带上。
4. **UDS 通道会让所有 `hostCall` 失败**（宿主构造 transport 时没绑二进制回调）。
   `src/lib/env.ts` 在 `definePlugin` 之前清掉 `AICODE_IPC_SOCKET` / `AICODE_IPC_TOKEN`，SDK 退回 NDJSON。

另外两条是设计约束而不是 bug：WebView 默认要求用户手势才能带声音播放，所以起播一律静音；
付费/大会员作品在 html5 取流接口上返回 -404，信息流里已按 `rights.pay` 过滤。

## 验证记录

- `tsc --noEmit`：0 error。
- 用真实 NDJSON 协议驱动 `dist/main.js`（mock 宿主侧 fs / secrets / http / bash）跑通：
  `state.load`、`feed.list`（热门 20 条 / 排行 100 条）、`feed.search`（20 条）、`feed.play`（拿到 720P 直链）、
  `feed.comments`、`feed.danmaku`（500 条）、`feed.progress`、`overlay.state`、`tools.resolveLink`、`diag.list`。
  未登录的点赞返回 `NEED_LOGIN`、抖音热榜返回 `DY_SIGNED` 并带提示——都是预期行为。
- 页面用 Chromium + 真实宿主资源（`vue.global.prod.js`、`aicode-ui-vue.js`、`ui.css`）做 412×892 设备模拟截图，
  控制台无异常；截图见 `docs/screenshots/`。

## 隐私

- Cookie 只写 `host.secrets`（Android Keystore），不进配置文件、不进日志。
- 观看记录 / 断点 / 笔记写插件私有目录 `data://state.json`，卸载即清。
- 没有任何自建服务器：所有请求直连平台官方接口。

## 1.0.1 修了什么

黑屏与设置页不能滚动两个问题的根因和改动，见 [FIXES.md](FIXES.md)。

## 已知限制

- 抖音 / 快手信息流需要签名，插件不伪造签名；请用链接解析，或等平台开放接口。
- 视频直链约 25 分钟过期，过期后在「更多 → 刷新取流」重新获取。
- 弹幕依赖容器内的 `curl`；缺失时弹幕关闭并提示，不影响播放。
- 悬浮窗需要系统「显示在其他应用上层」权限，首次创建会弹授权。
