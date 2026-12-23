# 更新记录

## 1.1.0 — 2026-12-24

- 上游归属保留：liquid-glass (MIT) by Bilal Abdullah Gürşen (bilalgursen)，移植基准 commit `b46fc979769eee55bac92deb2c3c738d40aa14c9`；保留 MIT 全文与页脚文本署名。
- DADA 熊猫家园语境全量文案：品牌、导航、Hero、分区、22 类控件选项/列表/公告/FAQ/Toast/Carousel/页脚全部改为「DADA · 熊猫家园」世界观，去除旧虚构游戏文案。
- 顶部单一 `CONFIG` 收口 `theme` / `colors` / `optics` / `glass` / 全部 `copy`，`deepFreeze` 并暴露 `window.DEFAULT_CONFIG`；白名单 + 深拷贝 + 防原型污染 + 仅 hex 颜色校验，合并优先级 `DEFAULT_CONFIG < window.EFFECT_CONFIG < mountEffect`；`update` 实时更新主题/文案/颜色/optics。
- 宿主隔离与挂载契约：`WeakMap` 记录容器，同容器重复挂载先完整销毁旧实例；`mountEffect` 返回冻结句柄 `{ destroy, update, getConfig, getState }`；独立页 `body` 仅标记 + script 才自动挂载；主题根域化为 `.lg-root[data-theme]`；弹层/门户不挂 `body`；`destroy` 回收全部 rAF/定时器/监听/观察者/DOM/样式/WebGL 对象并 `loseContext`，可反复挂载与多实例共存。
- CSS 全量前缀隔离：新增 `scopeCss`（处理 `@media/@supports/@container`、`@keyframes`、逗号选择器与 `:is/:where`），所有 JS 注入 CSS 经中央注册表写入 `<style data-lg-style>`，最后一个实例销毁时清零。
- 零 `innerHTML/outerHTML/insertAdjacentHTML/document.write`、零 `http(s)://` 字面量、零外链、零 `touch-action:none`；控件键盘/滚动事件根域化，触摸纵滑 `touch-action: pan-y` 不劫持。
- 硬件 WebGL2 性能与视觉优化（周边快照色板 `willReadFrequently` 避免首帧读回卡顿），重新截取 1280×720 首帧 `snapshot.webp`；更新对比度与移动端无溢出布局。
- `prefers-reduced-motion` 下禁用自动动画与过渡、动画中切换立即吸附停帧；无 WebGL2 静默降级 CSS 玻璃，补全 `tinted` Button / ButtonGroup 的 CSS 玻璃 fallback（无 console warning）。
- 对比度修复：提高 `--glass-ctl-sub`、未选中 tab、浅色 Slide to Confirm 轨道文案/完成底色、Select/Search/Input 占位符与辅助文字对比度，深浅主题全部控件文本 ≥ 4.5:1。
- 静止 rAF 修复：Slide to Confirm 自动 hint 仅触发一次并清除 interval，演示页关闭自动 hint；静止 11s rAF 为 0、`getState().rafActive=false`。
- 清理与多实例修复：Toast 项监听/离场 timeout/到达 rAF/rAF 帧全部回收，Gather field context 监听与 GL 资源妥善释放；组件键盘/外部点击/弹层/Toast/Gather 按所属 `.lg-root` 绑定；engine/runtime 根级监听与主题观察者按根注册/注销，销毁 A 不影响 B，Toast 绑定自身队列，多实例无串线、无 detached 监听/观察者残留。
- R2 回归修复：`tinted` Button / ButtonGroup 的 ready 与采样 fallback 统一为浅色玻璃 + 深色字（深/浅主题一致），修复深色主题深绿玻璃 + 深色字不可读与 hero-primary 细节丢失，深浅主题真实像素对比度 ≥ 4.5:1；Gather field 上传/绘制前显式绑定自身纹理，消除 Popover+Toast+Dialog 并发时 `glCopySubTextureCHROMIUM` GL warning。
- R5 修复：Search 液滴 `meltTimer` 回调 `melting=false` 后若 `open` 则再次 `springTo()`，覆盖聚焦等待 3s（droplet apart）与清空等待 1s 后单字「雾」的展开路径，结果不再裁切。
- R4 修复：Search `springTo()` 同步测量 body 高度，ResizeObserver 更新 bodyHeight 后对展开态重新驱动 spring，单字「雾」等待即展开且结果可命中；ActionButton demo 改为空按钮 + `label`/`successLabel` 传参，组件同时接管既有文本节点，成功态可见文本仅「已是最新」。
- 二审修复：恢复 Search 高度 spring `done` 标志（慢速输入正常展开，零 pageerror）；Popover 支持字符串/结构化 content 渲染；ActionButton / SlideToConfirm 成功态文案支持 `successLabel` 并兼容 `doneLabel`；深色未选中 Tab / dark Dialog quiet 按钮 / Gift Badge 在硬件 WebGL2 与无 WebGL2 fallback 深/浅主题像素对比度 ≥4.5:1；Sweep 过渡仅使用 window `pointerdown`（无 wheel/keydown 监听），动态窗口监听断言为 0。
- 安全与基础件：`copy.nav.links[].href` 仅允许 `#` 片段或站内相对路径（拒绝 `javascript:` / `data:` / `vbscript:` 等）；`scopeSelector` 精确前缀边界；`lgAppendStyle` 非 STYLE 安全返回；`lgPortalHost` / `lgRootEl` 不回退全局根或 `documentElement`；`getState().reducedMotion` 实时读取媒体查询；`resetGlassRuntime` 增加异步代际保护。

## 1.0.0 — 2026-12-12

- 按上游 `bilalgursen/liquid-glass`（MIT，commit b46fc979）照源码移植：22 个组件 + sweep/gather 引擎演示一页合集，React+WebGL2 改写为无构建 vanilla JS 单文件。
- 单一共享 WebGL2 上下文（controls 渲染器与 sweep/gather 并入主引擎上下文），静止停帧；destroy×3 GPU 资源零泄漏；双实例共存。
- 无 WebGL2 / prefers-reduced-motion 退 CSS 玻璃样式；鼠标/触屏/键盘等价操作。
- 文案为 DADA 游戏官网语境（旧版虚构世界观），不含原站英文示例词与第三方游戏 IP。
- GAMEWEB-CONTRACT：`window.mountEffect(container, config) -> { destroy, update }`，`theme` 配置实时切换明暗。
