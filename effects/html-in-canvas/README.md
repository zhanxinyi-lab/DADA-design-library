# HTML 模块搭建画布
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：@techartist_
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/techartist_/status/2119663776769442122
- 素材 ID：2119663776769442122
- 版本：1.0.2

自包含单文件，无外链。原帖正文只有 “html in canvas”，附带一条 15 秒视频；帖子、作者站点和已公开仓库都没有这份演示的源码或许可证。页面里不使用原画面、商标或版权行。

15 秒原片从中途开始（当时还剩 2 块）。能核对的名称是 Nav、Hero、Form、Gallery、Button。状态在 To place、In your hand、On the page 之间变化。把模块拖近机械手时提示 Bring it closer。停住计时只在进入手的范围后才开始，然后提示 Hold it still and I'll take it，抓住后提示 Caught it!，手再把它放到白板上。只剩 Form 时提示 Placing the form。全部放完后提示 Page complete. Press Ship it，按下后先提示 Shipped.，随后提示 Deployed in 0.4s Probably.。

这里从空白白板开始，方便把视频里出现过的五块都放上去。键盘：Tab 到待放模块，Enter 或空格交给机械手。窄屏时清单改到画布上方，五项放不下时可以横向滑动，拖向画布仍然交给机械手。系统开启减少动态效果时不播放搬运，松手或按键后直接出现在页面上。

`preview.webm` 是打开 `code/index.html` 后自己录的屏：1280×720、vp9、25fps、实测 13.56 秒。画面从空白白板开始，依次把 Nav、Hero、Gallery、Button 拖到机械手边停住，手抓住后放到白板上；只剩 Form 时提示 Placing the form，再拖上去，最后按 Ship it，先出现 Shipped.，再出现 Deployed in 0.4s Probably.。不是把原帖 mp4 重编码。海报和 `preview.mp4` 仍是原帖参考。`duration_s` 按这条自录的整秒时长记为 14。
