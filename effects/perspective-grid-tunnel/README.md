# 透视方格隧道 · DADA 熊猫家园
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：Adeline | AstraOS (@AdelineAstraOS)
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/AdelineAstraOS/status/2120882122441498894
- 素材 ID：2120882122441498894
- 版本：1.1.0

## 复刻说明

自包含单文件，无外链、无外部字体和图片。对照原帖约 8 秒预览（720×900、30fps、240 帧）与 4 张海报/截图做 clean-room 复刻：深色透视方格隧道、鼠标/触摸点亮的橙色像素方块与周围格子衰减、逐字敲出的评价卡片、像素风头像与图标，以及深色信息页脚卡片。原帖品牌名、产品宣传文案、人物姓名与标识均未搬用；画面、头像、图标和文案全部改为 DADA / 熊猫家园游戏官网语境并原创自绘。

页面由三部分组成，沿页面自然纵滚依次可见：

1. **评价主视觉（首屏）**：深色透视方格隧道铺满背景，近处格子更大、远处汇向灭点；指针所在格子变成橙色像素方块，相邻格子按「近亮远暗」扩散点亮，指针离开后慢慢衰减熄灭。卡片内是像素熊猫头像、主创署名与逐字打出的 DADA 竹林家园评价，带打字光标。
2. **DADA 主视觉卡片**：绿色外框内是深色圆角卡片，透视网格汇向中心橙色像素方块，远处格子向薄荷绿过渡；左下两行标题「踏入 / 熊猫家园。」、预约眉题与右下像素熊猫徽记。
3. **页脚卡片区**：三枚自绘像素图标（开放世界 / 熊猫伙伴 / 云端存档）、「家园档案」信息卡（平台、区服、类型、编号与预约状态）及底部品牌/导航文案。

窄屏与嵌入容器会按容器宽度调整列数、纵深、字号与卡片比例，360×640、390×844、430×932 及任意非全屏宿主容器均无横向溢出、无文案重叠裁切；`touch-action: pan-y` 保留自然纵滚，鼠标与触摸指针坐标基于画布 `getBoundingClientRect()` 换算，X/Y 方向与鼠标一致、无 Y 轴镜像。

系统开启 `prefers-reduced-motion: reduce` 时，文字完整显示、隧道停在一帧静态网格（保留默认橙色方块），运行期 `matchMedia` 双向切换会暂停/恢复打字机与动画重绘。

## CONFIG 与默认值

所有可见文案、图标清单、页脚条目、配色与网格参数都集中在脚本顶部 `DEFAULTS`，可加载前设置 `window.EFFECT_CONFIG` 或通过 `mountEffect(container, config)` 覆盖；`update(next)` 同步校验并重渲染，`getConfig()` 返回深拷贝。非法字符串（空串、控制字符、`<`/`>`）回退默认；颜色只接受 `#rgb/#rrggbb/#rrggbbaa`；数值严格类型与范围校验并限制区间；非 plain 对象与原型污染键（`__proto__` / `constructor` / `prototype`）不会被读取或写入。

