# 更新记录

## 1.0.2 — 2026-11-29

- 补上自录复刻页 `preview.webm`（1280×720，vp9，25fps，327 帧，实测 13.08 秒）。从满幅画面开始，末尾几乎停住的帧已裁掉，留下的最后几帧头像还在动。目录 `duration_s` 按这段时长四舍五入为 13。效果代码未改。

## 1.0.1 — 2026-11-12

- 补上已核对的上游固定点：没有 git tag；npm `open-bot-avatar@0.2.0` 的 gitHead 与 `packages/core` 第一次写成 0.2.0 的提交都是 `b59a73ac4be67d45a6756ef22309440b27d87682`。`LICENSE` 与 `packages/core/LICENSE` 是同一 blob `4ef1195fa75986acca3d8516541e557d566bdf1d`，页面注释按该文件逐行收录。
- 轮廓对应关系写进 README：上屏的 ghost、cat 来自 gallery；controller、sprout、mug 来自 `packages/core/src/examples.ts`。没有整仓复制。
- 把无效的 `font: 600 0.92rem/1.2 inherit` 拆成 font-weight、font-size、line-height、font-family。

## 1.0.0 — 2026-11-09

- 首次收录。按原帖和站点海报，用 Open Bot Avatar 0.2.0（MIT）做自包含演示：路径体积、指针跟随，以及闲着、思考、开心。
