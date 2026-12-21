# 更新记录

## 2.0.0 — 2026-12-21

- 按 #313 阶段 1 逐帧分析重做为原生 WebGL SDF 物理折射胶囊（移除纯 CSS 渐变/彩虹环/三光斑绕圈/常驻蓝 streak/backdrop-filter）。
- 倒角带实现三通道 RGB 法向折射色散，平顶区域保持文字锐利不畸变，未选中标签降对比度。
- 新增约 1s 周期切向扫光带（切换时激发增强），静止后自动停帧。
- 形变改为临界阻尼双边（lead/trail）弹簧，高度全程恒定（移除 scaleY 压扁），相邻切换 peak stretch ≈1.28×，无振荡回弹。
- 移除 Logo / Branding / UI/UX 英文服务壳，导航项参数化，默认 `首页` / `角色` / `世界观` / `预约`（DADA / 游戏官网语境）。
- 移除悬停跟随，保留点击切换、可选 `autoPlay` 自动轮播参数、键盘导航与胶囊拖拽。
- 接入 gameweb 统一契约：`window.EFFECT_CONFIG`、`window.mountEffect(container, config)` 返回 `{ destroy(), update(nextConfig), setActive(index), getState() }`、`.effect-stage` 自动挂载、`prefers-reduced-motion` 支持与 Canvas 2D 降级（零 `filter` / `shadowBlur`）。

## 1.0.0 — 2026-11-20

- 按预览复刻液态玻璃导航：胶囊在 Logo、Branding、UI/UX 之间滑动，边缘带轻微彩虹折射。
