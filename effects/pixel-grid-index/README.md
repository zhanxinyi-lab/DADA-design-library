# 像素网格遮罩溶解揭示 / DADA 新作官网预告
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：obys (@obys_agency)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 版本：1.2.0
- 原文：https://x.com/obys_agency/status/2117308523227001337
- 素材 ID：2117308523227001337

## 许可

原帖是一条站点说明，没有附代码、素材包或再使用许可。目录记录里的 `code_links` / `code_snippets` 为空，也没有许可证字段。许可未核验，本页不声称获得授权。不嵌入原视频、海报、截图，也不使用原站字样或宣传文案。海报画面与全部文案均为 DADA 游戏官网语境重新绘制，是纯色块与 canvas 文字自绘，不是原视频画面。

## 页面说明

自包含单文件，无外链字体、图片、脚本或网络请求，只使用系统字体栈。页面是一张 DADA 游戏新作《回声档案》官网预告海报的像素网格溶解揭示：

- 未揭示层：浅灰纸面 + 通铺细网格线的 DADA 新作官网预告底稿（默认 13 列 × 16 行，对齐 4:5 海报比例；参考原帖实测网格周期约 15 × 14 px、约 12 × 16 格）；含品牌、预告眉题、主标题、副标题、1–4 条 meta 信息与底稿说明。
- 揭示层：DADA 游戏官网红色主视觉，含品牌、新作主标题、副标题、预约/上线信息、CTA 按钮、网址、页脚与网格编号；红色主视觉由左下角进入，沿带多瓣起伏的平滑有机边界向左上、右上推进。
- 遮罩在 13 × 16 网格基础上，每个网格单元内再分 4 × 4 子格做像素级溶解过渡；红色覆盖处网格线消失，未覆盖处网格线通铺。
- 进度 `p` 直接驱动阈值曲线 `smoothstep(0.02, 0.96, p)`，向下滚揭开、向上滚逐帧回退，`0 → 1` 与 `1 → 0` 完全可逆，同一滚动位置画面逐像素一致。
- 独立页使用真实文档纵向滚动（约 280vh 轨道 + sticky 视口），不拦截 wheel / touchmove 自然滚动；揭示节奏默认约 700 ms 对齐原帖实测 0.56–0.67 s 的揭示窗口。

## 交互

- 纵向滚动：真实文档滚动驱动揭示进度，画布 `touch-action: pan-y`，不对 wheel 或 touchmove 调用 `preventDefault`；滚动监听为 passive 并用 rAF 合并，停止滚动后不保留 rAF 循环。
- 反向滚动：同一滚动位置下降/上升画面哈希一致，无状态残留或单向卡死；快速来回滚动后停在同一位置画面确定一致。
- 底部控件坞：固定在底部但不遮挡海报关键文字；通过 ResizeObserver 测量控件坞高度写入 CSS 变量，海报可用区域自动避开。进度条与滚动双向同步，实时更新进度条、阶段文案与 `aria-valuetext`。
- 重播与空格：点击「重播」从 0 播到 1（默认 `durationMs` 700 ms），播放期间不强制劫持页面滚动；用户真实滚轮、触摸或按键输入时停止播放并交还滚动控制。空格播放/暂停，焦点在进度条或按钮上时不拦截。
- 键盘与聚焦：所有控件可 Tab 聚焦，`:focus-visible` 显示清晰焦点环；按钮与滑块触控目标不小于 44 × 44 px。
- 窄屏：360 / 390 / 430 px 宽度下无横向溢出，海报字号按画布宽高自适应并限制最大行数/截断，超长合法配置也不叠字；控件自动换行不挤叠；触摸为原生纵向滚动。
- 减少动态：`prefers-reduced-motion: reduce` 初始与运行期切换均生效，不自动播放、不保留 rAF 循环，仍可滚动或拖动进度条查看，状态文案附带 `reduceNote`。

## 配置字段

`DEFAULTS` 存放全部可见文案、颜色与数值。合并顺序为 `DEFAULTS ← window.EFFECT_CONFIG ← opts`，仅对 plain object 做浅合并；数组、字符串、`null` 等非普通对象直接忽略。

