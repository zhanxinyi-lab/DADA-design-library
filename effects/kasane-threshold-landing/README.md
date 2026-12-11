# 门槛序章 / 可换品牌的 3D 开场
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：DesignCode (@designcodeio)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/designcodeio/status/2117600197610242498
- 素材 ID：2117600197610242498
- 版本：1.0.2

## 复刻说明

自包含单文件，无外链。对照原帖 8 秒预览里能读到的序章，以及现站开场的操作，不使用原站模型、贴图或角色立绘。

开场是一段程序化夜林：石径、树、花瓣、灯笼和一道门槛。鼠标（或触控拖动）左右张望；页面原生滚动把镜头推向门槛，文案从 “Some doors remember you.” 过渡到 “Even silence has a heartbeat.”，底部有阶段和进度。可跳过序章。声音默认关闭，打开后只在本机合成一段很轻的双音，不加载音频文件。

滚过序章后是落地页骨架：世界、三个名目、三式、三个地区入口，以及在本地画好再下载的几何印记。长传记、对白和原站插画没有照搬。改脚本顶部 `BRAND.name` 可换品牌名；阈值、灯笼色和印记字形也在同一处。

系统开启减少动态效果，或页脚切到 “Motion: still” 时，花瓣和呼吸停住，滚动仍可前进，跳转不再平滑。

`preview.webm` 是打开 `code/index.html` 后按页面自己的操作录下的：1280×720、vp9、25fps、479 帧、实测 19.16 秒。画面先是夜林里的 “Some doors remember you.”（01 — The approach），鼠标左右张望后滚到 “Even silence has a heartbeat.”（02 — The threshold），再滚进落地页，看到世界和三个名目，点开地区看到 The Hollow Shrine，最后写下名字并画出印记。不是把原片 `preview.mp4` 重编码。`duration_s` 按这段时长四舍五入记为 19。录制前要等视口定型再开录；这次开头有 2 帧页面只占左上角约一半、其余是灰底，已裁掉，避免循环时闪一下。同类问题先前也出现在 sable-court-scroll 的错位首帧。
