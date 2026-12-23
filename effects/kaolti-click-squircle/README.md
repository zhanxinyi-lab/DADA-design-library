# 昼夜切换 · DADA 熊猫家园拟物发光点阵开关
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：@kaolti（Zsolt Kacso）
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/kaolti/status/2119151022014894260
- 素材 ID：2119151022014894260
- 版本：2.8.0

## 页面语境

DADA 熊猫家园的昼夜模式开关：白昼是熊猫家园的暖色日光，夜晚是蓝紫柔光。默认标题为「DADA 熊猫家园 · 昼夜开关」，HUD 左上显示品牌 `DADA · 熊猫家园` 与标题「昼夜切换」，左下显示操作提示「点击或横向拖动开关，切换熊猫家园的昼夜光影」。滑轨下方默认不显示额外文案，配置非空 `label` 后才渲染。

## 视觉与交互（原帖 2.7.0 手感保持不变）

- 滑轨 296×154px 圆角矩形凹槽（四角 R50），旋钮 137×140px pow4 squircle，净行程约 146px。
- 发光弧沿圆周随行程旋转：暗态底部蓝紫、亮态顶部暖金；点阵月亮/太阳与飞行/拖拽粒子几何不变。
- WebGL SDF 渲染主体（背景渐晕、凹槽、投影、泛光、磨砂玻璃体、弧核心），Canvas 2D 绘制点阵图标与粒子；软件渲染环境自动退到 Canvas 2D 近似，2.8.0 已补齐渐晕背景、凹槽内凹影/高光、分段色弧光晕与核心线、pow4 squircle 旋钮及弧向沁光，接近原帖观感。所有颜色参数来自配置。
- 交互：点击旋钮或滑轨任意位置切换；按住横向拖动无级 scrubbing，松手过半程提交、未过半回弹；`pointercancel`（如竖向滚动接管）不切态只回弹；`touch-action: pan-y`，不监听 wheel。
- 键盘：`role="switch"` + `aria-checked`，仅当 hit 按钮聚焦时响应 Enter / 空格；`aria-live` 播报切换结果。
- 指针坐标统一用 `hit.getBoundingClientRect()` 换算，鼠标/触摸一致，无 Y 镜像。

## 配置（顶部 `const CONFIG`）

默认配置集中在 `code/index.html` 顶部 `const CONFIG`，并保留 `window.EFFECT_CONFIG` 默认合并。字段：

- 文案：`documentTitle`、`brand`、`title`、`hint`、`label`（可为空）、`ariaLabel`、`liveLight`、`liveDark`
- 配色：`bgDarkColor` / `bgLightColor`、`grooveDarkColor` / `grooveLightColor`、`arcDarkColor` / `arcLightColor`、`arcCoreDark` / `arcCoreLight`、`focusColor`、`inkOnLight` / `inkOnDark`（HUD/label 自适应纯黑/纯白）
- shader 调色板（全部通过 uniform 传入，COLOR_KEYS 校验）：`arcVioletWhite`、`arcWarmWhite`、`arcCoreHot`、`amberHotA`、`amberHotB`、`peachHaloA`、`peachHaloB`、`knobBodyDark`、`knobBodyLight`、`knobWarmTint`（乘色系数，允许 0..2）、`knobTintMidA0`、`knobTintMidA1`、`knobTintMidB0`、`knobTintMidB1`、`knobTintPeach`、`knobTintHi0`、`knobTintHi1`、`knobTintViolet`
- 粒子与 fallback：`particleSparkColor`、`particleDarkColor`、`particleDustColor`、`particleDimAlpha`、`particleStarDimAlpha`、`particleDustAlpha`、`particleDustDimAlpha`、`particleDustStarAlpha`、`fallbackKnobLightColor`、`fallbackKnobDarkColor`、`fallbackTintLightColor`（亮态蜜金沁光）、`fallbackTintDarkColor`、`fallbackArcMid`、`fallbackArcWarm`
- 物理：`initialLight`、`slideStiffness`、`slideDamping`、`snapStiffness`、`snapDamping`、`pressSquashImpulse`、`commitThreshold`、`maxDpr`
- 回调：`onChange(isLight)`、`onPress()`、`onRelease()`（只接受 function）

校验与归一化规则：

