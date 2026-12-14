# 分形球体导航
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：stacked (@stackedlol)
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/stackedlol/status/2119627630936989732
- 素材 ID：2119627630936989732
- 版本：1.1.0

## 复刻说明

自包含单文件，无外链。原帖正文只提到用分形球导航展示原帖作者的研究项目，没有代码、许可证或仓库链接。站点记录没有 `license` 字段，`code_links` 为空。这里不声称已获许可。

对照的是原帖整段视频（720×788、60fps、约 21 秒）和站点上的 8 秒预览。页面不嵌这段视频、海报或任何原图片。圆、点和字都是当场画的。

### 看得到、并且做进页面的

黑底。左上两行标题（默认 `DADA.` 与副标 `探索未知的世界`，可配）。中间是一颗由圆堆积成的分形球，圆边是细点，球外有两圈更淡的点状环。

三个导航项写在大圆里（默认 `角色` / `世界观` / `预约`，对应原帖作者三个研究项目的位置），高亮是一块带色边和颗粒的液态光斑，会在它们之间流过去。光斑可以同时拉出两块，旧的一块淡掉：

- 第一项在左上，冷色（青到品红），字前有一个十字标记。
- 第二项在右侧，暖色（黄到品红）。
- 第三项在下方，冷色，字前是四个小圆点。

正中还有一个很小的几何标记，原片里它没有被光斑选中，这里也不把它当成第四个导航项。

### 1.1.0 起的 gameweb 组件形态

- 全部文案/行为经 `window.EFFECT_CONFIG` 或 `mountEffect(container, config)` 配置，字段见文件顶部 `GAMEWEB-CONTRACT` 注释：title、subtitle、items（每项 label/href/tone/mark）、autoCycle、cycleMs、background、dragRotate、showTitle、navLabel、onSelect。
- 分形结构固定 3 个种子圆，导航项只取前 3 个，多于 3 个的配置会被忽略（这是圆堆积视觉的结构性约束）。
- `window.mountEffect` 返回 `{ destroy(), update(next), setActive(i) }`；destroy 彻底释放 rAF、计时器、事件监听（AbortController 一次性解绑）、ResizeObserver / IntersectionObserver 与全部自建 DOM，同一容器多实例互不干扰，切路由零泄漏。
- 鼠标/触屏统一 pointer 拖拽：横向或绕圆心拖动整颗球 2D 旋转，松手带惯性衰减；拖动阈值 6px，未超阈值视为点按选中该项。拖动期间暂停自动循环，松手 650ms 后恢复。旋转只做离屏点阵画布的 drawImage 变换，不重算分形。
- 嵌入友好：根节点 `touch-action: pan-y`，竖向滑动正常滚页面；不监听 wheel、不劫持滚动。键盘方向键切换、focus-visible 保留。选中时派发 `effect:select` 事件并调 `onSelect`；item 有 href 时点击才跳转。
- 性能：去掉循环内 `ctx.filter='blur(1px)'`，改为低分辨率光栅化 + 一次性 3×3 盒式模糊柔边；光斑按内容指纹缓存，不变不重算；不可见时（IntersectionObserver / document.hidden）暂停 rAF。实测单帧平均约 0.25ms。
- 系统开启减少动态效果时，停在某一项上，切换是瞬间的，拖拽仍可用但无惯性，不再自动游走。
