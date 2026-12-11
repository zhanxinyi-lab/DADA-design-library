# Hero 背景交互 / 水墨流体文字
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：@nickbakeddesign
- 分类：网页实验
- 状态：ai_recreated
- 原文：https://x.com/nickbakeddesign/status/2116042685043888269
- 素材 ID：2116042685043888269
- 版本：1.1.2

## 复刻说明

自包含单文件。改脚本顶部 `const BRAND` 即可换品牌名、颜色、文案与条目。龙随指针移动，正文逐行绕开龙身重新排布；按住时龙会吐息。键盘可聚焦页面后用方向键引导，按住 Space/Enter 吐息；触屏拖动仅在效果区域接管手势，区域外仍可滚动页面。尊重减少动态效果偏好。参考实现与交互说明：[@nickbakeddesign 原帖](https://x.com/nickbakeddesign/status/2116042685043888269)、[Margin Dragon 演示](https://baked.design/lab/margin-dragon/) 和[实现说明](https://baked.design/fun/html-in-canvas/)。

`preview.webm` 是打开 `code/index.html` 后等视口定型，再按页面自己的驱动录下的：先让龙在字行间自己巡游，再把指针划过正文，让行距绕开龙身，然后按住吐息，松手后龙还在跟着走。1280×720、vp9、25fps、297 帧、实测 11.88 秒。开头就是满幅纸页，末尾龙和绕开的字行仍在变。不是把原片 `preview.mp4` 重编码。`duration_s` 按这段时长四舍五入记为 12。
