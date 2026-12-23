# 更新记录

## 1.1.0 — 2026-12-24

- 上游归属保留：liquid-glass (MIT) by Bilal Abdullah Gürşen (bilalgursen)，移植基准 commit `b46fc979769eee55bac92deb2c3c738d40aa14c9`；保留 MIT 全文与页脚文本署名。
- DADA 熊猫家园语境全量文案：品牌、导航、Hero、分区、22 类控件选项/列表/公告/FAQ/Toast/Carousel/页脚全部改为「DADA · 熊猫家园」世界观，去除旧虚构游戏文案。
- 顶部单一 `CONFIG` 收口 `theme` / `colors` / `optics` / `glass` / 全部 `copy`，`deepFreeze` 并暴露 `window.DEFAULT_CONFIG`；白名单 + 深拷贝 + 防原型污染 + 仅 hex 颜色校验，合并优先级 `DEFAULT_CONFIG < window.EFFECT_CONFIG < mountEffect`；`update` 实时更新主题/文案/颜色/optics。
- 宿主隔离与挂载契约：`WeakMap` 记录容器，同容器重复挂载先完整销毁旧实例；`mountEffect` 返回冻结句柄 `{ destroy, update, getConfig, getState }`；独立页 `body` 仅标记 + script 才自动挂载；主题根域化为 `.lg-root[data-theme]`；弹层/门户不挂 `body`；`destroy` 回收全部 rAF/定时器/监听/观察者/DOM/样式/WebGL 对象并 `loseContext`，可反复挂载与多实例共存。
- CSS 全量前缀隔离：新增 `scopeCss`（处理 `@media/@supports/@container`、`@keyframes`、逗号选择器与 `:is/:where`），所有 JS 注入 CSS 经中央注册表写入 `<style data-lg-style>`，最后一个实例销毁时清零。
- 零 `innerHTML/outerHTML/insertAdjacentHTML/document.write`、零 `http(s)://` 字面量、零外链、零 `touch-action:none`；控件键盘/滚动事件根域化，触摸纵滑 `touch-action: pan-y` 不劫持。
- 硬件 WebGL2 性能与视觉优化（周边快照色板 `willReadFrequently` 避免首帧读回卡顿），重新截取 1280×720 首帧 `snapshot.webp`；更新对比度与移动端无溢出布局。
- `prefers-reduced-motion` 下禁用自动动画与过渡、动画中切换立即吸附停帧；无 WebGL2 降级 CSS 玻璃可用。

## 1.0.0 — 2026-12-12

- 按上游 `bilalgursen/liquid-glass`（MIT，commit b46fc979）照源码移植：22 个组件 + sweep/gather 引擎演示一页合集，React+WebGL2 改写为无构建 vanilla JS 单文件。
- 单一共享 WebGL2 上下文（controls 渲染器与 sweep/gather 并入主引擎上下文），静止停帧；destroy×3 GPU 资源零泄漏；双实例共存。
- 无 WebGL2 / prefers-reduced-motion 退 CSS 玻璃样式；鼠标/触屏/键盘等价操作。
- 文案为 DADA 游戏官网语境（旧版虚构世界观），不含原站英文示例词与第三方游戏 IP。
- GAMEWEB-CONTRACT：`window.mountEffect(container, config) -> { destroy, update }`，`theme` 配置实时切换明暗。
