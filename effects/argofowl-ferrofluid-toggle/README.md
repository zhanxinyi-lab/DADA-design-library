# 铁磁流体开关
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：@argofowl
- 分类：网页实验
- 状态：video_recreated
- 原文：https://x.com/argofowl/status/2119867622108066283
- 素材 ID：2119867622108066283
- 版本：1.1.0

## 复刻说明

自包含单文件（Canvas 2D，无外链，循环内零 `filter` / `shadowBlur`）。完整还原原帖的拟物 3D 凹槽轨道 + 黑色高反光铁磁流体：

- **点击 / 键盘（Enter、Space）切换**：流体向右急速拉伸（甩出卫星珠）→ 喷发不规则暗色溅射液毯 → 容器内同心金属涟漪扫屏转暗 → 发光铜橙轨道上驻留高密黑色刺冠；关闭时铜光快速熄灭并平滑回弹。
- **按住拖拽**：流体跟手沿轨道滑动，尖刺因表面张力压平，铜光随位移渐亮并拖出游离小珠，松手带阻尼弹簧回弹归位。
- **游戏官网契约**：提供 `GAMEWEB-CONTRACT` 注释头、`window.EFFECT_CONFIG`、`mountEffect(container, config)` / `destroy()`，完全容器化（不溢出全屏 `fixed`），默认文案为「音效」，并在配置中附带「画质（极致 / 流畅）」示例。
- **无障碍与性能**：保留 `role="switch"` / `aria-checked` / `:focus-visible` / `prefers-reduced-motion`；底图与辉光全部离屏预烘焙，仅在 `resize` 时重设 canvas 宽高，稳态停止 `requestAnimationFrame`。

## 来源与许可边界

公开帖作者为 argofowl，正文写 “ferrofluid toggle made with opus 5.5”，并称没有 three.js 或其他外部库、单个 HTML、声音在浏览器里生成。未找到源代码仓库，也没有明确的再使用许可。

本目录只有原创实现。不包含原视频、截帧、音频或作者素材，也没有照搬任何未公开源码。画面与交互依据阶段 1 逐帧拆解（30fps 全画幅分析）。
