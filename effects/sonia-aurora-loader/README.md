# 首屏极光光柱背景 / 加载转场
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：sonia_axion
- 分类：网页实验
- 状态：has_code
- 原文：https://x.com/sonia_axion/status/2086794940248437169
- 素材 ID：2086794940248437169
- 版本：1.3.2

## 复刻说明

自包含首屏极光光柱与加载转场效果。顶部附 `GAMEWEB-CONTRACT` 契约，支持 `window.EFFECT_CONFIG` 全局配置与 `window.mountEffect(container, config)` 组件化挂载（返回 `{ destroy(), update(nextConfig), replay() }`）。

## 1.3.2 修复（二审复核）

- 修复独立页同舞台 `destroy()` 后重新 `mountEffect(stage, cfg)` 复用已 `loseContext` 画布导致纯黑的回归：挂载时自动检测并原地替换失效 `<canvas>`，不删宿主内容、保留 `WEBGL_lose_context.loseContext()` 清理，支持反复同舞台重挂及加载中途销毁重挂。
- 校准默认揭幕节奏：默认 `revealMs: 450`，上揭时同步置 `ui.ready` 并收紧 `.is-loader-reveal .ui` 淡入至 `0.22s`（保留显式 `intro: 'rise'` 原有 0.85s 淡入与自定义时长）。
- 校准进度环尺寸（`39vmin`）、柔绿下晕与 `%100` 百分比字高（`clamp(16px, 3.2vh, 26px)`），保持亮度、DADA 快照、窄屏与减弱动效。

## 1.3.1 修复（二审对照原作）

- 默认开屏切换回 `intro: 'loader'`：先展示对照原作尺寸、粗细与亮度的细百分比进度环（0→100%，约 0.95s），再柔光淡出并自下而上揭示极光首屏（约 0.62s），移除 `scale(18)` 径向爆破替代。仍保留显式 `intro: 'rise'` 兼容。
- 柔化光柱条纹边缘明暗反差，保留原作配色与纵向分栏结构。
- 同步更新 `snapshot.webp` 为最终稳定 DADA 首屏。
- 顺手修复一审 4 条 LOW：`destroy()` 调用 `WEBGL_lose_context.loseContext()`、无条件移除鼠标监听、`intro === 'rise' && reduced` 同步添加 `ui.ready`、`.cursor` hover 背景/边框过渡。

## 1.3.0 新增

- 同步发布版（Dec 8）去 AXION 改造，默认文案与配色切换为 DADA 游戏官网语境，新增 `logoUrl` 游戏 LOGO 图片配置（未传时回退 `logo` 文字）。
- 移除全局 `body` 滚动锁定与全局 `cursor: none`，改由 `.effect-stage` 显式容器承载，支持 section 嵌入与 `ResizeObserver` 自适应。
- 补齐 `window.mountEffect(container, config)` / `destroy()` / `update(nextConfig)` / `replay()` 完整生命周期契约，释放 rAF、定时器、事件监听、ResizeObserver 与 WebGL 资源。
- 恢复合成层 `translate3d` 光标位移（消除 `left/top` 每帧重排）。

`preview.webm` 是打开 `code/index.html` 后等视口停在 1280×720 再开录，按页面自己的开场和指针反馈走了一遍：1280×720、vp9、25fps、338 帧、实测 13.52 秒。开头三帧右侧和底边的灰底已从自录里裁掉，从满幅近黑、颜色刚从下方漫起开始；指针划过光柱和按钮，停在光柱还在变的时候。不是把原片 `preview.mp4` 重编码。`duration_s` 按这段时长四舍五入记为 14。


## 1.2.0 新增

- 光标经过时，附近的光柱会变亮、变厚，亮带会弯向光标。按钮和字标在光标靠近时会轻轻跟上，光标本身在可点的地方扩成圆环。

## 1.1.0 新增

- `BRAND.intro`：默认 `'rise'`，黑场里颜色跟着节拍（`BRAND.bpm`）一涌一停地从下往上蔓延，前沿是柔和起伏的边；改成 `'loader'` 恢复原版 %0→%100 圆环加载。
- `BRAND.flow`：光柱里的颜色按节拍上下起伏，相邻光柱一起走，每两拍换一次形状；开场时流得更快更大，3~4 秒后回到常速。`false` 恢复原版。
- 来源：HARKEN 开场动画项目里调出来的背景律动，回流到这里。
