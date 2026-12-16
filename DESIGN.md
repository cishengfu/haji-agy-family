# 哈基家族 · Antigravity 插件统一设计契约（DESIGN.md）

> 遵循 Google Labs `DESIGN.md` 规范沉淀，作为哈基家族实体侧边栏面板（`agy-memory`、`agy-scratchpad`、`agy-pulse`、`agy-ctx-guard`、`agy-pocket`、`agy-engineer`、`agy-teacher`、`agy-porter`）及后续 Stitch / Coding Agent / 宣传视频工程的唯一视觉契约。

---

## 1. Visual Theme & Atmosphere（视觉主题与气质）

- **核心气质**：**Calm Tactile Workbench（克制的桌面工程师工作台 × 温润毛绒白猫陪伴感）**。
- **设计哲学**：
  - 面板是高频使用的工具而非营销落地页，界面应像精密的桌面 IDE 侧边栏一样安静、高信噪比、边界清晰。
  - 明暗双主题均优先映射 Antigravity MCP App 宿主 CSS 变量（`--color-background-*` / `--color-text-*` / `--color-border-*` / `--color-ring-info`），与宿主侧边栏无缝融为一体。
  - 「哈基味」克制地集中在毛绒简笔白猫徽章与轻快语义反馈中，绝不用花哨装饰干扰文字阅读。
- **去 AI 味硬禁令（Anti-AI-Slop Rules）**：
  - 严禁大面积紫粉 / 青紫霓虹渐变背景、发光描边或炫光按钮。
  - 严禁浮夸多层毛玻璃（heavy `backdrop-filter`）与浓重弥散投影。
  - 严禁空洞营销大字 Hero 卡片或无实质数据支撑的假仪表盘装饰条。

---

## 2. Color Palette & Roles（色彩体系与职责）

### 2.1 宿主自适应语义色板（Light / Dark）

| Token | 宿主映射优先 | Light 默认值 | Dark 默认值 | 职责说明 |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-1` | `--color-background-primary` | `#f7f8fa` | `#12151c` | 画布底色 / 页面最底层背景 |
| `--bg-2` | `--color-background-secondary` | `#ffffff` | `#1a1f29` | 卡片、抽屉、输入框与工作面板表面 |
| `--bg-3` | `--color-background-tertiary` | `#eef1f5` | `#232a37` | 胶囊标签底、次级按钮、悬停态与输入槽 |
| `--fg-1` | `--color-text-primary` | `#171b24` | `#eef2f8` | 一级标题、主正文、强对比图标 |
| `--fg-2` | `--color-text-secondary` | `#4f5869` | `#b2bccd` | 副标题、次级说明、卡片摘要 |
| `--fg-3` | `--color-text-tertiary` | `#7b8496` | `#7f8ca1` | 胶囊元信息、时间戳、占位符、分隔符 |
| `--bd-1` | `--color-border-primary` | `#d7dde8` | `#2d3646` | 交互控件描边、主分割线、卡片聚焦边框 |
| `--bd-2` | `--color-border-secondary` | `#e7ebf2` | `#232b39` | 卡片默认 1px 发丝边框、顶栏与标签栏底线 |
| `--accent` | `--color-ring-info` | `#2563eb` | `#60a5fa` | 主行动按钮、当前选中态、聚焦环、核心链接 |
| `--accent-soft` | - | `rgba(37, 99, 235, 0.12)` | `rgba(96, 165, 250, 0.16)` | 选中胶囊、激活标签柔底 |
| `--ok` / `--ok-bg` | `--color-text-success` | `#15803d` / `rgba(21, 128, 61, 0.12)` | `#4ade80` / `rgba(74, 222, 128, 0.14)` | 全绿通过、已同步、正常状态 |
| `--warn` / `--warn-bg` | `--color-text-warning` | `#b45309` / `rgba(180, 83, 9, 0.12)` | `#fbbf24` / `rgba(251, 191, 36, 0.14)` | 预警提醒、非阻塞提示、待确认态 |
| `--danger` / `--danger-bg` | `--color-text-danger` | `#b91c1c` / `rgba(185, 28, 28, 0.12)` | `#f87171` / `rgba(248, 113, 113, 0.15)` | 阻断错误、红线告警、危险操作 |

