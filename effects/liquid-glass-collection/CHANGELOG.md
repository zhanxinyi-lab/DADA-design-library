# 更新记录

## 1.0.0 — 2026-12-12

- 按上游 `bilalgursen/liquid-glass`（MIT，commit b46fc979）照源码移植：22 个组件 + sweep/gather 引擎演示一页合集，React+WebGL2 改写为无构建 vanilla JS 单文件。
- 单一共享 WebGL2 上下文（controls 渲染器与 sweep/gather 并入主引擎上下文），静止停帧；destroy×3 GPU 资源零泄漏；双实例共存。
- 无 WebGL2 / prefers-reduced-motion 退 CSS 玻璃样式；鼠标/触屏/键盘等价操作。
- 文案为 DADA 游戏官网语境（虚构「星轨纪元」），不含原站英文示例词与第三方游戏 IP。
- GAMEWEB-CONTRACT：`window.mountEffect(container, config) -> { destroy, update }`，`theme` 配置实时切换明暗。
