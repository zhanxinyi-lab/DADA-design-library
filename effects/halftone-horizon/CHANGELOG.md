# 更新记录

## 1.1.0 — 2026-12-23

- 按原帖预览视频 240 帧逐段分析重做视觉：开场近白场自上而下揭示（约 1.7s 缓出）→ 顶部深色夜空压下 → 橙带/点阵稳定态；底部近白 `#fef6f4`；pitch 改为按容器宽度自适应（clamp 4.2–9.5 CSS px × dpr），修复旧版 12.5px 过粗与橙带过早实心。
- 指针改为圆形点阵透镜（网点胀大 + 提亮并保留点阵，非高斯光斑）；新增路径残留并逐渐淡出的拖尾；点击改为柔和扩散的热浪式涟漪（寿命 1.45s，最多 4 圈），移除旧版粗白环。
- 文案与视觉语境替换为 DADA 熊猫家园官网概念「云海晨曦」，移除 `Halftone Horizon / CLEAN-ROOM` 占位文案；全部文案/配色/参数收口进深度冻结的 `DEFAULT_CONFIG`，经 `window.EFFECT_CONFIG` / `mountEffect(container, config)` 逐字段校验覆盖。
- 新增 `window.mountEffect` 冻结句柄（destroy / update / replay / getConfig / getMetrics / resetMetrics）、同容器重复挂载自动销毁旧实例、宿主隔离与完整 WebGL 资源释放；WebGL 不可用时展示 fallback 文案不白屏。
- 新增 `prefers-reduced-motion` 初始静态终态与运行期双向切换（reduce 下按需 rAF、空闲停帧）；触摸采用 pointer events + `touch-action: pan-y`，不阻断纵向滚动，`pointercancel` 不误触发点击。
- 视觉对帧修正：重排 ramp 与点隙背景亮度（暗部 0.06、橙带 0.84–0.92），中心列 y=.35–.85 亮度/色彩贴近原帖 f60；edge 系数降至 0.135、正弦抖动降至 0.004 消除地平线折痕；透镜/拖尾在橙白区按 `(1 - smoothstep(0.30, 0.72, t))` 收敛，点径上限 0.35×pitch（暗区约 2 倍且保留黑隙）、圆内底色不抬升；拖尾仅在真实位移时生成；点击波纹 wake≤0.02、点径上限 0.35×pitch、亮度增益上限约 0.06，彻底去除白亮斑/实心圆团。
- 文案层细化：标题上限 53px、上移至约 12%，副标 12–14.5px，揭示后段淡入（reduced-motion 立即显示）；hint/footer 改为底部居中纵向堆叠（gap 5px，高度≤460 隐藏 footer），360/390/430 与 360×500 嵌入均无重叠。
- 补全 GAMEWEB-CONTRACT / CONFIG 字段 / 多端与性能说明，重新生成 1280×720 `snapshot.webp`。
