# 更新记录

## 1.3.2 — 2026-12-21

- 修复独立页 `destroy()` 后在同一 `.effect-stage` 重新 `mountEffect(stage, cfg)` 复用已丢失 WebGL 上下文画布导致纯黑的问题：挂载时检测 `canvas.__auroraDestroyed` / context 失效并原地重建 `<canvas>`，不删宿主内容、保留完整资源清理。
- 校准默认揭幕节奏：默认 `revealMs` 由 `620` 调整为 `450`，上揭时同步置 `ui.ready` 并将 `.is-loader-reveal .ui` 过渡收紧至 `0.22s`，对齐原作 1.1–1.5s 节奏；保留显式 `intro: 'rise'` 与自定义时长。
- 校准进度环与百分比字高：`loader-halo` `34vmin → 39vmin`、增加柔和下方绿晕，`loader-pct` 字号 `0.88rem → clamp(16px, 3.2vh, 26px)`。

## 1.3.1 — 2026-12-21

- 对照原作将默认 `intro` 改为 `loader`：细百分比进度环（0→100%，默认 `loadMs: 950`）收紧厚度与亮度并加柔外晕，完成后淡出并由底部向上揭示极光首屏（默认 `revealMs: 620`），移除 `scale(18)` 径向爆破。保留显式 `intro: 'rise'` 选项。
- 适当柔化光柱条纹边缘反差，保留配色与结构。
- 定向更新 `snapshot.webp` 为最终稳定 DADA 首屏。
- 修复 `destroy()` 补充 `WEBGL_lose_context.loseContext()` 与无条件解绑鼠标监听、`intro === 'rise' && reduced` 同步 `ui.ready`、`.cursor` hover 颜色/边框过渡。

## 1.3.0 — 2026-12-21

- 同步发布版去 AXION 改造，默认文案切换为 DADA 游戏官网语境，增加 `logoUrl` 游戏 LOGO 配置与 `GAMEWEB-CONTRACT` 头部契约。
- 移除全局 `body overflow: hidden` 与全局 `cursor: none`，作用域收束到 `.effect-stage`，支持 section 嵌入与 `ResizeObserver` 自适应。
- 补齐 `window.mountEffect(container, config)` 返回 `{ destroy(), update(nextConfig), replay() }`，彻底清理 rAF、定时器、事件监听、ResizeObserver 与 WebGL 资源。
- 恢复自定义光标 `translate3d` 合成层位移，消除每帧 `left/top` 重排。

## 1.2.1 — 2026-11-29

- 补上自录复刻页 `preview.webm`（1280×720，vp9，25fps，338 帧，实测 13.52 秒）。开头灰边已裁掉，从满幅画面开始，末尾光柱仍在变。目录 `duration_s` 按这段时长四舍五入为 14。效果代码未改。

## 1.2.0 — 2026-11-05

- 补上原参考里「光标经过有反馈」：光柱跟着光标变亮并弯过去，按钮和字标有轻微跟随，光标在链接上扩成圆环。


## 1.1.0 — 2026-11-04

- 项目反馈回流（HARKEN 开场动画）：新增「颜色随节拍从下往上蔓延」开场（`BRAND.intro: 'rise'`，默认）和「光柱颜色随节拍上下起伏」（`BRAND.flow`）。
- 原版圆环加载仍可用：`BRAND.intro: 'loader'`、`BRAND.flow: false`。
- 只改了 WebGL 版本；不支持 WebGL 时的 2D 兜底画面保持原样。

## 1.0.0 — 2026-10-31

- 首次加入 Sonia Axion 首屏极光光柱背景与加载转场复刻。