- 只接受 plain object；非法配置整体忽略，非法字段回退默认或上一份有效值，未知字段忽略。
- 字符串去掉首尾空白，有长度上限并拒绝控制字符；`label` 允许空字符串。
- 颜色接受 `[r,g,b]`（分量 0..1）或 `#rrggbb` 字符串，内部统一转成数组；`knobWarmTint` 为乘色系数，允许分量 0..2，其余颜色 0..1。
- 数值限制在安全区间内（clamp）；`initialLight` 仅接受布尔值；回调仅接受函数。
- `update(nextConfig)` 合并归一化后即时生效（文案、`label`、`ariaLabel`、颜色、`light` / `isLight` 等）；`getConfig()` 返回深拷贝。
- `getState()` 返回 `{ light, t, dragging, reducedMotion, width, height, dpr, rafActive, webgl }`。
- `resetMetrics()` / `getMetrics()` 返回帧耗时指标 `{ avgMs, maxMs, lastMs, frames, rafActive, webgl }`。
- 返回句柄被 `Object.freeze` 冻结。

## 嵌入契约与独立页

- 嵌入时：`const handle = window.mountEffect(container, config)`，`container` 可为元素或 CSS 选择器字符串；非法输入抛 `TypeError`。同一容器重复挂载会先销毁旧实例，旧句柄再调用 `destroy()` 不影响新实例。
- 独立页：`code/index.html` 的 body 只保留 `<div data-dada-standalone></div>` 与 `<script>`，仅当页面存在 `data-dada-standalone` 且 body 除该标记与 script/style 外无其它元素时自动挂载（`standaloneEligible`），并设置 `document.title = cfg.documentTitle`。宿主 embedded 页面绝不自动挂载。
- 独立页根节点 `.ks-root.ks-root--standalone` 用 `position: fixed; inset: 0; 100vw/100vh/100dvh` 铺满视口，不修改 html/body 内联样式或 documentElement 样式。
- 嵌入时 `.ks-root` 为 `position: relative; width: 100%; height: 100%; overflow: hidden; isolation: isolate; background: #141414; min-height: 0`。若宿主容器移除旧子节点后 `clientHeight >= 80` 则铺满 100% 高度，否则使用 `aspect-ratio: 16 / 9` 自适应，避免溢出或塌陷。
- CSS 严格作用域：所有选择器（含 `@media` 内规则）都以 `.ks-root` 开头，不污染宿主页面。

## 清理与宿主隔离

- 所有事件监听只绑定在组件根内的 hit 按钮、ResizeObserver 与 matchMedia 上，不注册 document/window 级键盘、滚轮、触摸监听。
- 挂载时暂存容器原有子节点；`destroy()` 幂等：取消 rAF、断开 ResizeObserver、解绑全部事件与 matchMedia、释放 WebGL shader/program/buffer 和 `WEBGL_lose_context`、移除根节点（含注入的 `<style>`）并恢复容器原有子节点；不修改容器内联样式。
- 无外链、无 CDN、无外部字体、无 `innerHTML`、无 `getElementById`。

## 性能与 reduced-motion

- 按需 rAF：静止及动画收敛后自动停止循环；交互、ResizeObserver、`update`、`motion` 变化时立即重绘并按需 `ensureLoop`。
- `drawFrame` 内用 `performance.now()` 统计帧耗时写入 metrics。
- 监听 `prefers-reduced-motion: reduce` 的 `change`（优先 `addEventListener`，不存在时 `addListener`）双向切换：reduce 时 `t` / `visT` 直接到目标、清速度与粒子/squash/boost、立即 `drawFrame` 并停止 rAF；切回 no-preference 恢复重绘与动画循环。

## 无障碍

- HUD（左上品牌+标题、左下提示）`pointer-events: none`，小字不挡中间开关；`label` 显示在滑轨下方、不挡命中。
- HUD 与 label 文字颜色根据当前背景相对亮度自适应纯黑/纯白，所有行程状态（含中间混合背景）对比度 ≥ 4.5:1，不靠 opacity 降低对比。
- hit 按钮设置 `role="switch"`、`aria-checked`、`aria-label`；`aria-live` 状态区播报白昼/夜晚模式切换。
- 焦点可见轮廓颜色来自 `focusColor` 配置，使用 `:focus-visible` 展示。

## 复刻与验证说明

原帖视频为 8.0 秒、720×540、30fps、240 帧，无代码、素材包或开源许可；本目录是按公开预览逐帧拆解的独立实现（滑轨、旋钮、发光弧、点阵图标、粒子与弹簧手感均沿用 2.7.0 已调校公式/数值）。2.8.0 完成 DADA 语境、CONFIG 收口与校验（含全部 shader/fallback 显式调色板）、CSS 作用域、独立页/嵌入宿主契约、按需 rAF、reduced-motion 双向切换、HUD 与可读性对比度改造，并显著加强 Canvas2D fallback（暖金/蓝紫光晕、凹槽明暗、squircle 旋钮沁光）；`snapshot.webp` 为 2.8.0 最新 1280×720 首帧截图（亮态默认 + DADA HUD）。

自检命令（仓库根目录）：

```bash
node scripts/check-effects.mjs .
node scripts/check-version-bump.mjs origin/main
```
