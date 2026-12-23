# DADA · 熊猫家园 —— 老电视扭曲飞入预览

<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：GreenSock（@greensock）
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 版本：1.1.0
- 原文：https://x.com/greensock/status/2125965920547840252
- 素材 ID：2125965920547840252

## 复刻说明

自包含单文件，零外链。对照预览 `preview.mp4`：OpenCV 实测 720×450、30fps、240 帧、8.0 秒。

本版把叙事语境整体改写为 **DADA · 熊猫家园游戏官网**：青绿色径向扭转风车底上，巨型标题「DADA / 熊猫家园」作为首屏；两张 Canvas 自绘的 DADA 抽象预览卡（熊猫、竹林、山景、星象）从中心以老电视式鼓胀、扭曲、拉伸加白色光晕飞入并上移；中段标题切换为「预约福利 · 版本情报」，大量色块散开；最后所有预览卡向中心聚拢，落定成 4–8 张 DADA 预览卡网格。不使用任何原帖人物照片、作品截图、外链图片或外链字体。

滚轮、触摸与键盘不再被劫持：独立页与嵌入态统一由 `track + sticky stage + 被动 scroll 监听` 驱动，progress 由滚动位置线性映射 0–1。滚动停住即停在当前帧，反向滚动沿同一函数原路回退，无滞回、无阈值跳变。

### 原帖逐帧对照结论

原帖 240 帧（30fps）按 `frame / 239` 归一化到 0–1 进度，关键阶段与复刻映射如下：

| 原帖帧 | 原帖时间 | 原帖阶段 | 复刻 progress | 复刻表现 |
|---|---|---|---|---|
| f0–f5 | 0.00–0.17s | 黑场启动 | p=0 直接首屏 | 为避免滚动起点黑屏，首屏直接给出径向风车 + 大标题；不设黑场遮罩 |
| f6–f15 | 0.20–0.50s | 画面渐显 | p=0.00–0.06 | 风车底与「DADA / 熊猫家园」大标题完整可见 |
| f15–f165 | 0.50–5.50s | 青绿径向扭转风车底 + 巨型标题 | p=0.06–0.64 | 8 扇区风车随进度持续扭转、拉伸，背景贯穿全程 |
| f24–f48 | 0.80–1.60s | 第一张预览卡从中心带白色光晕/老电视扭曲飞入 | p=0.08–0.21 | 第 1 张 DADA 预览卡由中心鼓胀、扭曲、拉伸放大飞入，白色径向光晕随进入衰减 |
| f48–f108 | 1.60–3.60s | 第一张卡上移停留 | p=0.21–0.45 | 第 1 张卡从画面中央上移到上部停留 |
| f108–f120 | 3.60–4.00s | 第一张卡离场 | p=0.45–0.57 | 第 1 张卡继续上移出画并淡出 |
| f120–f162 | 4.00–5.40s | 第二张预览卡从中心扭曲飞入并上移 | p=0.48–0.72 | 第 2 张卡重复老电视扭曲飞入，上移到顶部后退出（p=0.72–0.84） |
| f168–f216 | 5.60–7.20s | 切换标题并散出大量小方块 | p=0.64–0.90 | 大标题淡出，中段标题「预约福利 · 版本情报」淡入；42 个色块从中心散开并旋转 |
| f216–f222 | 7.20–7.40s | 色块继续扩散，卡片开始聚拢 | p=0.86–0.93 | 散块扩散到外围并开始淡出，预览卡从散点位置向网格位置收拢 |
| f222–f239 | 7.40–7.97s | 落定成多张预览卡网格 | p=0.93–1.00 | 4–8 张 DADA 预览卡逐张错峰聚拢、回正并落定成网格 |

对照截图见本地验证产物 `qa-17-evidence/compare/`（1× 左右对照、3× 局部放大、`timeline.md`）与 `qa-17-evidence/compare_result.json`。

## DADA 配置说明

页面暴露 `window.DEFAULT_CONFIG`（只读默认值）与 `window.mountEffect(el, opts)`。优先顺序：`DEFAULT_CONFIG` ← `window.EFFECT_CONFIG` ← `opts` 浅合并。

