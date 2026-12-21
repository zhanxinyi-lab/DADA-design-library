# 液态玻璃导航
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：@RaminNasibov，由 Inspora (@insporadesign) 发布
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/insporadesign/status/2122234333247553965
- 素材 ID：2122234333247553965
- 版本：2.0.0

## 许可

原帖正文是 “Liquid Glass by @RaminNasibov”。没有附上代码、素材包或开源许可。这里不声称拥有许可。本目录不收录原视频、海报或截图，页面是按公开预览里能看到的反馈自行编写的。

## 复刻说明

对照约 8 秒、720×480 的预览逐帧重做，无外链、零 CSS `filter` / `backdrop-filter` / `shadowBlur`。默认导航项为 `首页`、`角色`、`世界观`、`预约`（DADA / 游戏官网通用语境，移除原英文设计服务壳）。

- **WebGL SDF 物理折射**：浅灰/深灰哑光平槽轨道与导航文字绘制在离屏 DPR Canvas 后上传为 `uBgTex`，片段着色器按 stadium SDF 连续法线对倒角带执行三通道 RGB 折射色散（冷/暖沿法向连续过渡），平顶区域法线 `(0,0,1)` 保持文字 100% 清晰不畸变；未选中标签显著暗淡。
- **高光与扫光**：四角常驻小高光 + 约 1s 周期切向扫光带，切换时激发增强，静止后停帧（0 rAF）。
- **物理形变**：临界阻尼双边（lead/trail）弹簧先伸后收、高度全程恒定（移除 `scaleY` 压扁）、相邻切换峰值拉伸约 `1.28×`、无振荡回弹。
- **交互与契约**：支持点击切换、可选 `autoPlay` 自动轮播参数、键盘 `←` / `→` / `Home` / `End` 与按住胶囊水平拖拽（无悬停跟随）。统一接入 gameweb 契约：`window.EFFECT_CONFIG` 与 `window.mountEffect(container, config)`，返回 `{ destroy(), update(nextConfig), setActive(index), getState() }`，独立打开自动挂载到 `.effect-stage`，支持 `prefers-reduced-motion: reduce`，WebGL 不可用时降级 Canvas 2D。

这不是 `guanmo-liquid-glass` 的玻璃表面，也不是 `kloss-liquid-glass-type` 的泡泡成字。那两条没有改，也没有搬它们的实现。
