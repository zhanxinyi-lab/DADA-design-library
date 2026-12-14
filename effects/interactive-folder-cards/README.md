# 交互文件夹卡片
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：Damien Ghader (@damienghader)，由 Inspora (@insporadesign) 发布
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/insporadesign/status/2118223952765911533
- 素材 ID：2118223952765911533
- 版本：1.1.2

## 复刻说明

自包含页面，照片和代码放在同一目录。浅灰底上是 2×2 玻璃文件夹，不是线框图标。

画面里的字保持：

- My Files，3 items
- Archives，4 items
- Studio，3 items
- Collection，3 items

合上时，照片在口袋里，上面盖一层磨砂（backdrop-filter 模糊）。左下角是名字和件数，右下角是加号或更多。Studio 是深色口袋，上沿只露出一条纸边。

悬停时，卡片从口袋上沿抽出来，叠成一沓。点一下摊成扇形，按钮变成关闭；再点合上。卡片从口袋后面滑出，不把下一排网格顶下去。

封面没有描原帖插画。code/ 里的 jpg 是本地工作图的缩小副本，只作预览，不是原片素材，许可未核验。系统开启减少动态效果时不做过渡，点按仍能展开。

`preview.webm` 是打开 `code/index.html` 后按页面自己的悬停和点击录的屏：先把 My Files 抽出再摊开，再把 Studio 摊开，最后把 Collection 摊开。1280×720、vp9、25fps、350 帧、实测 14.00 秒，不是原片 `preview.mp4` 的重编码。清单里的 `duration_s` 按这段实测时长四舍五入成整秒，记为 14。
