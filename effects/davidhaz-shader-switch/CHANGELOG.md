# 更新记录

## 1.1.0 — 2026-12-23
- 对照原帖 240 帧重写故障色差过渡：旧文本噪点化 + RGB 红/青分离 + 水平条带位移 + 扫描线 + 青色柔光，新文本自上而下重写收敛。
- 替换为 DADA / 熊猫家园游戏官网双模式语境：`GLSL 技术档案` 与 `WGSL 实时渲染`，全部文案/代码/色彩/故障/节奏参数收口 `CONFIG`，零外链。
- 新增 `mountEffect(container, config)` / `destroy()` / `update()` / `replay()` / `getMetrics()` 组件契约：同容器重复挂载清理、宿主 `#app`/`body`/`html` 隔离、CSS 严格 `.dss-root` 前缀、无全局键盘/滚动劫持。
- 支持 `prefers-reduced-motion` 双向切换、360/390/430 窄屏无横向溢出、刷新 1280×720 首帧 `snapshot.webp` 与文档。

## 1.0.0 — 2026-11-20
- 首次收录（AI 复刻）。对照预览：切换 WebGL / WebGPU 时，代码先色差故障，再写清成另一套着色器。
