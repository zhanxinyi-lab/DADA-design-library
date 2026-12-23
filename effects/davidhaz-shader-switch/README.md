# 文字故障色差重写 · DADA 熊猫家园
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：@davidhaz
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/davidhaz/status/2123710849655194024
- 素材 ID：2123710849655194024
- 版本：1.1.0

## 复刻说明

自包含单文件，无外链、无外部字体和图片。对照原帖 8 秒预览（720×422、30fps、240 帧）与 4 张海报/静帧做 clean-room 重写：只复现画面中看得到的顶部标签胶囊、全屏按钮、等宽代码、RGB 色差与故障残影重排，以及自上而下清晰重写成另一套文本的节奏。

画面保留近黑圆角面板、顶部双模式胶囊与右上角全屏按钮；代码区为等宽字体 + 行号 + 注释/预处理/正文层次。旧品牌与占位文案全部替换为 DADA / 熊猫世界观游戏官网语境：默认 `GLSL 技术档案`（竹林雾色差着色器），可切换 `WGSL 实时渲染`（家园渲染着色器）；两段代码均为原创示例，用在 DADA 双模式技术/档案展示中。

切换时不会硬切：旧文本先出现 RGB 通道分离（红 #ff4d6d / 青 #7fe9ff 偏移）、水平条带抖动、扫描线与青色柔光（bloom）；随后新文本按行自上而下重写，被覆盖的旧行保留残影并逐渐消失，乱码字符按右侧更高密度替换，约 1 秒后收敛成完整清晰的新代码。自动播放默认先停留 950ms 再切换，之后约每 1.95 秒切换一次；点过任意标签后改为手动选择，不再自动轮播。

原帖抽帧分析：过渡大致出现在 0.40–1.50s、2.50–3.50s、3.80–4.60s、5.30–6.10s、6.60–7.40s；每次以旧文本噪点化、顶部新文本先出现、青色模糊残影居多，新文本完全清晰时扫描线与辉光同步消失。同阶段对比与 3× 放大截图见 本地未入库证据目录 `qa-13-pr381/`。

系统开启 `prefers-reduced-motion: reduce` 时不自动播放，切换直接显示完整代码、无故障闪烁与扫描线；运行期在 reduce ↔ no-preference 间双向切换会立即停帧/恢复自动轮播（未手动锁定自动播放时）。

## CONFIG 与默认值

所有可见文案、代码内容、色彩、故障强度、排版与节奏参数集中在脚本顶部 `CONFIG`（别名 `DEFAULTS`），可通过加载前设置 `window.EFFECT_CONFIG` 或 `mountEffect(container, config)` 覆盖；`update(next)` 会重新校验并重渲染，`getConfig()` 返回深拷贝。文本字段非法字符串（空串、控制字符、`<`/`>`）回退默认；代码字段按纯文本处理（Canvas `fillText` 与 `textContent`，允许 WGSL 的 `<f32>` 泛型写法，仍拒绝控制字符、超行数/超行宽）；颜色只接受 `#rgb / #rrggbb / #rrggbbaa`；数值严格类型与区间校验；非 plain 对象与原型污染键（`__proto__` / `constructor` / `prototype`）不会被读取或写入。

| 字段 | 默认值 | 说明 |
|---|---|---|
| `pageTitle` | `文字故障色差重写 · DADA 熊猫家园` | 独立页标题（嵌入时不改宿主 `document.title`） |
| `regionLabel` / `tabsLabel` | `DADA 熊猫家园 · 着色器双模式文字故障演示` / `DADA 着色器双模式切换` | 组件根与标签组无障碍名称 |
| `brand` / `caption` | `DADA 熊猫家园` / `双模式着色器 · 技术档案 / 实时渲染` | 底部品牌与说明 |
| `initialMode` / `autoPlay` | `archive` / `true` | 初始模式与是否自动轮播 |
| `holdMs` / `transitionMs` | `950` / `1000` | 清晰停留与故障重写时长（ms） |
| `modes.archive.label` / `ariaLabel` / `code` | `GLSL 技术档案` / 切换到 GLSL 技术档案 / 16 行 DADA 竹林雾 GLSL | 技术档案模式文案与代码（最多 24 行、每行 ≤84 字符，拒绝 `<`/`>` 与控制字符） |
| `modes.live.label` / `ariaLabel` / `code` | `WGSL 实时渲染` / 切换到 WGSL 实时渲染 / 14 行 DADA 家园渲染 WGSL | 实时渲染模式文案与代码 |
| `glitch.splitRatio` / `bandCount` / `bandShiftRatio` | `0.18` / `14` / `0.78` | RGB 分离相对字号比例、水平条带数、条带位移比例 |
| `glitch.glyphRate` / `ticksPerSec` | `0.44` / `18` | 乱码替换密度与故障刷新频率 |
| `glitch.bloomAlpha` / `scanOpacity` | `0.55` / `0.62` | 青色柔光强度与扫描线不透明度 |
| `colors.*` | `bg #070807`、`panel #0b0c0b`、`panelBorder #262b26`、`panelGlow #0c1719`、`track #181b18`、`trackBorder #232823`、`controlBorder #333933`、`controlBg #101310`、`controlHover #1c211c`、`text #e9e9e6`、`lineNo #8f9790`、`comment #93a89b`、`cyan #7fe9ff`、`red #ff4d6d`、`bloom #4cc7e6`、`focus #9adfff`、`scan #000000` 等 24 项 | 全部十六进制校验；通过 `.dss-root` 与 `html[data-dss-standalone]` CSS 变量同步到独立页背景、面板光晕、标签/全屏控件与 Canvas 调色板；正文/行号/注释/标签与底色对比度均 ≥ 4.5:1 |
| `typography.*` | `maxFontPx 20`、`minFontPx 9`、`lineHeight 1.58`、`gutterChars 3.4`、`maxWidthRatio 0.84`、`narrowMaxWidthRatio 0.94`、`narrowPx 520` | 代码字号自适应、行号槽宽、窄屏阈值与宽高占比，逐项区间校验 |
| `motionNote` / `fullscreenLabel` / `exitFullscreenLabel` | 中文默认说明 | 无障碍说明与全屏按钮文案 |

