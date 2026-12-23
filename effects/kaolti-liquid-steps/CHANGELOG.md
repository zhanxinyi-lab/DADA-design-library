# 更新记录

## 1.2.0 — 2026-12-23

- DADA 熊猫家园语境与契约收口：对勾仅在离开当前步后收成（当前 hover/聚焦步保持文字），reduced-motion 下也即时同步；文案、玻璃/文字/对勾颜色、背景折面配色、凝胶色相与流体时序/摆动参数全部集中 `CONFIG`，默认步骤「立即预约 / 下载游戏 / 创建角色」；深色文字与对勾加深为 `#0e0009` / `#0a0006`、品红核心提亮并收敛底部压暗，全状态实际渲染字形对比度 ≥4.5:1。
- 触控横向滑动统一 `touch-action: pan-y`（可跨步连续拖动，纵向仍自然滚动）；撤退塌缩/拉丝/残膜/游离珠触发不再依赖指针位于步骤右半，从任意步骤中心/左侧/右侧离开都一致播放。
- 组件宿主隔离：样式随实例注入且所有选择器（含 `@media`）均以 `.ls-root` 前缀；仅独立演示页 `body[data-ls-standalone]` + `#ls-stage[data-ls-standalone]` 自动挂载，嵌入页不触碰宿主 `html`/`body`/`#app`；`mountEffect` 严格校验容器与配置、暴露 `getConfig()`，同容器重复挂载先销毁旧实例，无 `innerHTML`，文案全部 `textContent`。
- 交互与性能：触控点击不再残留键盘焦点导致松手不缩回；`prefers-reduced-motion` 支持运行时双向切换；静止态与 reduce 模式自动停 rAF，仅交互/动画期按需续帧；监听仅在组件控件聚焦时响应方向键，不劫持宿主键盘/滚轮/触摸滚动。
- 刷新 1280×720 首帧 `snapshot.webp`，更新 README 与版本号至 1.2.0。

## 1.1.0 — 2026-12-09

- 液体层重做：Canvas 2D metaball 场渲染（核心凝胶、rim-light、连续 sheen 三层），灌注前沿带白色流纹，撤退拉丝断颈并可留下游离液珠。
- 被液体覆盖的文字与对勾一律转深色（含当前 hover 枚）；默认文案换成游戏向「立即预约 / 下载游戏 / 创建角色」，steps 2–5 与每步色相见 `window.EFFECT_CONFIG` / `mountEffect` 配置。
- 接入 GAMEWEB-CONTRACT：`window.mountEffect(container, config) -> { destroy, update }`，自适应父容器与 DPR，destroy 释放全部帧循环与监听。

## 1.0.1 — 2026-11-19

- 触控松手后液体缩回 Payment，与鼠标离开一致。键盘焦点仍停在当前步。

## 1.0.0 — 2026-11-19

- 按原帖视频复刻液态步骤：三枚玻璃胶囊，液体粘向指针所在的一步，离开后缩回 Payment。
