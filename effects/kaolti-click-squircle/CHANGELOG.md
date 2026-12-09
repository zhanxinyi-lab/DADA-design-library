# 更新记录

## 1.1.0 — 2026-12-08

- 补齐统一 gameweb 组件契约：顶部 GAMEWEB-CONTRACT 注释、集中 DEFAULTS 配置（文案/颜色/弹性参数/回调全可替换）、window.mountEffect 返回 { destroy(), update() }；destroy 彻底释放 rAF、WebGL 上下文、事件与 ResizeObserver，可重复调用。
- 默认按钮文案「立即预约」以 DOM 覆盖层叠在方块中心，不画进 shader，pointer-events 不挡命中，字号随方块自适应；颜色经 mix-blend-mode: difference 保持可读。shader 主体/高光/背景色改由 uniform 传入。
- 交互与手感不变：命中判定、按压弹簧参数、prefers-reduced-motion 降级、DPR 上限全部保持原值；改造前后用同一时序截图与帧耗时脚本对照。


## 1.0.1 — 2026-11-28

- 补上打开复刻页后自己录的预览。1280×720、vp9、25fps、281 帧、实测 11.24 秒，时长按整秒记为 11。没有改效果代码，也没有重编码原片。

## 1.0.0 — 2026-11-10

- 按原帖视频复刻圆角点击玩具：按下压扁、鼓起发亮并铺满画面，松开后弹回。
