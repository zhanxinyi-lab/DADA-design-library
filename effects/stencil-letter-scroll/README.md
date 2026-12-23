# 镂空字母随滚动让开
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：GreenSock（@greensock）
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 版本：1.1.0
- 原文：https://x.com/greensock/status/2125589026262692212
- 素材 ID：2125589026262692212

## 复刻说明

自包含单文件，无外链。对照预览 `preview.mp4`：OpenCV 实测 720×406、30fps、240 帧、8.0 秒。

8 秒里要复刻的是这一小段，不是后面的整页：

- 超大镂空字母先贴在视口下沿。
- 往下滚，字母连续升到顶上，中间没有跳变。
- 色块、简单图形和短说明从字母空隙里穿过去，字母盖住实心部分。

字母默认使用自绘几何镂空字形 **DADA**（支持通过 `window.EFFECT_CONFIG.word` 或 `letters` 替换任意标题字母，同时支持 `captions` / `cardTitles` / `cardTexts` / `footnote` / `letterColor` / `bg` / `trackHeight` / `hint` 参数化）。不使用原站那组单词、说明、照片、字体和时钟插画。

自定义 letters 取前 64 项，每项的 d 须为有效 SVG 路径（最长 16384 字符），无有效项时回退到 word。width 最大为 4096，缺省、非有限或非正值按 200 处理。同一容器再次挂载会自动销毁前一个实例。

采用自然页面滚动驱动（`300vh` `.scroll-track` + `sticky` `.effect-stage` + `passive` scroll 监听），不劫持滚轮、触摸与键盘，可直接作为长页 section 嵌入 gameweb；并提供 `window.mountEffect(container, config)` / `{ getConfig(), update(), setProgress(), destroy() }` 挂载销毁重挂契约。系统开启减少动态效果（`prefers-reduced-motion: reduce`）时直接停在终帧；窄屏 360–430px 下按容器宽高双约束自适应居中，完整可读不裁切。
