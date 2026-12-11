# Raenest 卡片选择
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：Abdul_uxui (@abdul_uxui)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/abdul_uxui/status/2115135307129778683
- 素材 ID：2115135307129778683
- 版本：1.0.2

## 复刻说明

自包含单文件，无外链。2026-11-19 核对过原帖和站点预览：原帖只有一张 2160×2700 的静图，文案是 “Choose your card. UI design exploration for @RaenestApp”。没有代码、没有动图。站点 `img0.jpg` 可打开（1600×2000）；`preview.mp4`、`preview.webm`、`preview.gif`、`video.mp4` 都是 404。

静图里能直接读到的是一张浅灰底上的白色手机：

- 状态栏 `9:41`，标题 `Create Card`，返回是一个圆按钮。
- 说明是 “Pick a style for your virtual card. You can spend online in USD and change the look later.”
- 当前样式名是 `Adire Indigo`，副题是 “Inspired by Yoruba resist-dyed cloth”，右侧有勾。
- 一张横卡居中，左边绿卡、右边金卡被画面裁切。卡面能读到 `raenest`、`VISA 7997`、`MEMBER SINCE 2026`、`AYOMIDE BAMISILE`。
- 卡下七个色块，从左到右是黑、锈红、绿、靛蓝（带白勾）、金、牙白、酒红。靛蓝和居中的卡是同一个颜色。
- 底部是靛蓝胶囊按钮 `Continue`。按钮和卡的左右缘对齐。静图没有下一屏。

色块就是这张图里的选择控件，所以点色块、点两侧露出的卡、或按左右方向键，会把对应颜色的卡移到中间。移动没有原片时间轴，只是在换这一帧里已经并排的卡。系统开启减少动态效果时立刻换位，不做滑动。

`Continue` 不打开静图里没有的下一屏，只保留当前选择。返回按钮也不另造上一页。其余六个颜色的样式名，静图没有写，页面只用颜色名，不补文化副题。

人像、布纹和标志图形没有临摹，卡心里是原创的椭圆纹样。`VISA` 只用普通字母，不画标识。没有找到再使用许可，页面不声称已获许可。

`preview.webm` 是打开 `code/index.html` 后先等视口在 1280×720 停稳超过 1 秒，再按色块、方向键、两侧卡的顺序换色录下的：1280×720、vp9、25fps、185 帧、实测 7.40 秒。开头是满幅浅灰底上居中的选卡界面。每 0.5 秒抽一帧，手机壳、标题、色块和按钮都在；末尾三帧金卡还在往中间滑。1.0.1 那条自录在中段丢过手机壳，这次整页重录替换掉了。不是把原片重编码，这条没有可用的 `preview.mp4`。`duration_s` 按这段时长四舍五入记为 7。
