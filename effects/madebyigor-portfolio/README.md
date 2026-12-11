# Made By Igor 作品集整段动效
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：Igor Kovačević（@madeByIgor），GSAP Site of the Day
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 版本：1.0.0
- 原文：https://x.com/greensock/status/2125965920547840252
- 素材 ID：2125965920547840252

## 复刻说明

自包含单文件，无外链。滚动、Scramble、God Rays、ghost 叠片和图片地球都写在页面里，没有把 GSAP、Three 或原站字体、贴图打进目录。

对照 madebyigor.com 的公开行为，不是把源码拷过来。

- 青绿场是叠层：底色 `#3DCABE`，黑底 WebGL 用 `exclusion` 叠上去。灰 `#444444` 光盘加 simplex，再走 God Rays（samples 80、decay 1、weight 0.3、exposure 0.6、clamp 0.95、blur）。暂停的浅噪声用 multiply。自绘黑星挡在光前，`rotation.z` 随滚动擦到 5 弧度。相机 fov 35、半径 14，绕指针阻尼 0.09、幅度 0.15。
- Hero 是独立幽灵画布，当前作品叠 8 层（perspective 2.6、tilt 22、ghostOpacity 0.34、opacityDecay 1.4、edgeFeather 1.8）。点左半上一张，点右半下一张，走圆形接缝擦除。开场只有 0.12 秒 snap，之后才可点，不自动轮播六张。About 肖像用同一套叠片，不带镜头。
- SELECTED WORK 是图片地球：先 `#24726b` 黑场，再收到半径 5.5，名单到齐才露出画面，退场再涂黑、放大、旋走、淡出。拖拽带惯性，速度留下拖影。悬停一行时只留该组，其它名字降到 0.4。
- 门口是同一套光：底改黑、混合改 normal、光改 `rgb(233, 13, 64)`、decay 0.92、噪声改 Color Dodge。黑星关掉，一块黑挡板挖掉星形洞和门洞。`SCROLL TO LAB` 的百分比由页脚之后的滚轮观察器推动，不是页面滚动条。到门口为止，不进 Lab 网格。

开了「减少动态效果」时不排动画帧，直接停在当前滚动对应的静止姿态，文字也不再乱码。

原站商用字体、真人照片和客户成片都没有搬进来。标题用系统细衬线。六张作品、肖像和地球上的画面都是页内画的占位，不去读本条目的静帧文件，避免断网打开时出现资源错误。原站文案里的 AVAILABLE WORDWIDE 按页面原文保留。没有做 Flip，也没有 INNER FLOW。
