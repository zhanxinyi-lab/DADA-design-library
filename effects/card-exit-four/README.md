# 四种卡片离场
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：枯白啃设计 (@Kubai087)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/Kubai087/status/2119831380276523207
- 素材 ID：2119831380276523207
- 版本：1.1.0

同一页四张 DADA · 熊猫家园游戏官网抽卡 / 销毁反馈卡，各自一种离场：重复 SSR 卡熔毁回收（燃烧）、保底提示橙焰托走（火焰）、十连结果卡碎裂重抽（碎块）、重复限定贴纸撕角回收（撕贴纸）。点掉一张以后，下面的卡片补上空位。

## 许可

原帖没有附上可供再分发的代码或开源许可。这里不声称拥有许可。本目录不收录原视频、海报、截图，也不搬原界面里的品牌、问题文案和花的背景。

## 复刻说明

自包含单文件，无外链。对照的是仓库里的 `preview.mp4`：720×960、30fps、实测 8.00 秒。同目录 `preview.webm` 是 480×640、60fps、6.00 秒。条目里原来的 `duration_s` 写成 13，和这两段文件都不符，这次按 mp4 的实际时长改成 8。

8 秒成片里能看清的是前两种，片尾切到第三种的说明：

- 燃烧：焦痕从落点铺开，先是一条白热的边，过后纸面碳化并烧穿；火焰边缘弹出少量余烬。烧的时候旁边的卡片有一点热浪。
- 火焰：一簇软火从卡片底边升起，把卡片从下往上吃掉并托走；软火画在视口粒子层上，花瓣状透光边缘可以越过卡片顶部。
- 碎块：卡片先短促地撞一下，再裂开。成片里的碎块大约是 36、18 和 9 像素；这页卡片切成约 36–40 像素的主要碎块，中间夹着 18 像素和 9 像素的小块，翻滚落下，落地只弹一次。
- 撕贴纸：成片在 8 秒时停在碎块的说明上，没有撕开的画面。这一项按原帖说的「撕贴纸」做：从右上角（点左半边时从左上角）揭起，沿带斜度的参差边撕走，撕下的角在外层翻卷。

改造时对照原片逐帧修正过的地方：燃烧原先按缓出扩散，半程前就把整张卡烧空，改成线性推进，半程仍能看到焦痕环、白热边和碳化烧穿孔；火焰原先用硬边多边形和卡片内裁剪，改成径向渐变花瓣状软火并在视口粒子层绘制，卡片改为从底边逐步被吃掉并上托；碎块原来只切 3×3 大块，改成约 36–40 像素网格加 18/9 像素碎块，速度和翻滚更接近原片；旁卡热浪去掉 SVG displacement filter，改成轻量 CSS transform / box-shadow，渲染循环里也移除了 `shadowBlur`。

## DADA 语境与配置

页面文案改成 DADA · 熊猫家园抽卡 / 销毁反馈语境，页面标题、说明、aria-label 与 role=status 播报同步更新，不残留原帖品牌、占位词或原界面文案。

新增全局 `DEFAULT_CONFIG` 与 `window.EFFECT_CONFIG` 支持；卡片数据通过 `cards` 数组参数化：

```js
window.EFFECT_CONFIG = {
  brand: "DADA · 熊猫家园",
  title: "抽卡结果卡 · 四种离场",
  description: "……",
  hint: "……",
  stageLabel: "四张抽卡反馈卡，可逐张触发离场",
  resetLabel: "再摆一组结果卡",
  cards: [
    { kind: "burn", name: "重复卡销毁", kicker: "SSR 重复 · 熔毁回收", line: "……" },
    { kind: "plume", name: "保底提示", kicker: "第 89 抽 · 橙焰升腾", line: "……" },
    { kind: "blocks", name: "抽卡结果卡", kicker: "十连结果 · 碎裂重抽", line: "……" },
    { kind: "peel", name: "重复贴纸", kicker: "限定贴纸 · 撕角回收", line: "……" }
  ],
  durations: { burn: 1480, plume: 1360, blocks: 1180, peel: 1280, hit: 70, reflow: 460 }
};
```

配置校验：`kind` 只接受 `burn / plume / blocks / peel` 白名单；`cards` 非数组、空数组或单项非对象 / 非法 `kind` 时回退默认卡片；非字符串、空字符串回退默认文案；超长文案按上限截断（名称 20、眉标 28、正文 72 字）；时长做范围钳制。所有动态文本只通过 `textContent` 与 Canvas `fillText` 写入，配置不会拼进 `innerHTML`，XSS 字符串只作为纯文本显示或回退。

## 挂载契约与性能

- `window.mountEffect(el, opts)` 返回 `{ destroy(), update(nextConfig), replay(), getConfig(), getMetrics(), resetMetrics() }`。`update(next)` 重新校验配置并重建卡片；`replay()` 重摆；`getMetrics()` 返回页内 `performance.now()` 采样的连续 rAF 帧渲染耗时（frames / avgMs / maxMs / p95Ms / avgIntervalMs / maxIntervalMs）。
- 仅独立打开模式（页面自带 `[data-cef-standalone]` 标记）自动挂载；嵌入宿主时只操作传入的 `el`，不改写 body / `#app` 样式、不占用全局 id，CSS 全部作用域在 `.cef-scope` 下。
- `destroy()` 彻底清理 rAF、所有事件监听（matchMedia change、window resize、卡片与重摆按钮事件）、canvas / 离屏 canvas、debris / motes / jobs 及自建 DOM；同一宿主重复挂载会先销毁旧实例。
- 点按 / 触屏点击触发离场；`touch-action: pan-y`，不监听或阻止 `touchmove`，页面纵向滚动与离场动画共存；360–430px 宽无横向溢出、文字在 Canvas 内自动省略不重叠。键盘 Tab / Enter / Space 可达，离场中 `aria-disabled="true"`、焦点转到下一张或重摆按钮，`role=status` 播报状态。
- 系统开启减少动态效果时卡片直接从列表消失，不播粒子、火焰或热浪；动画中途切换 reduce 会立刻停掉当前动画、粒子和热浪并移除离场中的卡片，支持 `matchMedia` 动态响应且 destroy 后移除监听。
- 渲染循环不使用 `filter`、`shadowBlur` 或 SVG filter；实测 1280×800 无头 Chromium 连续 rAF 渲染平均约 0.24–0.30ms、最大 ≤2.6ms，目标 ≤8ms。

## 用在哪些项目

| 项目 | 用的版本 | 什么时候 | 负责人 | 备注 |
|---|---|---|---|---|
| — | — | — | — | 还没有项目用过 |