> **现网差异备忘（留待下次 UI 发版统一）**：当前 `agy-pulse/ui/src/styles.css` 在 Light 模式下 `--danger-bg` 为 `rgba(185, 28, 113, 0.12)`，其余三面板为 `rgba(185, 28, 28, 0.12)`；后续 UI 小版本更新时统一收口为 `rgba(185, 28, 28, 0.12)`。

### 2.2 家族白猫徽章柔和点缀色（仅限图标徽章 / 演示视频高亮）

> 严格禁止将以下点缀色大面积铺作面板背景或喧宾夺主取代 `--accent`：

| 插件目录 | 中文名 | 点缀色名 | 推荐 Hex | 意象来源 |
| :--- | :--- | :--- | :--- | :--- |
| `agy-memory` | 哈基秘书 | 笔记本霁蓝 | `#4a7ce0` | 记忆笔记本猫咪贴纸 |
| `agy-scratchpad` | 哈基随笔 | 暖杏灵感金 | `#d98a2b` | 毛茸茸猫咪灵感笔记图标 |
| `agy-pulse` | 哈基信使 | 脉冲青碧 | `#0ea5a4` | 白色信使猫与脉冲信封 |
| `agy-ctx-guard` | 哈基哨兵 | 望远守卫翠 | `#16a34a` | 歪戴守卫翠绿哨兵大檐帽抱绿黄红三段水位警戒表盘（配暖黄感叹号）的正编白猫 |
| `agy-pocket` | 随身哈基米 | 奶茶琥珀棕 | `#c07840` | 奶茶口袋里的 U 盘猫咪 |
| `farsight` | 哈基的远视主义 | 远景钢靛蓝 | `#6366f1` | 仰望星空的小望远镜白猫 |
| `agy-engineer` | 哈基工程师 | 赤陶工坊红 | `#c84b31` | 戴工程安全帽与卷起蓝图的白猫（暗色 `#e06c50`） |
| `agy-teacher` | 哈基老师 | 书院墨青 | `#2f7d6d` | 戴墨青学士帽（暖黄流苏）抱精装书白猫（暗色 `#4db8a1`） |
| `agy-porter` | 哈基搬运工 | 深海藏青 | `#263f5c` | 歪戴深海藏青物流工装鸭舌帽抱贴标签米卡其瓦楞快递盒的正编值班白猫（暗色 `#5c85b5`） |

---

## 3. Typography Rules（字体与排版阶梯）

- **无衬线字体栈**：`--font: var(--font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif);`
- **等宽字体栈**：`--mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;`
- **字号阶梯**：
  - **一级面板标题（`.brand-title`）**：`15px` / `font-weight: 700` / `line-height: 1.25` / `letter-spacing: -0.01em`
  - **正文与主控件**：`13px` / `font-weight: 400–500` / `line-height: 1.5`
  - **二级功能定位（`.brand-sub`）**：`11.5px` / `color: var(--fg-2)` / `line-height: 1.35`
  - **三级胶囊元信息（`.brand-meta`）**：`11px` / `color: var(--fg-3)` / `background: var(--bg-3)` / `padding: 1px 7px` / `border-radius: 999px`
- **数字对齐**：计数徽章、Token 预算、时间戳与条数统计统一启用 `font-variant-numeric: tabular-nums;`。

---

## 4. Layout Principles & Topbar Contract（布局与顶栏规范）

### 4.1 命名展示分层原则（承自 `[[哈基家族插件UI规范]]`）