| 字段 | 默认值 | 上限 / 范围 | 说明 |
|---|---|---|---|
| `pageTitle` | `DADA. 新作《回声档案》官网预告。` | 60 | 独立页 `document.title` |
| `brand` | `DADA.` | 24 | 品牌字样 |
| `eyebrow` | `DADA GAME · NEW TITLE 2026` | 40 | 眉题 |
| `headline` | `把下一款游戏，交给想象力。` | 48 | 主标题 |
| `subhead` | `DADA 全新自研新作官网预告上线：预约开启，首曝 PV 与实机情报陆续解锁。` | 90 | 副标题 |
| `metaLines` | 3 条 DADA 预约/上线信息 | 1–4 项，每项 ≤24 | meta 信息数组 |
| `cta` | `立即预约` | 16 | 红色主视觉 CTA 文案 |
| `urlText` | `dada.game/next` | 40 | 红色主视觉网址 |
| `footBrand` | `DADA GAME STUDIO · 2026` | 40 | 页脚品牌行 |
| `gridCaption` | `DADA 新作官网预告 · 网格底稿` | 48 | 网格底稿说明 |
| `scrubLabel` | `揭示进度` | 20 | 进度条标签与控件坞无障碍名称 |
| `replayText` | `重播` | 16 | 重播按钮文字 |
| `hint` | `向下滚动揭开红色主视觉，向上滚动可逐帧回退；空格播放或暂停。` | 80 | 操作提示 |
| `statusUnrevealed` | `网格底稿：滚动揭开 DADA 新作官网主视觉。` | 60 | 起始阶段状态文案 |
| `statusReveal` | `像素网格遮罩正在溶解，红色主视觉逐步显现。` | 60 | 揭示中状态文案 |
| `statusRevealed` | `红色主视觉已完整揭示。` | 60 | 完整揭示状态文案 |
| `reduceNote` | `已开启减少动态效果，不会自动播放，仍可滚动或拖动进度查看。` | 90 | 减少动态附加说明 |
| `canvasAria` | `DADA 新作官网预告海报：网格底稿与红色主视觉的像素溶解揭示` | 80 | 画布无障碍名称 |
| `paper` | `#ece9e2` | `#RRGGBB` | 网格底稿纸面色 |
| `paperShade` | `#dfdbd1` | `#RRGGBB` | 底稿浅色块 |
| `gridLine` | `#cbc6bc` | `#RRGGBB` | 网格线色 |
| `ink` | `#22211d` | `#RRGGBB` | 底稿文字与标记色 |
| `accent` | `#d4242c` | `#RRGGBB` | 红色主视觉主色 |
| `accentDeep` | `#8e1218` | `#RRGGBB` | 主视觉深红装饰色 |
| `accentSoft` | `#f3d9d4` | `#RRGGBB` | 主视觉浅色文字与 CTA 色 |
| `gridColumns` | `13` | 整数 8–24 | 网格列数（行数按 4:5 海报比例约 1.25 倍取整，默认 16 行） |
| `durationMs` | `700` | 整数 400–3000 | 重播/空格播放一轮时长 |

## 非法回退与 XSS

- 字符串字段必须为非空字符串，经 `trim` 后不超过各自上限，且拒绝控制字符（`< 32` 与 `127–159`）与 `<`、`>`；任一字段非法时只回退该字段默认值，不影响其他字段。
- `metaLines` 不是数组、为空、超过 4 项、任一项非法（空串、超长、控制字符、尖括号）时整组回退默认 3 条。
- 颜色必须匹配 `/^#[0-9a-fA-F]{6}$/`；`gridColumns`、`durationMs` 必须为范围内有限整数；非法只回退该字段默认值。
- `update(nextOpts)` 中非法字段被忽略并保留当前值；`update(null / [] / 字符串 / 数字)` 无效果。
- `getConfig()` 返回深拷贝（`metaLines` 为副本），修改返回值不影响实例状态。
- 动态文本全部通过 `textContent` / `createTextNode` / `setAttribute` 写入；画布文字使用 Canvas `fillText`。源码不包含 `innerHTML`、`outerHTML`、`insertAdjacentHTML`、`document.write`、`eval(`、`new Function` 或 `javascript:`。以 `<img src=x onerror=...>`、`<script>`、`<svg onload=...>` 等载荷测试均被拒绝回退且不产生任何 DOM 节点或脚本执行。

## mountEffect 契约

```js
const instance = window.mountEffect(el, opts);
// 返回 { destroy(), update(nextOpts), replay(), getConfig(), getMetrics(), resetMetrics(), setProgress(p), getProgress(), getState() }
```

