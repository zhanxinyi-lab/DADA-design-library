# 更新记录

## 1.0.1 — 2026-11-29
- 补上自录复刻页 `preview.webm`（1280×720，vp9，25fps，200 帧，实测 8.00 秒）。打开页面等视口稳定后，按页面自己的动画录下冷蓝 PRO，中途换成余烬，末尾仍在变。目录 `duration_s` 记为 8。效果代码未改。

## 1.0.0 — 2026-11-12
- 首次收录。用上游 MIT 着色器和字母几何做成可预览的单文件光丝字，默认显示 PRO。不含整仓、设置面板和 Mac 壁纸素材。
- 核对 kubai087/pro-threads 提交 1f1e885e7b79c16914bd219e9ef790c65d47d543 的 LICENSE、letters.js、shader.js 和 palettes.js。WebGL 上下文丢失后在恢复时重建资源；暂停时停止 requestAnimationFrame。
