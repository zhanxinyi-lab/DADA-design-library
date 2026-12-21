# 阅读起伏与搜索吸球（DADA 图鉴搜索）
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：GreenSock（@greensock）
- 分类：网页交互
- 状态：ai_recreated
- 原文：https://x.com/greensock/status/2125168311340282300
- 素材 ID：2125168311340282300
- 版本：2.0.0

## 复刻说明

自包含单文件（0 外链），纯 DOM + inline SVG + CSS `transform`，不使用原站字体、标志或手册正文，也不在循环内使用 `filter` 或 `shadowBlur`。默认展示内容已参数化为 **DADA 游戏图鉴 13 枚词条**（去除了旧版「步行笔记」文档壳）。

### 推断与事实边界说明

- `preview.mp4` 实测 8.0 秒、720×462、30fps，仅包含**手册阅读起伏**（t00.3–t02.5）与**情绪板**（t02.5–t08.0），**视频内没有出现球**。
- 封面 `poster0.jpg`（1600×1024）展示了 13 颗贴边贴角分布、中央留空的乳白色立体球与中央搜索行（文字提示 “TYPE WHAT YOU WANT; PUSH THEM AROUND”）。
- **明确标注（推断）**：由于原帖视频未覆盖球搜索动态，**输入关键词后匹配球吸附成紧凑簇的运动轨迹、弹性碰撞与回弹参数系基于 `poster0.jpg` 与提示语的推断设计**，而非逐帧视频测量。
- 视频后半段的情绪板（语义坐标轴、缩放拖拽、框选生成）与 300ms 字母飞散片头不在本组件复刻范围内。

### 关键定量参数（对照逐帧分析）

- **13 枚乳白 3D 球**：直径占舞台宽度 `9.1%–14.8%` 连续变化（非两档），高光 `#FFFFFF`、球心 `#EAEAEF–#FBFBFD`、下缘 `#B1B0B8–#D0CFD6`；纸底 `#E9E9E9` 与球心亮度接近，靠下缘暗环与柔和投影分离；文字经 inline SVG `<textPath>` 贴球面弯曲，墨色高饱和宝蓝 `#2A18C9–#3520D0`。
- **阅读起伏**：滚动速度驱动行级正弦波，`rotate(±2.2°·sin(2πu)) + translateX(±2.5px·cos(2πu))`，滚停后按时间常数 `0.30s` 回正停帧；滚动活跃期叠加水平 4–8px 方向性叠影，静置时清除。
- **游戏图鉴参数化**：全部文案、颜色与词条均集中在 `window.EFFECT_CONFIG`，支持 `window.mountEffect(container, config)` 返回 `{ destroy(), update(nextConfig), setQuery(q) }`。
- **无障碍与性能**：不拦截滚轮（无 `wheel` + `preventDefault`）；支持鼠标/触屏 `pointer*` 推动与键盘 Tab/方向键/Enter/Space 选中；静止自动取消 rAF 停帧；支持 `prefers-reduced-motion: reduce` 直跳终态。

## GAMEWEB-CONTRACT

```js
const api = window.mountEffect(container, {
  paperColor: "#E9E9E9",
  inkColor: "#2A18C9",
  placeholder: "检索 DADA 图鉴词条…",
  entries: [{ title: "世界起源", keywords: "…", size: 0.148, slot: [0.87, 0.70], tilt: -4, arc: -8 }],
  showReading: true,
  showOrbitBadge: true
});
api.setQuery("图鉴");
api.update({ inkColor: "#3520D0" });
api.destroy();
```
