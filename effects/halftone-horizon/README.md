# 半调光点地平线 · 云海晨曦
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：@pmalay694
- 分类：网页实验
- 状态：video_recreated
- 原文：https://x.com/pmalay694/status/2123426877734031774
- 素材 ID：2123426877734031774
- 版本：1.1.0

## 复刻说明

自包含单文件，无外链、无依赖，clean-room：仅对照原帖预览视频自行实现，未使用 UIBrik 的组件、着色器、字体或许可证，也不声称获得许可。默认文案与视觉语境已替换为 DADA 熊猫家园官网首屏概念（「云海晨曦」），不再保留旧版 `Halftone Horizon / CLEAN-ROOM` 占位文案。

### 对帧结论（来自 `preview.mp4` 8.0s / 240 帧抽帧与 `poster0.jpg`）

- **开场揭示**：f0 为近白 `#fdf8f4`；约 0–1.8s 整条色彩渐变自上而下扫入——顶部先出现橙带，深色夜空随后从顶部压下，f60（2.0s）进入稳定态。实现为 `uv.y + 偏移`，偏移从 1.15 三次缓出到 0，时长默认 1.7s（非简单透明度淡入）。
- **稳定态**：顶部近黑 `#0a0101`，暗部为细小暗红圆点；橙带位于中部（中心 x 处约 y=180–380/540，采样 y260 ≈ `(209,84,38)`、y300 ≈ `(246,125,80)`、y340 ≈ `(251,165,127)`、y380 ≈ `(251,204,185)`）；底部 y≥420/540 过渡到近白 `#fef6f4`。地平线左右高、中间低，边缘阈值比中心高约 0.14H（使用平滑抛物线 + ≤0.004 幅度低频正弦，避免折痕/锯齿）。橙带点隙背景由约 0.06 渐变提高到约 0.84–0.92，读成连续辉光+细点纹而非黑隙颗粒；暗部点隙仍保持 0.06 近黑。
- **网点**：细密方格点阵；960 宽时 pitch≈7px（≈0.0073W），720 宽时≈5.2px；暗部网点直径约 2–3px（960 宽），橙带网点变大近接触仍可见点阵，最下部融为光滑近白。
- **指针透镜**：圆形“鼓起”区域，半径约 0.13–0.15W；暗区圆内网点直径约膨胀至圆外 2 倍（点径上限约 0.35×pitch，保持点间黑隙可见）并提亮为亮红/橙，圆内底色保持近黑不抬升，圆边界柔和；增益乘以 `(1 - smoothstep(0.30, 0.72, t))`，在橙带/白区自动收敛，不洗白画面。
- **拖尾**：指针路径上残留逐渐淡掉的胀大/提亮点阵云。
- **点击波纹**：以指针为中心向外扩散的一圈薄而柔的胀大网点热浪（默认寿命 1.45s，最多 4 圈；wake≤0.02、ring 更宽更柔、点径上限 0.35×pitch），环外/环内底色保持原样，总亮度增益在橙带/白区上限约 0.06，不是粗白甜甜圈也不会形成白亮斑；拖尾仅在指针真实位移时生成，暗区形成一团略胀大（ratio≤0.35）的网点云，背景不抬升。

### 与 1.0.0 基线相比的修复

- pitch 由固定 12.5px 改为按容器 CSS 宽度自适应 `clamp(4.2, width×0.0073, 9.5) × dpr`（1280 宽下约 9.34 CSS px）。
- 橙带不再过早实心、也不再发褐：重排 ramp 采样点并提高橙带点隙背景亮度，中心列 y=.35/.45/.55/.65/.75/.85 实测均值分别约 `(83,19,9)` / `(187,67,28)` / `(240,128,81)` / `(246,175,143)` / `(246,223,211)` / `(254,247,243)`，与原帖 f60 同位置采样最大通道偏差约 11.5；底部在约 .80–.88 融为光滑近白 `#fef6f4`。
- edge 系数 0.17 → 0.135、正弦抖动 0.018 → 0.004，消除地平线折痕/锯齿；新增白场开场自上而下揭示；指针由高斯亮斑改为点阵透镜（暗区约 2 倍网点 + 提亮，橙白区收敛）；点击由粗白环改为柔和扩散热浪涟漪，拖尾/点击不再过曝成白斑。
- 文案层：标题最大 53px、上移至约 12% 高度，副标题 12–14.5px；底部 hint/footer 改为居中纵向堆叠（gap 5px，高度≤460 时隐藏 footer）；开场揭示后段文案淡入，reduced-motion 立即显示终态。
- 全量补齐 `DEFAULT_CONFIG`（深冻结）、`window.mountEffect` 生命周期与宿主隔离、reduced-motion 双向切换与按需停帧。

