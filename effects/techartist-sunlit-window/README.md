# 窗光里的浅色 / 深色
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：@techartist_
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/techartist_/status/2118468855303647707
- 素材 ID：2118468855303647707
- 版本：1.0.1

## 复刻说明

自包含单页，无外链。原帖是 26 秒视频（站点完整 `video.mp4` 为 404，短预览约 8 秒）。对照原片和海报，可见的是一间对着窗户的房间落地页：墙和地面有阳光色块，左上文案，底部时间拨盘，以及浅色 / 深色切换。

片中能读出的文案：标题 “a web page in a sunlit window”，“Good morning.”，正文 “This page is a window. Whatever it shows, the sun carries into the room.”，按钮 “Flip the switch.”，说明 “Light mode lets the morning in, dark mode blocks it.” 后半句在压缩画面里较糊，已做成可改文案。落款是 2026 Techartist。

拨盘在约 9:30 am 停留，随后往清晨拨（读到约 8:17、8:07、6:36）。大约 5 秒切到深色，阳光被压暗；约 21 秒再回到亮的房间。拨盘可拖、可键盘调节，范围收在片中出现过的清晨时段 6:00–10:00。深色会把晨光压暗，而不是另做一套未出现的界面。

换品牌只改脚本顶部 `BRAND`：名字、年份、各段文案和 `accent`。系统开启减少动态效果时，颜色和光斑立即到位，不做过渡。

`preview.webm` 是打开 `code/index.html` 后等页面加载完、视口停在 1280×720，再按页面自己的拨盘和开关录下的：从浅色的 9:30 往清晨拨，切到深色，再切回浅色。1280×720、vp9、25fps、300 帧、实测 12.00 秒。开头就是满幅房间；末尾光斑和拨盘仍在变。不是把原片重编码。`duration_s` 按这段时长四舍五入记为 12。
