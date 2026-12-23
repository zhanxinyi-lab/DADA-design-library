# DADA 流动镭射金属字
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：@jh3yy
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/jh3yy/status/2120984619621269553
- 素材 ID：2120984619621269553
- 版本：2.0.0

## 复刻说明

自包含单文件，无外链、零 CDN。原帖正文是 “make it pop: 002”，没有代码、字体或许可证。这里不嵌入原视频，也不使用原站素材。

对照本地预览片（720×720、30fps、约 8 秒）逐帧核对，并按原帖帧的像素统计重新校准：原片是黑底两行大字，第一行和第二行前半是实心白字，第二行末词内部是一层光滑的彩虹镭射金属箔面。箔面有平滑宽幅虹彩带、光泽明暗、低饱和白热高光与柔和彩色泛光；色相以青 / 蓝 / 紫红等冷色为主，亮度全程稳定。旧版高频火焰噪点与偏暗酒红阶段已替换为低/中频流场 + 分段色相映射 + 白热高光 + 泛光贴图的方案；按原帖帧统计校准了亮度均值、冷色主导的色相分布与白热高光面积，采样帧箔面对比度中位最低 ≥4.5:1。泛光与高光的空间形态为近似复刻，远晕宽度与两行等宽排版仍与原帖存在差异。指针靠近末词时，颜色沿指针径向和切向搅动并点亮局部高光，离开后回落，字母里的流动继续。

按 DADA / 熊猫世界观游戏官网语境，默认两行字改为 **DADA / 熊猫 JOY**（末词 JOY 为镭射箔面；字号占比高于旧版，两行左对齐，未强行压成等宽），标题与无障碍文案同步改为 DADA 熊猫 JOY 语境。所有展示文案、颜色、箔面参数、字体族/字重与排版、动作节奏统一收口在 `window.EFFECT_CONFIG` / `mountEffect(container, config)` 的 `CONFIG` 中；配置字段只通过 `textContent` 与 DOM API 写入，不拼接 `innerHTML`，避免 XSS。

组件契约：`window.mountEffect(container, config)` 返回 `{ destroy(), update(nextConfig) }`。独立打开时自动挂载到 `.pf-standalone-host`；嵌入任意宿主容器时不会修改宿主 `html`/`body`/`#app` 样式，也不会在 `document` 上监听键盘或滚动；尺寸变化优先用 `ResizeObserver`（仅在缺少 `ResizeObserver` 时退回 `window.resize`）。所有 CSS 选择器都限定在 `.pf-root` 或 `html[data-pf-standalone]` 前缀内。同一容器重复挂载会先彻底销毁旧实例（rAF、定时器、事件监听、ResizeObserver、matchMedia、WebGL 上下文与自建 DOM）；`destroy()` 可重复调用且无残留。

交互与多端：指针与触摸坐标都按容器实际矩形映射到画布像素，无偏移、无 Y 轴镜像；`touch-action: pan-y` 保留页面自然纵滚。键盘 Tab 可聚焦整组字，焦点有白色焦点环；方向键移动搅动中心，回车/空格沿 JOY 扫描搅动一次再退去，按钮之外的键盘与滚动不受影响。窄屏（360 / 390 / 430px）按容器比例缩放，不横向溢出、不裁切文案。`prefers-reduced-motion: reduce ↔ no-preference` 双向切换时，停帧/恢复流动、圆标与状态文字随之切换并重绘。

渲染与性能：WebGL 着色器使用平滑低/中频流场、三段 fbm 噪声、分段色相映射、稳定化的明暗波形与泛光贴图；WebGL 稳态单帧主线程均值 / p95 远低于 8ms（headless SwiftShader 首轮偶有一次性 GC/软件 GL 同步尖峰）。WebGL 上下文丢失时降级为同一套 Canvas 2D 画面（保留泛光，但为逐像素安全回退、不保证实时帧率），恢复后回到着色器。减少动态时停在固定一帧静态镭射，指针不再搅动，键盘聚焦显示白色圆标与底部状态文字，方向键移动圆标，回车/空格改为「已沿 JOY 字样搅动并退去」。

## 配置字段

- `copy`：`line1` / `line2Ink` / `line2Foil` / `title` / `description` / `ariaLabel` / `srHint` 及聚焦、搅动、方向键、减少动态的状态文案。
- `palette`：`background` / `ink` / `focusRing` / `markStroke` / `markShadow` / `statusText` 六色，以及 `hueShift` / `saturation` / `contrast` / `glow` 箔面调色。
- `foil`：`speed` 流速、`stirRadius` 搅动半径、`stirStrength` 搅动强度。
- `font`：`family` / `weight` / `tracking` / `lineGap` / `wordGap`。
- `layout`：`maxWidthRatio` / `maxHeightRatio` / `padding` / `minSize`。
- `motion`：`pointerFollow` / `nearFollow` / `pulseMs` / `pulseFadeMs`。

## 自查

- [x] 对照原片抽取多帧做同阶段 side-by-side 与 3× 局部放大核验，重做平滑虹彩带、白热高光与泛光
- [x] 默认文案改为 DADA / 熊猫 JOY 语境，配置字段全部通过 textContent / DOM API 写入
- [x] 断网加载零外链、零控制台报错；CSSOM 逐选择器前缀检查全部通过
- [x] 鼠标与触摸指针坐标实测偏差 0px；嵌入宿主不污染样式、不劫持空格/回车/滚动
- [x] 重复挂载只保留一个实例；destroy 后无残留监听、rAF、DOM
- [x] prefers-reduced-motion 双向切换正常；WebGL 丢失时 2D 降级正常
- [x] README 版本 2.0.0，CHANGELOG.md 有对应小节，snapshot.webp 为最新 1280×720 快照