- **外层左侧栏「插件」入口**：仅显示极简中文短名（`随身哈基米 / 哈基秘书 / 哈基信使 / 哈基随笔 / 哈基哨兵 / 哈基工程师 / 哈基老师 / 哈基搬运工`）。
- **内层面板顶栏三层结构**：
  1. **一级**：`哈基XX · AGY Xxx`（可选紧凑状态徽章）
  2. **二级**：一句话固定功能定位副标题
  3. **三级**：降级柔和胶囊实时元信息（如 `账本：<dataDir>`、`共 N 条 · 待启动 M 条`）

### 4.2 双断点自适应容器

- **窄侧边栏视图（360px – 480px）**：单列堆叠布局，顶栏右侧操作区可自动折行，Tabs 支持横向滚动（`overflow-x: auto`），禁止出现横向页面溢出。
- **宽分屏 / 独立预览视图（960px – 1120px）**：`max-width: 960px`（`agy-pocket`）或 `1120px`（`agy-memory`），`margin: 0 auto`，左右留白通透，支持主从双栏（列表 + 详情/预览抽屉）。

---

## 5. Elevation, Depth & Shapes（层级、边框与圆角）

- **层级表达原则**：**表面色阶对比（`--bg-1` → `--bg-2` → `--bg-3`）+ `1px solid var(--bd-2)` 发丝边框优先**，默认卡片不使用重阴影；仅浮层抽屉/模态弹窗允许极轻描边阴影（如 `0 8px 24px rgba(0, 0, 0, 0.14)`）。
- **圆角体系**：
  - 紧凑输入、小按钮、标签芯片：`6px`
  - 主卡片、区块容器、弹窗面板：`10px`
  - 状态胶囊、计数徽章、录屏切换开关：`999px`

---

## 6. Core Component Specs（核心组件约定）

1. **三层顶栏（`.header` + `.brand`）**：底部分割线 `1px solid var(--bd-2)`，标题禁止换行溢出，长路径型胶囊设置 `max-width: 340px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` 并配 `title` 悬停全称。
2. **标签导航（`.tabs`）**：贴合 `border-bottom: 1px solid var(--bd-2)`，激活态使用 `--accent` 底部指示或 `--accent-soft` 柔底，严禁厚重立体按钮条。
3. **数据卡片与列表项**：内边距 `10px 12px` 至 `12px 14px`，元信息行与操作按钮区视觉降噪；危险操作按钮二次确认优先于破坏性误点。
4. **录屏隐私遮罩（Privacy Mask）**：含敏感路径、历史原话或个人随笔的面板支持一键隐私遮罩（默认模糊、悬停清晰查看），兼顾开源录屏演示与日常阅读体验。
5. **非阻塞容错交互**：单条记录保存或局部刷新失败时，仅在当前操作区展示清晰中文错误提示，**绝不锁死切换其他卡片、新建、预览或关闭面板**。

---

## 7. Do's & Don'ts + Stitch / Agent 提示词前缀

### Do's
- 优先复用宿主 CSS 变量，确保 Light / Dark 模式开箱即合。
- 维持单页零外部字体/CDN 依赖，保证离线与局域网环境秒开。
- 面向中英文混排场景留足行高（`1.5`）与胶囊缓冲空间。

### Don'ts
- 不要引入第三方重 UI 框架或外部 Google Fonts 网络请求。
- 不要用霓虹渐变、发光边框或无意义装饰数字填充视觉空间。
- 不要在 Narrow 侧边栏下使用固定宽度的双栏 Grid 导致滚动条错乱。

### Stitch / Coding Agent 提示词对齐前缀（可直接复制）
```text
Strictly follow the Calm Tactile Workbench design system in DESIGN.md:
- Reuse host adaptive tokens (--bg-1/2/3, --fg-1/2/3, --bd-1/2, --accent) for both light and dark themes.
- Keep the 3-tier topbar hierarchy (Title + one-line subtitle + muted pill meta) and 1px hairline borders over heavy shadows.
- Zero neon purple/cyan gradients, zero heavy glassmorphism, zero external CDN fonts or dependencies.
- Support both 360px narrow side-pane and 960-1120px split view without horizontal overflow; never lock navigation on single-item save errors.
```