- `el`：接受 Element 或选择器字符串；`null`、`undefined`、非 Element、空选择器或找不到的节点均抛 `TypeError`。
- `opts`：plain object，按字段校验后合并；非法入参忽略。
- 独立打开：仅当页面存在 `#dada-pixel-standalone[data-dada-standalone]` 时自动挂载，读取 `window.EFFECT_CONFIG` 并同步 `document.title`，在 `html` 上加 `pg-standalone` 类；全局页面样式均限定在 `html.pg-standalone` 之下。
- 嵌入宿主页（无该标记）：不自动挂载，不选中、不移动、不删除、不污染宿主 `#app` 或兄弟节点，不向 `html` / `body` 添加类名或修改标题，仅暴露 `window.mountEffect`。组件样式和 CSS 变量限定在 `.pg-root` 内，实例各自维护状态，不占用任何全局 `id`。嵌入时仅响应目标位于本实例内的空格键，按钮和进度条保留原生键盘行为。
- 同一容器重复 `mountEffect` 会先销毁旧实例；多个容器实例互不干扰。
- `mountEffect` 自建全部实例 DOM（不假设页面已有模板），独立 autoMount 复用同一路径。
- `update(nextOpts)`：合并校验后刷新文案、颜色、网格与节奏并重绘；非法入参忽略；返回句柄。
- `replay()`：回到 0 并播放；`prefers-reduced-motion: reduce` 时只回到 0 不播放。
- `getConfig()` 返回配置深拷贝；`getMetrics()` 返回累计 `{ frames, totalMs, jsTimeMs, avgMs, maxMs }`（每个 paint 计时）；`resetMetrics()` 清零。
- `destroy()` 幂等彻底清理：取消 rAF、清除 timer、移除 window / document / 元素 / MediaQueryList 所有监听、断开 ResizeObserver、清空并释放全部 canvas、移除实例创建的 DOM；独立模式恢复 `document.title` 与 `html` 类；不破坏宿主兄弟节点；销毁后同一容器可再次挂载且无重复监听/重复帧。

## 验证与限制

- 页面自包含：源码扫描零外链、零 `filter` / `shadowBlur`、无 `@font-face`；运行时拦截非 `file:`/`data:`/`blob:` 请求为 0，控制台无报错。
- 逐帧对照：原视频 30 fps、240 帧，揭示从第 77 帧到第 97 帧（约 0.667 s）。参考红面积归一化曲线在归一化时间 0.25 / 0.5 / 0.75 约为 0.12 / 0.53 / 0.88，复刻页在同一进度实测为 0.141 / 0.528 / 0.873，`p=0` 全为底稿、`p=1` 全揭示，严格可逆。证据包含原视频全画幅关键帧、3× 局部对照与复刻页 5 个阶段截图。
- 原帖网格实测：周期约横向 15 px / 纵向 14 px，约 12.07 × 16.14 格；复刻页默认 13 × 16 网格，列宽比例对齐，遮罩每格内 4 × 4 子格像素过渡。
- 反向滚动：同一滚动位置下行/上行画布像素哈希一致；24 次快速来回滚动后回到 0.5 的画面哈希与直接到达一致；滚动位置到进度映射与进度条 / 状态 / `aria-valuetext` 同步。
- 窄屏：360 / 390 / 430 px 无横向溢出，控件均 ≥ 44 × 44 px，控件坞不遮挡海报；360 px 下用接近字段上限的超长合法配置与最大 24 列网格测试仍无溢出；触摸 CDP 滑动真实推动 `window.scrollY`。
- 契约：非法 `el` 全为 `TypeError`；默认 / 全局 / opts 合并、逐字段非法回退、`metaLines` 整组回退、XSS 载荷、多实例隔离、重复挂载替换、destroy 后监听 / rAF / ResizeObserver / timer 全部归零且可无重复重挂，宿主 `#app` 与兄弟节点未变。
- 减少动态：初始 `reduce` 与运行期切换均停止播放、附 `reduceNote`，滚动与重播归零仍可用。
- 性能（无头 Chromium 实测）：1280×720 下 82 帧 setProgress 平均 1.138 ms / 最大 5.2 ms，45 帧重播播放平均 1.449 ms / 最大 3.6 ms；390×844 下 82 帧平均 0.611 ms / 最大 1.2 ms，45 帧重播平均 0.504 ms / 最大 0.8 ms，均低于 8 ms。
- 限制：海报是纯色块与 canvas 文字自绘，不是原视频或原站画面；原帖只有短预览且无代码/许可，许可未核验；边界采用 4 × 4 子格像素溶解，因此近看是像素阶梯而非原帖的连续抗锯齿曲线，但整体推进方向、单连通多瓣轮廓与面积曲线已对齐。
