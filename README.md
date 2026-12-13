<div align="center">
  <h1>哈基家族 · Google Antigravity 开源六件套</h1>
  <p>专治 AI 失忆、上下文聊爆、换机重配麻烦与追更漏看 · 零第三方依赖 · 免装 Node.js 开箱直装</p>
  <p>
    <img src="https://img.shields.io/badge/plugins-6%20open%20source-2563eb?style=flat-square" alt="plugins" />
    <img src="https://img.shields.io/badge/runtime-zero%20deps-16a34a?style=flat-square" alt="zero-deps" />
    <img src="https://img.shields.io/badge/AGY%20Market-Track%201%20Listed-0ea5a4?style=flat-square" alt="agy-market" />
    <img src="https://img.shields.io/badge/license-MIT-4f5869?style=flat-square" alt="license" />
  </p>
  <a href="./showcase/haji-family-showcase.mp4">
    <img src="./showcase/haji-family-showcase.gif" alt="哈基家族 Antigravity 开源六件套全家福宣传动图" width="840" />
  </a>
  <p>
    🎬 <a href="./showcase/haji-family-showcase.mp4">下载 / 查看 1080p 高清宣传片（MP4 · 18s）</a> ·
    🎨 <a href="./DESIGN.md">查看家族统一设计契约（DESIGN.md）</a> ·
    🧩 <a href="./video-studio/README.md">Remotion 视频源码工程</a>
  </p>
</div>

---

## 六件套解决什么问题？（大白话导航）

每款插件均可**单独安装、零侵入使用**；组合装齐后按需自动联动，同时尽量少占平时对话上下文额度：

| 序号 | 插件 | 版本 | 专治什么痛点？ | 核心亮点 | 开源仓库 |
| :---: | :--- | :---: | :--- | :--- | :--- |
| 1 | **哈基秘书**<br>`agy-memory` | `v0.9.1` | **防 AI 失忆** | 开新窗口自动带出偏好、进度和踩坑；零依赖轻桥面板瘦身至 94 KB；L3 `works/` 超 7 天透明无损压缩、一次性审计子会话过滤、多机双向原话云同步与借机零外流隔离 | [`cishengfu/agy-memory`](https://github.com/cishengfu/agy-memory) |
| 2 | **哈基随笔**<br>`agy-scratchpad` | `v0.2.5` | **灵感备忘不打断** | 平时 0 Hook + MCP 全面懒加载零常驻开销；零依赖轻桥面板瘦身至 61 KB；无锁指纹短路轮询、归档分页、关联记忆失效轻提示与影子「小抄」隐身 | [`cishengfu/agy-scratchpad`](https://github.com/cishengfu/agy-scratchpad) |
| 3 | **哈基信使**<br>`agy-pulse` | `v0.4.3` | **零 Token 免费盯盘** | 后台自己巡检 GitHub / RSS / B 站收藏夹 / 本地仓库；零依赖轻桥面板瘦身至 105 KB；未读缓存加速、按月冷归档、直聊最新模型预设与仅限本轮轻声报信 | [`cishengfu/agy-pulse`](https://github.com/cishengfu/agy-pulse) |
| 4 | **哈基哨兵**<br>`agy-ctx-guard` | `v1.1.1` | **防对话聊爆变笨** | 独立左侧栏四档水位哨戒与只读 SQLite 多会话收件箱；零依赖轻桥面板瘦身至 65 KB；绿灯热路径零同步刷盘、多会话隔离与全家族审计（纳入全局 MCP 与面板体积提醒） | [`cishengfu/agy-ctx-guard`](https://github.com/cishengfu/agy-ctx-guard) |
| 5 | **随身哈基米**<br>`agy-pocket` | `v0.4.1` | **U 盘随身带 & 借机清痕** | AES-256-GCM 离线自给随身转生（永久换机解绑 U 盘 Node、`node/rclone/git` 三态体检、客户端偏好白名单）；零依赖轻桥面板瘦身至 78 KB；强排 `.guest-mode.json` 与高频噪音过滤 | [`cishengfu/agy-pocket`](https://github.com/cishengfu/agy-pocket) |
| 6 | **哈基的远视主义**<br>`farsight` | `v0.1.4` | **防写死返工 & 瞎堆架构** | 常驻规则精炼至 492 字符（降噪 41%）；动工前先对齐终局再切最小一步；低成本留扩展位；增量复核旧上限；排障与改动约束必溯源全链路 | [`cishengfu/farsight`](https://github.com/cishengfu/farsight) |

---

## 不用自己配 Node.js · 开箱即装

六大开源仓全部已完成 **免装 Node.js 自安装升级**，即使本机未独立安装 Node.js，也能直接复用 Antigravity 内置 `agy-node` 一键装好：

- **Windows 用户**：克隆任意仓库后，直接双击或运行仓库根目录下的 `install.bat`；
- **AI 助手一键代装**：直接把仓库里的 `INSTALL_AGENT.md` 丢给 Antigravity，让 AI 按步骤替你装好；
- **AGY Market 插件市场**：已全部通过 `azwosile/agy-market-catalog` 官方校验（`check-submission.mjs` 6/6 `APPROVED`）并正式合入上架（[#24](https://github.com/azwosile/agy-market-catalog/pull/24) · [#25](https://github.com/azwosile/agy-market-catalog/pull/25) `MERGED`），后续随 GitHub Release 每 30 分钟自动同步新版。

---

## 本仓库内容说明

- [`showcase/`](./showcase)：成品宣传视频（1080p MP4）与轻量动图（GIF）。
- [`DESIGN.md`](./DESIGN.md)：遵循 Google Labs `design-md` 规范提炼的家族视觉设计契约（Calm Tactile Workbench 明暗双主题、三层顶栏规范、360px/1120px 双断点、去 AI 味硬禁令）。
- [`STITCH_MCP_GUIDE.md`](./STITCH_MCP_GUIDE.md)：Google Stitch MCP 按需接入指南（脱敏占位符示范，平时 0 常驻开销）。
- [`video-studio/`](./video-studio)：基于 Remotion 的数据驱动视频源码工程，修改 `video-studio/src/data/showcase.json` 即可重新出片或使用 `SinglePluginDemo` 导出单插件短片。