| 字段 | 默认值 | 校验 / 说明 |
|---|---|---|
| `pageTitle` | `DADA · 熊猫家园游戏官网` | 仅独立页同步 `document.title`；≤60 字 |
| `brand` | `DADA GAME` | 右上角品牌字样；≤32 字 |
| `titleLines` | `["DADA", "熊猫家园"]` | 1–2 行大标题；每行 ≤24 字；非法则整组回退默认 |
| `midTitle` | `预约福利 · 版本情报` | 中段标题，可用 `·` 分成两行；≤30 字 |
| `hint` | `向下滚动，预览卡从中心扭曲飞来。` | 顶部操作提示；≤90 字 |
| `stageLabel` | `DADA 熊猫家园预览卡` | 进度条 ARIA 标签；≤40 字 |
| `statusIdle` | `预览还收在中心。` | 进度 ≤0.035 时 ARIA 文案；≤60 字 |
| `statusMoving` | `预览卡正在展开。` | 中间进度 ARIA 文案；≤60 字 |
| `statusReady` | `预览卡已落定。` | 进度 ≥0.965 时 ARIA 文案；≤60 字 |
| `statusReduced` | `已直接显示落定预览。` | 减少动态启用时 ARIA 文案；≤60 字 |
| `previews` | 6 项（见下） | 数组 1–8 项；每项 `{label, sub, tone}` |

默认 `previews`：

| # | label | sub | tone |
|---|---|---|---|
| 1 | 熊猫家园 | 开放世界 · 预约开启 | teal |
| 2 | 竹林秘境 | 新版本 1.2 情报 | bamboo |
| 3 | 山景营地 | 预约福利 已解锁 | cream |
| 4 | 星象观测 | 限时活动 · 星图 | ink |
| 5 | 竹林小径 | 探索玩法 预告 | coral |
| 6 | 版本情报 | 预约里程碑 奖励 | teal |

每条 `previews` 校验：`label` 为去空白非空字符串且 ≤16 字，`sub` ≤28 字，`tone` 必须是 `teal / coral / bamboo / cream / ink` 之一；任一项非法或数组非数组/空/超过 8 项，整组回退默认 6 项。Canvas 只按配置绘制对应的抽象 DADA 画面，不读取外部图片。

## 配置校验与安全

- 仅接受 plain object（`Object.prototype.toString` 为 `[object Object]`）作为 `EFFECT_CONFIG` 与 `opts`；数组、`null`、字符串、数字、布尔等直接忽略并回退默认，不抛未捕获异常。
- 所有文本字段必须为字符串，去除首尾空白后非空、不超上限，拒绝控制字符（`\u0000-\u001f`、`\u007f`）与 `<`、`>`；非法字段回退默认值。
- `titleLines` 与 `previews` 为整组校验，任一项非法整组回退默认；`previews` 中未知键（如 `html`、`innerHTML`）忽略。
- 动态文本只用 `createElement` / `textContent` / Canvas `fillText`；源码中 `innerHTML`、`outerHTML`、`insertAdjacentHTML`、`document.write`、`eval(`、`new Function`、`javascript:`、`preventDefault`、`ctx.filter`、`shadowBlur`、`touch-action:none` 均为 0 次。
- `getConfig()` 返回深拷贝，修改返回值不会污染实例内部配置；`mountEffect` 传入非 Element 且选择器未命中时抛 `TypeError`。
- 配置校验用例与结果见 `qa-17-evidence/security_config.md` 与 `security_result.json`（42 项全部通过）。

## 挂载契约与宿主隔离

```js
const handle = window.mountEffect(containerOrSelector, opts);
// handle: { destroy(), update(next), replay(), getConfig(), getMetrics(), resetMetrics(), setProgress(p) }
```

