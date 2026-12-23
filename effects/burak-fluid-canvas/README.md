# 流体布感画布
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：Burak Aslan (@burakaslan)
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 版本：1.1.0
- 原文：https://x.com/burakaslan/status/2123162803578282372
- 素材 ID：2123162803578282372

## 许可

原帖没有附代码、素材包或再使用许可。许可未核验，本页不声称获得授权。不嵌入原视频、海报或截图，也不使用原站项目图片。

## 复刻说明

自包含单文件，默认零外链。clean-room：只对照约 8 秒预览（720×474）和随包静帧里看得到的画面自己写。没有使用原站脚本、着色器、字体或图片。

浅灰白的原画格子铺满圆角画面。指针划过时，格子像软布一样被揽弯，松手后弹回去。格子会在较密的分格、不规则原画墙和更大的区块之间重新划分；导航和底部搜索留在画廊上。

已改为 DADA 游戏原画 / 角色 / 世界观默认语境：导航语义为 `gallery / characters / world`（兼容旧别名 `index / writing / about`），默认 18 个图鉴名称为游戏原画/角色/世界观词汇，左下角 `Debug` 按钮默认隐藏（可通过 `showDebug: true` 或 `debug: true` 开启）。

## 嵌入契约

- 提供 `window.mountEffect(container, config)`，返回 `{ destroy() }`；独立打开页面时自动挂载到 `.effect-stage`。
- `destroy()` 会取消 `requestAnimationFrame`、`ResizeObserver` 及全部事件监听，并解绑图片回调、清理新建节点，支持重复挂载无泄漏。
- 支持通过 `window.EFFECT_CONFIG` 或 `mountEffect` 参数配置：`brand`、`role`、`navs`、`titles`、`tones`、`images`、`items`（`{ title, tone, color, image, img, src }`）、`searchHint`、`showDebug`。有图时按 `cover` 随布面三角形网格形变绘制，无图或加载失败时回退为柔和色块。
- 交互覆盖层使用 `touch-action: pan-y` 与 `pointercancel` 复位，嵌入长页面时不阻断移动端竖向滚动。
- 系统开启 `prefers-reduced-motion: reduce` 时关闭自动重排、空闲起伏与调试卡片旋转，指针仅轻幅带动格子。
