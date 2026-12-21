# 液态玻璃字 / 泡泡成字转场
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：@kloss_xyz
- 分类：网页实验
- 状态：ai_recreated
- 原文：https://x.com/kloss_xyz/status/2116612471880610054
- 素材 ID：2116612471880610054
- 版本：1.3.0

## 复刻说明

参考可用原视频片段的「LIQUID」段：黑场里一道细液面线 → 中间鼓起透明圆顶、拉出脖子后脱离成大泡泡 → 悬浮晃动、吸进两颗小水珠 → 一缩分裂成一串水珠 → 先融成胖胖的软字，再收紧成透明玻璃字。可核对的 9 秒片段结束时仍是玻璃字；片段之外的实心白字定版没有可核对的视频证据，不纳入本版本。

纯 WebGL 着色器（附 Canvas 2D 降级兜底），无外部依赖。默认字是 `DADA`，画面按比例完整放进 `.effect-stage` 容器（不裁边，适配窄屏与嵌入）。

### 游戏官网契约（GAMEWEB-CONTRACT）

- 挂载：`window.mountEffect(container, config)`，返回 `{ destroy(), update(nextConfig), replay(), getState() }`；重复挂载同一容器会先 `destroy()` 旧实例，完整释放 rAF、事件监听、ResizeObserver 与 WebGL 资源。
- 配置：通过 `window.EFFECT_CONFIG` 或 `mountEffect` 第二参传入（浅合并默认值），支持 `word`（默认 `'DADA'`）、`font`、`rim`、`glowA`、`glowB`、`loop`、`autoplay`、`freeze`、`quality`（`'high'` / `'low'`）、`showReplay`、`tapToReplay`。
- 无障碍与交互：遵循 `prefers-reduced-motion: reduce`（停在 `t=8.65s` 玻璃字定版帧，不自动播放）；支持点击/触摸画布或右下角 `REPLAY` 按钮重播；WebGL 不可用、着色器失败或 `webglcontextlost` 时自动切换 Canvas 2D 兜底。
- 网址加 `?freeze=秒数` 可定格检查某一帧。

原片还有音效、HUD 和其它段落，这里只复刻了泡泡成字这一段。

`preview.webm` 是打开 `code/index.html` 后等视口定型，再按页面自己的重播把这段从头走一遍录下的：1280×720、vp9、25fps、210 帧、实测 8.40 秒。画面从满幅深色底开始，液面线鼓起泡泡，吸入小水珠后分裂，再融成玻璃字 DADA；停在字还在收束的时候，开头的灰底小窗和后面停住的尾段都从自录里裁掉。不是把原片重编码，这条也没有 `preview.mp4`。`duration_s` 按这段时长四舍五入记为 8。
