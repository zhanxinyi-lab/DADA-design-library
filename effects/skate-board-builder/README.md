# 滑板 Board Builder / 实时 3D 定制
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：Cynthia Ugwu (@CynthiiaUgwu)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/CynthiiaUgwu/status/2118021927348346987
- 素材 ID：2118021927348346987
- 版本：1.0.1

## 复刻说明

自包含单文件，无外链。对照原帖 48 秒成片和站点海报 `poster0.jpg`（`/s/rjqagsc0hcqp/assets/2118021927348346987/poster0.jpg`）里能读到的页面结构。站点 `preview.mp4` 只有约 8 秒，`preview.webm`、`preview.gif`、`video.mp4` 为 404，不把这段短预览当成全部。

页面是浅色商店：顶栏为 Skate、Clothing & Accessories、Board Builder、Gift Cards 和购物车数量。左侧是 Custom Build / Recommended，一块可拖动旋转、滚轮缩放的滑板，底部是 “Drag to turn. Scroll to zoom. Click a part to change it.”。右侧是 Select deck、Select trucks、Select wheels，每组三张卡（名称、尺寸说明、价格），底部是 Next 和总价。Next 进入已选清单，每行可 Edit，再 Checkout。

交互按原帖正文，不按占位动画：

- 选板面：图案出现在板面上。
- 选支架：支架落到桥钉上。
- 选轮子：轮子沿轮轴从两端滑入。
- 点 3D 上的板面、支架或轮子，目录滚到对应一组。
- Recommended 里的三套预设会按这个顺序装上一遍。

板面网格、图案、支架和轮子都是程序画的，不是原帖的 Blender 模型，也不是原帖用 GPT Image 生成的板面图。原目录里的品牌和产品名（包括工作室标志、SLAP HAPPY、BRAIN FREEZE、SLOW ROLL、FOUNDRY NINE、NIGHT SHIFT 以及对应价格）没有照搬，换成了结构相同的自拟条目。服装和礼品卡页面原片没有展开，顶栏只保留这些栏目的文字。

系统开启减少动态效果时，零件直接到位，不播放落下和滑入。键盘可聚焦画布，方向键旋转，加号减号缩放。

`preview.webm` 是打开 `code/index.html` 后按页面自己的拖拽、点选、重播装配和 Quiet mirror 预设录下的 1280×720、vp9、25fps、316 帧、实测 12.64 秒画面（方格板面换成弧窗，黑色支架落下，蓝色轮子滑入，再换成字母板面并进入清单，购物车从 0 变为 1），不是原片 `preview.mp4` 的重编码，`duration_s` 按这段时长四舍五入记为 13。
