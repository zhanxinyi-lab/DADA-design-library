# 液态步骤
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：@kaolti（Zsolt Kacso）
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/kaolti/status/2119797138276471067
- 素材 ID：2119797138276471067
- 版本：1.2.0

## 许可

原帖正文是 “Keep going back to liquid! Should I post the link?”。站点目录里的 `code_links` / `code_snippets` 为空，帖子没有附上代码、素材包或开源许可。这里不声称拥有许可。本目录不收录原视频、海报或截图，页面是按公开预览里能看到的反馈自行编写的。

## 复刻说明

对照站点已发布预览 `assets/2119797138276471067/preview.mp4`（720×540，实际 8.0 秒；目录里的 `duration_s` 写成 16）逐帧看过：

- 深色折面上横排三枚玻璃胶囊（原帖文案 Payment、Review、Confirm；这里默认换成游戏文案「立即预约 / 下载游戏 / 创建角色」，可用 `window.EFFECT_CONFIG.steps` 配置 2–5 步）。白字，未点亮时是暗玻璃。
- 指针从 Payment 进入后，品红液体从左侧灌满这一枚，顶上有一条亮边，外面有一圈光。
- 指针继续往右，液体拉出细颈粘到下一枚；被液体盖住的文字和对勾转深色（文字 #0e0009、对勾 #0a0006，两枚色相上的对比度均 ≥4.5:1），包括指针还停在上面的那一枚。指针已经离开的步骤，文字收成深色对勾；当前枚仍显示文字。
- 指针移到 Confirm 边缘时，Payment 和 Review 都已是对勾，并被同一团液体连在一起；Confirm 仍是暗玻璃，液体刚碰到它的左边。
- 指针离开这排按钮后，多出来的液体缩回 Payment，Payment 保持点亮和对勾。

这里把整排放到画面中间，避免窄屏被裁掉。不画假光标，背景折面是另画的，不是原片截图。鼠标滑过、触控按住，或 Tab 聚焦后用方向键，都会带动同一团液体。鼠标离开、触控松手后都缩回第一枚；键盘焦点还在某一步上时不缩。`prefers-reduced-motion` 时液体直接到位，不再滑行，且运行中双向切换会立即按当前状态重绘。触控横向滑动（`touch-action: pan-y`）可在步骤间连续拖动，纵向滑动仍交给宿主页面自然滚动。无外链。

液体层是 Canvas 2D metaball 场渲染（离屏低分辨率算场 + 阈值 + 硬件双线性放大），三层：半透明凝胶体色、1–2px rim-light 轮廓亮线、沿上缘连续 sheen 高光带。灌注 0.4–0.7s、撤退 0.13–0.23s（灌慢退快）；撤退时拉丝变细断颈，可在 gap 里留下一颗游离小液珠。初始态第一枚左端内壁有一颗贴壁水滴。每步可配色相（`steps[].hue`：0 品红系 / 1 紫罗兰系），颈部按水平位置在相邻枚色相之间渐变。全部文案、色彩（背景折面/玻璃/文字/凝胶色相）与流体参数（灌注撤退时长、色相混合、融合半径、摆动频率等）集中在脚本顶部 `CONFIG`；页面默认文案为 DADA 熊猫家园游戏官网语境「立即预约 / 下载游戏 / 创建角色」。配置可在加载前用 `window.EFFECT_CONFIG` 声明，或经 `window.mountEffect(container, config) -> { destroy, update, getConfig }` 覆盖（字段严格校验，未知字段与原型污染忽略；全部文案用 `textContent` / DOM API 写入，不使用 `innerHTML`）。

组件可嵌入任意宿主容器：样式随实例注入 `.ls-root` 内且全部选择器带 `.ls-root` 前缀，不修改宿主 `html`/`body`/`#app` 或样式；只有独立演示页（`body[data-ls-standalone]` + `#ls-stage[data-ls-standalone]`）才自动挂载。对同一容器重复 `mountEffect` 会先彻底销毁旧实例（rAF、ResizeObserver、窗口/媒体查询监听、DOM），`destroy()` 后无残留。静止态与 reduced-motion 会停止 rAF；单帧渲染在 1280×720 下实测均值低于 3ms。
