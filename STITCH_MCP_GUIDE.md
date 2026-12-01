# Google Stitch MCP 按需接入指南（脱敏版）

> 本文档为按需预留的远端画布接入指南。平时**不常驻加载**任何外部 Stitch 规则，仅在需要用 Google Stitch 生成或迭代新面板原型时按需配置并引用 [`DESIGN.md`](./DESIGN.md)。

---

## 1. 前提与安全红线

- **严禁明文密钥入仓**：切勿将 `X-Goog-Api-Key` 写入 Git 跟踪文件、`README.md`、随笔或聊天日志。
- **按需加载原则**：避免一次性安装全量外部 `stitch-skills` 造成常驻规则/Skill 上下文膨胀；仅在需要时调用 `design-md`（本仓已沉淀为 `DESIGN.md`）或独立视频工程（`video-studio/`）。

---

## 2. 获取 API Key 与配置 MCP（占位符示范）

1. 访问 Google Stitch 官网：`https://stitch.withgoogle.com`
2. 在右上角账号设置中进入 **Stitch Settings → API Key**，生成个人 Key 并保存到本机环境变量 `STITCH_API_KEY`（或仅写入本地未入仓的用户配置）。
3. 在本机 Antigravity MCP 配置（例如 `~/.gemini/antigravity/mcp_config.json`，Windows 下为 `%USERPROFILE%\.gemini\antigravity\mcp_config.json`）的 `mcpServers` 中按 HTTP 传输接入（注意占位符，勿提交真值）：

```json
{
  "mcpServers": {
    "stitch": {
      "serverUrl": "https://stitch.googleapis.com/mcp",
      "headers": {
        "X-Goog-Api-Key": "${STITCH_API_KEY}"
      }
    }
  }
}
```

> 若宿主不支持环境变量展开，请仅在本机用户目录配置文件中填写本地 Key，且务必确认该文件位于工作区 Git 仓库之外。

---

## 3. 配合 `DESIGN.md` 的推荐工作流

1. **生成前注入契约**：把 [`DESIGN.md`](./DESIGN.md) 第 7 节的提示词对齐前缀随需求一起发给 Stitch，保证新画面天然符合哈基工作台明暗语义、三层顶栏与 360px/1120px 双断点。
2. **拉取原型审校**：通过 Stitch MCP 工具（`list_projects` / `list_screens` / `get_screen`）读取布局与色板参考，再手工合入零第三方依赖的单页 `ui/src/`（`styles.css` + `template.html` + `app.js`），切勿直接引入外部重前端打包依赖破坏插件零依赖红线。
3. **联动宣传视频**：如新面板需要宣传短片，导出静态截图放入 `video-studio/public/` 并在 `video-studio/src/data/showcase.json` 新增条目即可，与插件主仓完全解耦。
