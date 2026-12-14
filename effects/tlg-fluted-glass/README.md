# TLG Fluted Glass
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：the-lazy-god
- 分类：3D
- 状态：has_code
- 许可证：MIT（Copyright (c) 2024 thelazygod，全文在 code/index.html 顶部注释）
- 原文：https://github.com/the-lazy-god/tlg-fluted-glass
- 上游快照：[upstream/tlg-fluted-glass](../../upstream/tlg-fluted-glass/)
- 素材 ID：tlg-fluted-glass
- 版本：1.2.1

`code/index.html` 是单文件：棱纹着色器和交互逻辑移植自上游 v2.0.0 的 MIT 源码，渲染从 Three.js 改成原生 WebGL，断网也能打开。页面可调棱纹数量、旋转、运动强度、叠层和交互方式（鼠标、滚动、静止）。画面纹理由页面自己画，不使用上游示例图。在自己的项目里用时，可以照上游说明接图片和 Three.js。

`preview.webm` 是打开 `code/index.html` 后等页面加载完、视口停在 1280×720 至少 1 秒，再按页面自己的鼠标和滑块录下的：指针在玻璃上移动，棱纹跟着偏，中途拖了旋转和棱纹。1280×720、vp9、25fps、200 帧、实测 8.00 秒。开头就是满幅棱纹玻璃；末尾仍在变。不是把原片重编码。`duration_s` 按这段时长四舍五入记为 8。