### 诚实偏差

- 原视频没有清晰展示点击波纹的夸张白环形态，本实现按“网点局部放大 + 提亮 + 衰减”的热浪式处理，属于合理演绎而非逐帧复刻。
- 原视频无标题/文案层；本版按 DADA 官网语境新增品牌、标题、副标题、提示与页脚文案层，排版保持克制不遮挡主画面。
- 指针透镜与拖尾的精确半径/衰减曲线来自静帧与抽帧估计，未逐帧做像素级拟合；本版采用 0.145W 半径与 0.62s 衰减常数。暗区透镜 60×60 实测均值约 `(55,14,6)`、黑隙比例 65%、白像素 0%，与原帖 poster0 透镜区约 `(66,18,10)`、黑隙 59% 接近；拖尾/点击点径上限 0.35×pitch、boostC≤0.06（橙带/白区进一步收敛），点击高温增益上限约 0.06，属于对原帖“柔和热浪”的合理演绎。
- 移动端窄容器（360px）下 pitch 取 4.2px 下限，点阵密度比按宽度严格等比时略密。
- 开场揭示与点击波纹为 WebGL 实时渲染，不同 GPU/浏览器在极窄时间片下可能有个别帧抖动，但稳定态单帧绘制耗时有实测记录。

## GAMEWEB-CONTRACT

- **独立预览**：`code/index.html` 自带 `<body data-effect-standalone>` 与 `html.fx-halftone-standalone` 作用域样式；直接打开时自动挂载到 `body`，给 `html` 添加 `fx-halftone-standalone` 类并把 `document.title` 设为 `pageTitle`。若先设置 `window.EFFECT_DISABLE_AUTOMOUNT = true` 则不自动挂载。
- **嵌入宿主**：`window.mountEffect(container, config)`，`container` 支持元素或 CSS 选择器（找不到抛错）。嵌入模式只向宿主容器追加 `.fx-halftone` 根节点，绝不修改宿主 `#app` / `body` / `html` 的样式、类、属性或已有子节点；也不改 `document.title`。
- **组件根样式**：`.fx-halftone { position: relative; width: 100%; height: 100%; overflow: hidden; isolation: isolate; }`；画布 `position:absolute; inset:0; width/height:100%`。全部组件 CSS 选择器以 `.fx-halftone` 为前缀（独立页仅额外使用 `html.fx-halftone-standalone ...`），无全局 reset、无裸 `*`、无全局 id、无 `position:fixed`，不依赖固定宽高。宿主容器只需给出高度。
- **返回句柄（冻结）**：`{ destroy(), update(nextConfig), replay(), getConfig(), getMetrics(), resetMetrics() }`。
  - `destroy()` 幂等：取消 rAF、断开 ResizeObserver、移除 window/document/matchMedia/canvas 监听、删除 WebGL texture/buffer/program/shader 并 `WEBGL_lose_context`、移除自建 DOM；旧句柄的 `destroy()` 不会误删同一容器上的新实例。
  - `update(nextConfig)` 按 `DEFAULT_CONFIG → window.EFFECT_CONFIG → nextConfig` 重新校验合并，立即刷新文案/配色/参数与重绘。
  - `replay()` 重播开场揭示（reduced-motion 下只清空临时效果并重绘静态终态）。
  - `getConfig()` 返回当前生效配置副本；`getMetrics()` 返回 `{ frames, avgMs, p95Ms, maxMs, lastMs, rafFrames, rafActive, reducedMotion, activeRipples, webgl, fallbackVisible, width, height, dpr, pitchCss, lensRadiusCss }`；`resetMetrics()` 清零统计。
  - 同一容器重复 `mountEffect` 会先彻底销毁旧实例；多个容器可同时独立挂载。
