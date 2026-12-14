# 滚动网格重排
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：codrops
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/codrops/status/2116473151584436394
- 素材 ID：2116473151584436394
- 版本：1.1.1

## 复刻说明

- 原帖是 Codrops 更新后的 Scroll-Based Layout Animations。仓库 [codrops/ScrollBasedLayoutAnimations](https://github.com/codrops/ScrollBasedLayoutAnimations) 为 MIT。已发布预览 `preview.mp4` 约 8 秒、720×406：深色底上，暖色竖幅先拉成一条宽横排，再收向画面中间；片尾一块上蓝下金的大画面铺进画面。
- 本页只做这两段能对上预览的滚动重排。说明文字从画面外移进版面。不补预览里对不上的其余画廊，也不使用原仓库照片；色块是自绘的。
- 向下滚动驱动。系统要求减少动态时，两段都停在终态。

`preview.webm` 是打开 `code/index.html` 后按页面自己的滚动录下的：等视口停在 1280×720 再开录，1280×720、vp9、25fps、300 帧、实测 12.00 秒。画面从满幅高低不一的竖幅收到中间，再滚进仍在缩小的整幅，停在它还在动的时候。不是把原片 `preview.mp4` 重编码。`duration_s` 按这段时长四舍五入记为 12。
