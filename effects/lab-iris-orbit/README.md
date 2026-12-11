# 液态虹彩导航轨道 / Lab iris orbit
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：stacked (@stackedlol)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/stackedlol/status/2118198633602625690
- 素材 ID：2118198633602625690
- 版本：1.0.1

## 复刻说明

自包含单文件，无外链。对照原帖 29.1 秒概念片，以及站点上能打开的海报和 8 秒预览。站点 `preview.webm`、`preview.gif`、`video.mp4` 为 404。

深色首屏中央是一枚原创几何标志。左右各一条横椭圆轨道，斜体导航坐在轨道缺口里：左侧 Home、Atlas、Tests，右侧 Labs、Research、Contact。轨道本身是缓慢流动的液态虹彩，靠近指针或键盘焦点时局部变厚、变亮。底部一行是原创短句，不是原片文案。

不使用原品牌名，不描摹原标志路径，也不搬原站脚本。导航里的 Atlas 用来替换原片轨道上的品牌名。系统开启减少动态效果时停在一帧，链接仍可聚焦。点选只更新页内状态，不离开这个页面。

`preview.webm` 是打开 `code/index.html` 后按页面自己的指针靠近和点选录下的：1280×720、vp9、25fps、279 帧、实测 11.16 秒。画面先是没有选中项的液态轨道，再依次点到 Home、Atlas、Labs、Contact，底部短句跟着换成对应说明。不是把原片 `preview.mp4` 重编码。`duration_s` 按这段时长四舍五入记为 11。