- **输入与滚动**：画布监听 `pointermove / pointerdown / pointerup / pointerleave / pointercancel`，坐标严格用 `getBoundingClientRect()` 的 `clientX - rect.left`、`clientY - rect.top` 换算到设备像素并按 Y 自上而下渲染（无镜像）。画布和根设置 `touch-action: pan-y`，不调用 `preventDefault` 拦截触摸/滚轮纵向滚动，不在 window/document 劫持键盘或滚动。触摸轻点（未移动且未 `pointercancel`）才产生波纹，纵向滑动触发 `pointercancel` 时不误触发点击、不卡死。
- **prefers-reduced-motion**：初始 `reduce` 直接停在稳定终态（跳过开场揭示、关闭环境起伏），不启动持续 rAF；指针移动/点击仍立即重绘，拖尾/波纹活动期间按需 rAF，结束后停帧。运行期 `reduce ↔ no-preference` 双向切换：切回 `no-preference` 重新播放开场并恢复环境动画；切回 `reduce` 立即清空临时轨迹/波纹、静态终态重绘并停止持续 rAF。`destroy()` 移除 matchMedia 监听。
- **降级**：WebGL1 创建失败、着色器编译/链接失败或 `webglcontextlost` 时，释放 GL 资源并展示 `CONFIG.fallback` 文案（同时保留文案层），不白屏。整份源码无 `innerHTML / outerHTML / insertAdjacentHTML / document.write`，所有 DOM 文本均用 `textContent` 写入。

## 配置项（`DEFAULT_CONFIG`，深度冻结）

优先级：`DEFAULT_CONFIG` → `window.EFFECT_CONFIG` → `mountEffect(container, config)`。仅接受 plain object，未知字段忽略；字符串去控制字符、合并空白、移除 `<` `>`、限长后回退/截断；数字仅接受有限数值并 clamp；颜色仅接受 `#rgb` / `#rrggbb`；`palette` 仅接受合法 hex 数组，长度收敛到 2–12 后补齐/截断为 8 段；防 `__proto__` / `constructor` / `prototype` 污染。

| 字段 | 类型 | 默认值 | 校验/范围 |
|---|---|---|---|
| `pageTitle` | string | `云海晨曦 · DADA 熊猫家园` | ≤80 |
| `brand` | string | `DADA · 熊猫家园` | ≤48 |
| `title` | string | `云海晨曦` | ≤48 |
| `subtitle` | string | `拂晓时分，云海在网点间醒来` | ≤96 |
| `hint` | string | `移动指针唤醒晨雾 · 点击泛起涟漪` | ≤96 |
| `footer` | string | `官网概念预览 · 非实机画面` | ≤96 |
| `ariaLabel` | string | 半色调光点地平线画布无障碍描述 | ≤220 |
| `fallback` | string | WebGL 不可用提示 | ≤160 |
| `palette` | string[] | 8 段暗红→橙→近白渐变 | hex 数组，归一为 8 段 |
| `textColor` | hex | `#ffeedf` | 仅 hex |
| `inkColor` | hex | `#682f20` | 仅 hex |
| `backgroundColor` | hex | `#fdf8f4` | 仅 hex |
| `revealDuration` | number | `1700` ms | 0–6000 |
| `lensRadius` | number | `0.145` | 0.05–0.35（相对宽度，另受 0.25H 上限） |
| `lensStrength` | number | `1.0` | 0–3 |
| `trailDecay` | number | `0.62` s | 0.15–3 |
| `rippleDuration` | number | `1.45` s | 0.4–3.2 |
| `rippleSpeed` | number | `0.34` | 0.12–0.8 |
| `ambientAmplitude` | number | `1.0` | 0–2 |
| `pitchScale` | number | `0.0073` | 0.004–0.012 |
| `pitchMin` | number | `4.2` CSS px | 3–8 |
| `pitchMax` | number | `9.5` CSS px | 6–16 |
| `maxDpr` | number | `2` | 1–2 |

WebGL 不可用时上述文案与配色仍实时生效；`getConfig()` 返回生效值。

## 多端 / 性能 / 降级

- 已验证 1280×720 桌面、360 / 390 / 430 窄屏与 360px 嵌入宿主：无横向溢出（`scrollWidth <= innerWidth`），文案不截断、不重叠，不改变宿主结构。
- pitch 自适应公式：`clamp(pitchMin, 容器CSS宽 × pitchScale, pitchMax) × dpr`；默认 1280 宽约 9.34 CSS px，960 宽约 7.0，720 宽约 5.26，360 宽命中下限 4.2。
- DPR 上限默认 2；容器尺寸变化由 `ResizeObserver` 与 window resize 触发重建画布尺寸与 viewport。
- 性能：`getMetrics()` 记录稳定态每帧绘制耗时（frames / avg / p95 / max / last）与 rAF 帧数/运行态；`reduce` 下空闲时 `rafActive=false` 且 `rafFrames` 停止增长，持续 rAF 仅在 no-preference 环境动画或临时拖尾/波纹活动期间运行。
- 断网 `file://` 直接打开可运行，无站外请求；无 console error / pageerror。
- 自测脚本、截图与数据均保存在仓库外 `qa-02-pr/`，不随交付入库。
