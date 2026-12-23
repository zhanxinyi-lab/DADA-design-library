# 更新记录

## 1.1.0 — 2026-12-21

- 改造为 gameweb 可嵌入标准组件：保留自然页面滚动驱动（`300vh` `.scroll-track` + `sticky` `.effect-stage` + `passive` scroll 监听），彻底移除滚轮劫持。
- 修复 `<g data-letters>` 仍渲染占位词 `PORTAL` 的问题：内置硬朗建筑感几何镂空字形库，默认渲染 **DADA**，并通过 `CONFIG.word` / `CONFIG.letters` 及 `captions` / `cardTitles` / `cardTexts` / `footnote` / `letterColor` / `bg` / `trackHeight` / `hint` 全面参数化。
- 修复窄屏 360–430px 横向溢出裁切：改为宽高双约束自适应居中缩放，底部标尺与三段小注改为 HTML 弹性排布，保证移动端清晰可读。
- 补齐 `window.mountEffect(container, config)` / `{ getConfig(), update(), setProgress(), destroy() }` 契约，完整清理 `scroll` / `resize` / `matchMedia` / `ResizeObserver` / `rAF` 监听与动态 DOM，支持干净重挂。
- 一审返工修复：底部标尺与三段小注包裹在独立不透明 `.sls-meta` 带内并避让穿行文案，调整 `data-anchor` 避免终帧与字母底边/标尺相交；`update()` 短数组/空数组统一清空缺失项；样式规则全部限定在 `.sls-track` 与 `[data-sls-standalone]` 作用域内。
- 校验自定义 SVG 路径并以 DOM API 创建字形，刷新 DADA 预览图。同容器重挂时销毁旧实例，普通 scroll-track 宿主不再误判为独立舞台，恢复动态效果时立即同步滚动进度。
- 关联 Issue：#330。

## 1.0.0 — 2026-11-27

- 首次收录。超大镂空占位字母随同一段进度从下沿升到顶上，色块和短说明从字腔里连续穿过。
- 素材 2125589026262692212。写代码：Cindy。
