# 百叶随指针翻开的转角塔楼
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：Brice (@brice_deg)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/brice_deg/status/2120518489022595177
- 素材 ID：2120518489022595177
- 版本：1.1.0

## 复刻说明

自包含单文件，无外链。楼、窗和百叶都是 Canvas 2D 自绘体块，不使用原片照片、原站模型或贴图。

站点预览 `preview.mp4` 实测 8.0 秒、720×720、30fps（登记写约 14 秒，与文件不符）。画面是黄昏里一座转角塔楼：窄的一侧和宽的一侧同时可见，深色窗框里是钢制横百叶。指针靠近时，百叶按窗口成片翻开，近处先动、开得更大，远处后动、角度更小，缝里透出暖黄灯光；离开后按同样的先后合上。

原帖写的是 three.js + WebGPU。这里只用平面几何做出翻开，不声称使用 WebGPU 或 TSL。触摸拖动和鼠标一样带动百叶。系统开启减少动态效果时，停在半开的一帧，不跟指针，也不排动画帧。

## 嵌入契约

- 默认文案已替换为 `DADA REALM` / `世界观 · 塔楼档案 ↗`，可通过 `window.EFFECT_CONFIG` 配置。
- 暴露 `window.mountEffect(container, config)`，返回 `{ destroy(), update(nextConfig), getConfig() }`；独立打开页面时自动挂载到 `.effect-stage`。
- 支持配置标题、感应半径、天空渐变、黄昏薄云开关、塔楼网格与体量（`tower`）及色板（`palette`）。
- 无 `wheel + preventDefault()` 滚轮劫持；指针坐标与画布尺寸均按容器边界自适应；`destroy()` 彻底释放 rAF、`ResizeObserver` 与事件监听。
