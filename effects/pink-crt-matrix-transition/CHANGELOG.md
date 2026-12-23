# 更新记录

## 1.0.0 — 2026-12-24

- 首次收录 #43 DADA 粉色点阵字形首屏场景（`video_recreated`），基于原帖 `poster0.jpg` 与现网基线复查重制。
- DADA 熊猫家园官网语境与配置收口：文案/词表/色彩/点阵与 CRT 后期参数统一收口进顶部冻结 `CONFIG`，移除旧研究实验室占位文案；全部 DOM 改用 createElement / textContent / createElementNS，杜绝配置拼入 HTML。
- 宿主契约：`mountEffect(container, config)` / `destroy()` / `update()` / `replay()` / `setWord()`；同容器重复挂载先清理旧实例，不修改容器或 body/html 样式；所有 CSS 规则（含 `@media`）限定在 `.pcm-root` 前缀；移除 document/window 级键盘/滚轮/触摸劫持，`touch-action: pan-y` 保持纵向滚动。
- 视觉与多端：保留粉色点阵立体字、液态渐变外框、glitch 亮块/坐标标注、RGB 色差/扫描线/颗粒与 CRT 终端跑道；窄屏 360/390/430px 自适应布局、弧形导航重排、无溢出重叠；`prefers-reduced-motion` 双向切换与停帧。
- 性能与证据：稳态单帧耗时 ≤ 8ms，断网零外链零报错，刷新 1280×720 `snapshot.webp`。
