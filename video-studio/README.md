# 哈基家族 · Remotion 宣传视频工程（`video-studio`）

完全独立于 6 个零依赖插件仓的视频渲染脚手架，视觉令牌严格对齐仓库根目录 [`DESIGN.md`](../DESIGN.md)。

## 目录结构

- `src/data/showcase.json`：唯一数据真相源（插件清单、版本号、点缀色与文案高亮）
- `src/components/WorkbenchFrame.tsx`：暗色工作台底板、微点阵网格与顶部状态栏
- `src/compositions/HajiFamilyShowcase.tsx`：18 秒「哈基六件套全家福」宣传片（1920×1080 @ 30fps，540 帧）
- `src/compositions/SinglePluginDemo.tsx`：单插件宣传短片扩展模板（10 秒，传入 `pluginId` 即可复用）
- `public/logos/*.png`：六只毛绒白猫图标拷贝（零外链依赖）
- `scripts/verify-showcase.mjs`：数据完整性与 `DESIGN.md` 对齐校验
- `scripts/render-stills.mjs`：输出 4 张关键帧静态图供视觉验收

## 常用命令（Windows PowerShell 请使用 `npm.cmd`）

```powershell
cd video-studio
npm.cmd install
npm.cmd run verify:data
npm.cmd run typecheck
npm.cmd run render:stills
npm.cmd run render:mp4
npm.cmd run render:gif
```

## 单插件出片扩展方式

在 `npx.cmd remotion render` 中指定 `SinglePluginDemo` 并传入 `props` 即可：

```powershell
npx.cmd remotion render src/index.ts SinglePluginDemo out/agy-memory-demo.mp4 --props='{"pluginId":"agy-memory"}'
```
