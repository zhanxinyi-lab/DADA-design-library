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

- **WebGL SDF 物理折射 + 双静态纹理 + Scissor 局部着色**：初始化/主题/尺寸/items 变更时预烘焙两套静态底图纹理（`uBgInactive` 全部未选中色 / `uBgActive` 全部选中色），切换时仅更新 `uActiveRange` uniform（热路径零 `texImage2D` / `texSubImage2D` 上传）；透明 WebGL Canvas 叠在底层 2D `bgCanvas` 之上，每帧仅对胶囊包围盒与接触影区域启用 `gl.SCISSOR_TEST` 局部着色。片段着色器按 stadium SDF 连续法线对倒角带执行三通道 RGB 折射色散（左/上偏冷、右/下偏暖，对齐原帖 `frame_0010`），平顶区域法线 `(0,0,1)` 保持文字 100% 清晰不畸变；未选中标签显著暗淡。
- **高光与扫光**：四角常驻棱镜小高光（左/上偏冷、右/下偏暖）+ **仅切换触发扫光**（单次扫光周期约 1s，静止时不周期扫光，落定后停帧 0 rAF）。
- **物理形变**：临界阻尼双边（lead/trail）弹簧先伸后收、高度全程恒定（移除 `scaleY` 压扁）、相邻切换峰值拉伸约 `1.28×`、无振荡回弹。
- **交互与契约**：支持点击切换、可选 `autoPlay` 自动轮播参数与键盘 `←` / `→` / `Home` / `End`（无悬停跟随，无拖拽）。统一接入 gameweb 契约：`window.EFFECT_CONFIG` 与 `window.mountEffect(container, config)`，返回 `{ destroy(), update(nextConfig), setActive(index), getState() }`；重复挂载自动先销毁旧实例；`destroy()` 释放 WebGL/rAF/监听并还原宿主容器 `data-theme` 与 `--lgn-accent`；独立打开自动挂载到 `.effect-stage`，支持 `prefers-reduced-motion: reduce`；WebGL 不可用或 shader 编译/链接失败时自动重建新画布降级 Canvas 2D。

这不是 `guanmo-liquid-glass` 的玻璃表面，也不是 `kloss-liquid-glass-type` 的泡泡成字。那两条没有改，也没有搬它们的实现。