- **独立打开**：仅当页面存在 `[data-dada-standalone]` 且未设置 `window.EFFECT_DISABLE_AUTOMOUNT` 时自动挂载到该标记节点，同时给 `html` 添加 `wta-standalone` 类并同步 `document.title`。独立页样式全部限定在 `html.wta-standalone` 下。
- **嵌入宿主**：没有该标记时绝不自动挂载；不查询、移动或改写宿主 `#app` 与兄弟节点；不向 `html/body` 写类名或样式；不新增任何全局 `id`；所有 CSS 以 `.wta-root` 为前缀；所有事件、状态、DOM 限定在实例根节点内。
- **重复挂载与多实例**：同一容器再次 `mountEffect` 会先 `destroy()` 旧实例；旧 `handle.destroy()` 不会误删新实例；多容器实例互不影响，可各自 `update()` 配置。
- **destroy()**：幂等。取消 rAF 与 ResizeObserver 调度、移除 `window` 的 `scroll/resize` 被动监听、移除 `matchMedia` 变化监听、断开 `ResizeObserver`、移除自建 DOM 与 `data-wta-mounted` 标记；销毁后无待执行 rAF、无残留监听，同容器可重新挂载。
- **update(next)**：按 `opts ← next` 重新校验配置并重绘，保持当前滚动进度。
- **replay()**：回到本效果 track 起点（progress 0）并重绘。
- **setProgress(p)**：把宿主窗口滚动到对应线性进度位置并重绘（0–1）。
- **getMetrics()/resetMetrics()**：返回/清零 `frames`、`avgPaintMs`、`maxPaintMs`、`lastPaintMs`、`progress`、`reduced`、`rafActive`。
- **宿主验证**：见 `qa-17-evidence/embed.md`、`host_test.html`、`embed_result.json`；嵌入 360px 宽容器时 `#app` 位置/文本/子节点、`html/body` 类名样式、全局 id 集合均保持不变，宿主滚轮自然滚动、无 `defaultPrevented`。

## 窄屏与触摸

- 支持 360×640、390×844、430×932 及 320px 以上窄屏；`documentElement.scrollWidth <= innerWidth`，无横向溢出；提示文案和 Canvas 标题/卡片均限制在视口内。
- stage 使用 `touch-action: pan-y`，不监听 `touchstart/touchmove`，不调用 `preventDefault`；原生纵向触摸滚动即可推进和回退进度。
- 实测 360/390/430 三档真实滚轮与触摸手势：scrollY 与 progress 单调对应、可达 100% 并反向回到 0，详情见 `qa-17-evidence/mobile.md` 与 `mobile.json`。

## 性能实测

- 1280×800 下用 `performance.now()` 记录滚动全程 60 步 × 3 轮单次绘制：平均 **1.54ms**、最大 **3.00ms**（要求平均与最大均 ≤8ms）。
- 空闲（无滚动）600ms 内新增绘制帧数 **0**，`rafActive=false`；只在 scroll/resize 时用 rAF 合帧绘制，无持续动画循环。
- 径向风车以 320×180 离屏 ImageData 绘制，并用预计算角度/衰减/中心高光表与指数 LUT；DPR 上限 2；不使用 `ctx.filter`、`shadowBlur` 或 SVG filter。
- `prefers-reduced-motion: reduce`：初始直接绘制落定终态且不排 rAF；运行期切到 reduce 立即停帧显示终态；切回按当前滚动进度恢复；销毁时移除 matchMedia 监听。详情见 `qa-17-evidence/perf.md` 与 `metrics.json`。

## 操作

- 桌面：正常滚轮、触控板滚动或滚动条拖动页面；不再劫持滚轮，效果随页面自然滚动线性推进/回退。
- 移动端：原生纵向滑动页面；支持反向滑动原路退回。
- 键盘：保留页面原生滚动按键（方向键 / PageUp / PageDown / Home / End），效果不监听全局 keydown、不抢按键。
- 确定性截图：仅独立页支持 `?at=0`～`?at=1` 或 `?at=0`～`?at=100`（大于 1 按百分数映射）直接定位到对应滚动位置；嵌入态忽略 `?at=`。
- 减少动态：系统开启 `prefers-reduced-motion: reduce` 时直接显示落定网格，不排动画帧。
