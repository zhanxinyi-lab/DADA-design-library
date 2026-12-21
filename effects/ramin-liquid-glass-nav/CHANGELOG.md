# 更新记录

## 2.0.0 — 2026-12-21

- 按 #313 阶段 1 逐帧分析重做为原生 WebGL SDF 物理折射胶囊（移除纯 CSS 渐变/彩虹环/三光斑绕圈/常驻蓝 streak/backdrop-filter）。
- 倒角带实现三通道 RGB 法向折射色散（左/上偏冷、右/下偏暖，对齐原帖 `frame_0010`），平顶区域保持文字锐利不畸变，未选中标签降对比度；采用底层 2D `bgCanvas` + 上层透明 WebGL `gl.SCISSOR_TEST` 局部着色，并预烘焙 `uBgInactive` / `uBgActive` 双静态纹理，切换时仅更新 `uActiveRange` uniform（热路径零 `texImage2D` / `texSubImage2D` 上传）。
- 新增仅切换触发的切向扫光带（单次扫光周期约 1s，静止时不周期扫光，落定后停帧 0 rAF）。
- 形变改为临界阻尼双边（lead/trail）弹簧，高度全程恒定（移除 scaleY 压扁），相邻切换 peak stretch ≈1.28×，无振荡回弹。
- 移除 Logo / Branding / UI/UX 英文服务壳，导航项参数化，默认 `首页` / `角色` / `世界观` / `预约`（DADA / 游戏官网语境）。
- 移除悬停跟随与无效拖拽命中层 `.lgn-caphit`，保留点击切换、可选 `autoPlay` 自动轮播参数与键盘导航。
- 接入 gameweb 统一契约：`window.EFFECT_CONFIG`、`window.mountEffect(container, config)` 返回 `{ destroy(), update(nextConfig), setActive(index), getState() }`、重复挂载自动清理旧实例、`destroy()` 还原宿主容器 `data-theme` 与 `--lgn-accent`、`.effect-stage` 自动挂载、`prefers-reduced-motion` 支持，以及 WebGL 不可用或 shader 编译/链接失败时重建画布降级 Canvas 2D（零 `filter` / `shadowBlur`）。

## 1.0.0 — 2026-11-20

- 按预览复刻液态玻璃导航：胶囊在 Logo、Branding、UI/UX 之间滑动，边缘带轻微彩虹折射。