| 字段 | 默认值 | 说明 |
|---|---|---|
| `pageTitle` | `透视方格隧道 · DADA 熊猫家园` | 独立页标题（嵌入时不改宿主 `document.title`） |
| `regionLabel` | `DADA 熊猫家园 · 透视方格隧道与玩家评价` | 组件根 `aria-label` |
| `brand` | `DADA · 熊猫家园` | 品牌文案 |
| `quote` / `quoteLabel` | 竹林家园评价引言 / `玩家与主创评价` | 打字机完整引言与卡片无障碍名称（上限 280 字符） |
| `authorName` / `authorRole` / `avatarLabel` | `团团 · 竹林主创` / `DADA 熊猫家园 · 世界观与美术` / 像素熊猫头像说明 | 署名区文案与头像 aria-label |
| `typingCps` / `typingDelayMs` / `typingHoldMs` / `loopTypewriter` | `22` / `380` / `5200` / `true` | 打字速度（字/秒）、启动延迟、打完停留与是否循环 |
| `heroEyebrow` / `heroLine1` / `heroLine2` / `heroMeta` | `DADA 熊猫家园 · 官方预约站` / `踏入` / `熊猫家园。` / `开放世界 · 竹林冒险 · 2026 预约开启` | 主视觉卡片文案 |
| `heroLabel` / `heroInnerLabel` / `heroLogoLabel` | 中文默认说明 | 主视觉区域与徽记无障碍名称 |
| `motionNote` | `系统开启减少动态效果时，文字完整显示，画面停在一帧静态网格。` | 屏幕阅读器说明 |
| `icons` | 3 项：`world` / `panda` / `cloud` | `[{id,label,ariaLabel}]`，`id` 仅接受内置枚举，未知回退默认 |
| `footerLabel` / `iconsLabel` / `footerTitle` / `footerBadge` | 页脚、图标组、`家园档案`、`预约中` | 页脚语义与标题文案 |
| `footerRows` | 4 行：平台/区服/类型/编号 | `[{label,value,badge}]`，最多 8 行，非法项跳过 |
| `footerBrand` / `footerNote` / `footerLinks` | 品牌 / 版权 / 3 个导航词 | 页脚底部文案，`footerLinks` 最多 6 项 |
| `colors` | `bg #070807`、`card #1b1b1b`、`text #f2f2ef`、`muted #a6a69f`、`mint #a8e0c5`、`orange #f7931b`、`gridStroke #c6cec4`、`gridFill #b0baae`、`glowLow #161f1c`、`glowHigh #3f544b`、`heroFrame #0d6b4d`、`heroAccent #b8f2d8`、`panel #191919` 等 | 全部十六进制颜色校验；主色通过 `.pgt-root` CSS 变量与 Canvas 调色板同步 |
| `grid` | `cols 14 / colsMedium 12 / colsNarrow 8`、`depth 14 / depthNarrow 11`、`wallRows 5 / wallRowsNarrow 4`、`mediumPx 900`、`narrowPx 430`、`zNear 0.48`、`zFar 18`、`spread 0.42`、`rise 8`、`fall 4`、`focal 0.64`、`vanishY 0.42`、`hotSize 0.84` 等 | 透视网格与能量扩散参数，逐项区间校验 |
| `hero` | `cols 10`、`depth 11`、`wallRows 5`、`focal 0.72`、`vanishY 0.5`、`glowRadius 0.52`、`centerSize 0.055` 等 | 主视觉卡片内的中心光晕网格参数 |

DOM 全程使用 `createElement` / `createElementNS` + `textContent` / `setAttribute` 构建，不使用 `innerHTML`、`outerHTML` 或 `insertAdjacentHTML`，配置值不会进入 HTML 解析或 URL。

## 嵌入与 mountEffect 用法

```js
// 独立页由 #stage[data-effect-standalone] 标记自动挂载；嵌进宿主页面或只加脚本时不会自动挂载。
const handle = window.mountEffect(document.querySelector('#slot'), {
  quote: '“竹林深处，灯火为你亮起。”',
  authorName: '团团 · 竹林主创',
  colors: { orange: '#f7931b' }
});

handle.update({ authorName: '阿竹 · 世界观主笔', typingCps: 28 });
const cfg = handle.getConfig(); // 深拷贝，修改不影响实例
handle.replay();                // 重置打字机与默认橙色格子
handle.getMetrics();            // { avgMs, maxMs, lastMs, frames, cells, lastHotRect, typing, ... }
handle.destroy();               // 幂等：清理 rAF / 计时器 / 监听 / ResizeObserver / Canvas / DOM
```

- `mountEffect` 接受元素或选择器字符串；无效容器或无效选择器抛 `TypeError`。返回 handle 至少含 `{ destroy(), getConfig(), update(next) }`，另附 `replay()`、`isTyping()`、`getMetrics()`。
- 同一容器重复挂载会先销毁旧实例；旧 handle 的 `destroy()` 不影响新实例；多容器互不干扰；20 轮挂载/销毁后窗口 `resize`、`matchMedia change`、`ResizeObserver` 监听均成对移除，DOM 节点归零。
- 嵌入时不改动宿主 `#app`、`body` className、`document.title`，不创建全局 id，不添加全局键盘监听，不劫持 `Space`/`Enter`/滚轮/滚动；指针与 `resize` 监听只在本实例作用域内，组件 CSS 全部以 `.pgt-root` 前缀限定，独立页样式仅作用于 `html[data-pgt-standalone]`。
- 性能：Canvas 2D 预计算每格 `Path2D`、投影点、包围盒与远到近绘制顺序，仅点亮/指针活动期间运行 rAF；实测稳态单帧平均约 0.6ms、最大约 2–3ms（≤8ms），无 `ctx.filter` / `shadowBlur`、无站外请求。

## 快照来源

`snapshot.webp` 为在 1280×720 视口打开 `code/index.html` 独立演示页、等待打字机完整打出评价后的首屏截图，以 webp q82 压缩生成；原始截图与生成脚本保存在 `qa-03-pr/shots/snapshot-1280x720.png` 与 `qa-03-pr/scripts/generate_snapshot.mjs`。原帖 240 帧抽帧分析、同阶段 side-by-side 与 3× 局部放大对比、鼠标/触摸坐标、宿主隔离、XSS、减少动态效果、窄屏与性能实测记录保存在 `qa-03-pr/`（`verification.md`、`verification-results.json`、`compare/`）。