DOM 全程使用 `createElement` / `createElementNS` + `textContent` / `setAttribute` 构建，不使用 `innerHTML`、`outerHTML` 或 `insertAdjacentHTML`；配置值不会进入 HTML 解析或 URL。

## 嵌入与 mountEffect 用法

```js
// 独立页由 #stage[data-effect-standalone][data-dss-standalone] 标记自动挂载；嵌入页无 html 标记，不会自动挂载。
const handle = window.mountEffect(document.querySelector('#slot'), {
  caption: 'DADA 双模式 · 自定义说明',
  glitch: { splitRatio: 0.2, bloomAlpha: 0.6 },
  colors: { cyan: '#8ff2ff' }
});

handle.update({ brand: 'DADA 竹林', holdMs: 1200, autoPlay: true }); // update({autoPlay:true}) 可重新开启自动轮播
const cfg = handle.getConfig(); // 深拷贝，修改不影响实例
handle.replay();                // 回到初始模式并重新排自动轮播
handle.getMetrics();            // { avgMs, maxMs, lastMs, frames, width, height, mode, reduced, animating, rafActive, timerActive }
handle.resetMetrics();          // 清空帧耗时统计，便于复测稳态
handle.destroy();               // 幂等：清理 rAF / 计时器 / 监听 / ResizeObserver / Canvas / DOM
```

- `mountEffect` 接受元素或选择器字符串；无效容器或无效选择器抛 `TypeError`。返回 handle 含 `{ destroy(), getConfig(), update(next), replay(), getMetrics(), resetMetrics() }`。
- 同一容器重复挂载会先销毁旧实例；旧 handle 的 `destroy()` 不影响新实例；多容器互不干扰；20 轮挂载/销毁后 `window resize`、`matchMedia change`、`document fullscreenchange` 监听成对移除，DOM 节点归零。
- 嵌入时不改动宿主 `#app`、`body` / `html` 样式或类名、`document.title`，不创建全局 id，不添加 `document` / `window` 级键盘或滚动监听；键盘切换只在标签按钮获得焦点时响应（`ArrowLeft/Right/Home/End` 切换、`Enter/Space` 原生点击）。
- 组件 CSS 选择器全部以 `.dss-root` 开头，独立页规则仅作用于 `html[data-dss-standalone]`；不溢出宿主容器，`touch-action: pan-y` 保留自然纵滚。
- 性能：Canvas 2D 预渲染两种模式的静态文本；故障切换期间只重建单张混合文本帧（18Hz）并在每帧做条带切片合成 + 四分之一分辨率 bloom 放大，DPR 上限 1.5；实测 1280×720 稳态单帧平均约 0.6–0.8ms、最大约 5.6ms（高 DPR 稳态最大约 5.5ms，均 ≤8ms），无 `ctx.filter` / `shadowBlur`、无站外请求。

## 快照来源

`snapshot.webp` 为在 1280×720 视口打开 `code/index.html` 独立演示页、等待初始清晰 `GLSL 技术档案` 首帧渲染后截图，以 webp q82 压缩生成；原始截图与生成脚本保存在 本地未入库证据目录 `qa-13-pr381/`。原帖 240 帧抽帧分析、同阶段 side-by-side 与 3× 局部放大对比、窄屏 360/390/430、嵌入宿主隔离、XSS、重复挂载清理、减少动态效果与性能实测记录同样保存在 本地未入库证据目录 `qa-13-pr381/`（`verification.md`、`verification.json`、`compare/`、`zoom/`）。
