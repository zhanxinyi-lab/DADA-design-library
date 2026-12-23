# 更新记录

## 1.1.0 — 2026-12-23
- 主题全面改造为 DADA 游戏官网「能量刃 · 拆解台」：Canvas 2D 自绘能量刃六个部件（刃身、导光槽、能量核、护手、握柄、尾环），保留原帖滚动驱动旋转、拆解、重组落位三拍节奏；彻底移除旧餐饮主题元素与文案。
- 滚动机制改为 `.cns-track` 自然滚动 + `.cns-stage` sticky；移除 wheel / touchmove / preventDefault / 全局 keydown 劫持，仅保留 passive scroll + rAF 合并帧，CTA 仅在用户点击时滚动到轨道终点。
- 提供 `window.DEFAULT_CONFIG`、`window.EFFECT_CONFIG` 与 `window.mountEffect(el, opts)` 完整挂载契约（`getConfig / update / setProgress / destroy`）、逐字段严格校验与防 XSS 文本写入。
- 完成宿主隔离（样式与 DOM 全部 `.cns-` 作用域、不碰 body/html/#app）、多实例、完整 destroy 清理、窄屏 360/390/430 适配、reduced-motion 双向同步与性能优化。
- 刷新 1280×720 拆解标注态快照；版本由 1.0.2 升至 1.1.0。

## 1.0.2 — 2026-11-25
- 减少动态归位时，程序触发的滚动回声不再补画第二帧。
- 舞台改为进度条，读屏能读到当前值和 lift / split / plate。

## 1.0.1 — 2026-11-25
- 减少动态时滚动、滚轮、触摸和键盘不再改进度，始终停在终态并当场重画。切换该偏好时也当场重画。
- 舞台用可读进度标出当前值和第几拍，进度一变就同步更新。

## 1.0.0 — 2026-11-25
- 首次收录（按 7.0 秒预览复刻滚动三拍节奏）。
- 素材 2124665007485116636。写代码：Cindy。
