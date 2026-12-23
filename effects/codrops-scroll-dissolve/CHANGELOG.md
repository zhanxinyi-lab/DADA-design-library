# 更新记录

## 1.2.0 — 2026-12-23

- 品牌与文案改为 DADA / 熊猫 / 游戏世界观章节语境，清除旧品牌演示壳文案；保留 11 种转场变体 id/key 与滚动驱动交互。
- 实现 `window.mountEffect(container, config)`，返回 `destroy()/update(nextConfig)/replay()`；支持同页多实例、同容器重复挂载先销毁旧实例、独立打开自动挂载并暴露 `window.__dissolveInstance` / `window.__fx`。
- 容器隔离：全部 DOM/查询限定在 container 内，移除全局 `position:fixed`、`body[data-variation]` 与 `document.documentElement` 样式写入；舞台高度改用 `--stage-height`（容器实测 / 独立视口），`.story` 高度 = 舞台高度 × `scrollLength`（默认 2）。
- 性能：去掉 `type` 变体的逐帧 `ctx.filter`，改为离屏预着色画布；渲染循环无 filter/shadowBlur/blur。
- 逐帧对照原帖 `preview.mp4` 修正边缘：`bleed` 暗色墨晕+不规则纸边、`tiles` 白色方块与少量深色菱形、`fray` 加密深浅双色垂丝、`contour` 等高线与锯齿纸边、`marble` 流体色带、`mist` 柔白雾团、`sediment` 层叠短横线/字行（对应原片 STACKS→SOCALCO 边缘）；`type`/`kintsugi`/`roots`/`shavings` 保持既有形态。
- 重新生成 1280×720 的 DADA 新快照 `snapshot.webp`（约 35% 滚动，墨染边缘）。

## 1.1.1 — 2026-11-29

- 补上自录复刻页 `preview.webm`（1280×720，vp9，25fps，250 帧，实测 10.00 秒）。从满幅森林首屏开始，按滚动揭开下一屏，末尾墨水边缘仍在变化。目录 `duration_s` 按这段时长四舍五入为 10。效果代码未改。

## 1.1.0 — 2026-11-06
- 对应 Codrops 原帖的 11 种边缘转场，改为可选样式并由滚动驱动；移除自动滚动，补齐窄屏布局。
- 依据原演示中段帧强化毛边、marbling、kintsugi、roots、sediment 与 wood shavings 的边缘纹理。

## 1.0.0 — 2026-11-02
- 首次收录（AI 复刻）。
