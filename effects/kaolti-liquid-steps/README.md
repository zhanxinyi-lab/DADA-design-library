# 液态步骤
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：@kaolti（Zsolt Kacso）
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/kaolti/status/2119797138276471067
- 素材 ID：2119797138276471067
- 版本：1.1.0

## 许可

原帖正文是 “Keep going back to liquid! Should I post the link?”。站点目录里的 `code_links` / `code_snippets` 为空，帖子没有附上代码、素材包或开源许可。这里不声称拥有许可。本目录不收录原视频、海报或截图，页面是按公开预览里能看到的反馈自行编写的。

## 复刻说明

对照站点已发布预览 `assets/2119797138276471067/preview.mp4`（720×540，实际 8.0 秒；目录里的 `duration_s` 写成 16）逐帧看过：

- 深色折面上横排三枚玻璃胶囊（原帖文案 Payment、Review、Confirm；这里默认换成游戏文案「立即预约 / 下载游戏 / 创建角色」，可用 `window.EFFECT_CONFIG.steps` 配置 2–5 步）。白字，未点亮时是暗玻璃。
- 指针从 Payment 进入后，品红液体从左侧灌满这一枚，顶上有一条亮边，外面有一圈光。
- 指针继续往右，液体拉出细颈粘到下一枚；被液体盖住的文字和对勾转深色（文字 #37002a 系、对勾 #2d0a17），包括指针还停在上面的那一枚。指针已经离开的步骤，文字收成深色对勾；当前枚仍显示文字。
- 指针移到 Confirm 边缘时，Payment 和 Review 都已是对勾，并被同一团液体连在一起；Confirm 仍是暗玻璃，液体刚碰到它的左边。
- 指针离开这排按钮后，多出来的液体缩回 Payment，Payment 保持点亮和对勾。

这里把整排放到画面中间，避免窄屏被裁掉。不画假光标，背景折面是另画的，不是原片截图。鼠标滑过、触控按住，或 Tab 聚焦后用方向键，都会带动同一团液体。鼠标离开、触控松手后都缩回第一枚；键盘焦点还在某一步上时不缩。`prefers-reduced-motion` 时液体直接到位，不再滑行。无外链。

液体层是 Canvas 2D metaball 场渲染（离屏低分辨率算场 + 阈值 + 硬件双线性放大），三层：半透明凝胶体色、1–2px rim-light 轮廓亮线、沿上缘连续 sheen 高光带。灌注 0.4–0.7s、撤退 0.13–0.23s（灌慢退快）；撤退时拉丝变细断颈，可在 gap 里留下一颗游离小液珠。初始态第一枚左端内壁有一颗贴壁水滴。每步可配色相（`steps[].hue`：0 品红系 / 1 紫罗兰系），颈部按水平位置在相邻枚色相之间渐变。页面对外暴露 `window.mountEffect(container, config) -> { destroy, update }`，配置也可在加载前用 `window.EFFECT_CONFIG` 声明。
