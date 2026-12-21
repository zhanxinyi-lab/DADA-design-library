# 更新记录

## 1.1.0 — 2026-12-21

- 以线上发布版（`_pack-gameweb-42-20261208`）为基线保留网格布料物理、柔光与回弹手感，完成 gameweb 契约改造（#324）。
- 彻底去除个人工作室词汇与导航语义：默认 18 个格子文案改为 DADA 游戏原画/角色/世界观词汇，导航模式改为 `gallery / characters / world`（兼容旧别名 `index / writing / about`），`Debug` 按钮默认隐藏（通过 `showDebug: true` / `debug: true` 开启）。
- 扩展 `window.EFFECT_CONFIG` 支持可选 `images` / `items` 图片数组（有图按 `cover` 随布面形变绘制，无图或失败回退为柔和色块，默认零外链）。
- 补齐 `window.mountEffect(container, config)` 与 `{ destroy() }` 完整生命周期清理（`requestAnimationFrame`、`ResizeObserver`、DOM/window/document/matchMedia 监听与异步图片回调），兼容独立页面自动挂载。
- 将 `#pad` / `#hits button` 由 `touch-action: none` 改为 `touch-action: pan-y` 并补齐 `pointercancel` 复位，解决嵌入长页面时阻断竖向滚动的问题；优化 360–430px 移动端顶部排布。
- 加强 `prefers-reduced-motion: reduce` 切换时的即时降动与速度清空；复用物理缓冲数组降低单帧 GC 抖动。

## 1.0.0 — 2026-11-20

- 首次收录（按预览视频复刻）。浅灰作品墙会随指针像软布一样弯曲，并在密格、作品墙和大区块之间重新划分；Debug 可看线框里的翻动卡片。
