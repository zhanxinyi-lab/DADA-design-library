# DADA 能量刃 · 滚动拆解
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：Viktor Oddy（@viktoroddy）
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 版本：1.1.1
- 原文：https://x.com/viktoroddy/status/2124665007485116636
- 素材 ID：2124665007485116636

## 复刻说明

自包含单文件，Canvas 2D，无外链字体、图片、脚本或接口。对照素材包 `preview.mp4`：OpenCV 实测 720×406、30fps、210 帧、7.0 秒。7 秒里保留原帖「滚动驱动物体旋转 → 拆解 → 重组落位」三拍节奏，主体与全部可见文案改为 DADA 游戏官网「能量刃 · 拆解台」。

- 主体是一把 Canvas 2D 全自绘的 DADA 能量刃，六个可标注部件：刃身、导光槽、能量核、护手、握柄、尾环；全部部件为路径自绘，不使用图片或外链，也不含原帖餐饮主题的任何元素与文案。
- 默认配色：背景 `#c2412d` → `#f2ede4`，文字 `#ffffff` / `#000000`（每个 progress 在两者中二选一，取与当前背景对比度更高者，不做中间灰字混色），强调/能量 `#ffcf5c`，刃身金属 `#d9e0e8`（高光与暗面由该色派生），深色结构件 `#2b2d31`。
- 默认界面：品牌 `DADA`；顶部链接 `武器 / 结构 / 工坊`；提示 `滚动，或用方向键`；按钮 `看归位`。
- 三拍文案（kicker / phase / title / sub / canvas aria）：
  1. **lift**：`01 / 悬刃 / 悬刃于掌 / 能量沿刃身慢慢亮起 / DADA 能量刃悬在刀架上方`
  2. **split**：`02 / 拆解 / 旋转拆解 / 刃身、护手、能量核与握柄分开并标注 / DADA 能量刃旋转拆开，六个部件分开并带标注`
  3. **settle**：`03 / 归位 / 合刃归位 / 所有部件重新落回刀架 / DADA 能量刃的部件重新组装并落回刀架`
- 进度条 `aria-label` 为 `DADA 能量刃滚动拆解进度`；`aria-valuemin=0`、`aria-valuemax=1`、`aria-valuenow` 四位小数、`aria-valuetext` 为 `lift` / `split` / `settle`。
- 三拍与运动严格对齐：`progress 0–0.33`（转场起点 p=0.335，约 0.33，对齐原帖 f071）保持红底、竖直悬刃（rotation=0、explode=0、phase=lift、标题「悬刃于掌」）；背景过渡 `bgT=span(p,0.335,0.44)`，旋转/爆开 `a=span(p,0.335,0.48)`（0°→150°）；`0.48–0.62` 保持完全拆解与六部件标注（标注自 0.42 起显示到 0.72 前）；`0.62–0.90` 按 ease-out 重组回正落位（0.82 时已回收约 96%，0.90 后终态稳定）；`phaseOf` 在 0.34 切 split、0.82 切 settle，与视觉阶段一致。刀架/底座在 0.58–0.80 浮现。旋转、爆炸位移与背景均为 progress 的纯函数（不含时间累积或补间），正向与反向滚动逐帧可逆连续。

## 原帖逐帧对照结论

OpenCV 读取全部 210 帧（720×406，30fps，7.0s）核对原帖三拍节奏：

- f000–f070（0.00–2.33s）：整屏红底竖直 hero，主体悬起，文案位于左侧；新作 `p=0.00–0.33` 同样为红底竖直悬刃（rotation=0、explode=0、phase=lift、标题「悬刃于掌」），f035/f050/f070 对应 p≈0.17/0.24/0.335，画面仍为红底竖直 hero。
- f071–f171（2.37–5.70s）：f071 起背景开始转场，f075 起主体旋转拆开；f100–f125 为完全拆解与引线标注阶段，f150 起回拢，f171 进入归位过渡；对应 `split`（progress 0.34–0.82，视觉转场自 0.33 开始）：新作约 0.335–0.48 展开旋转至 150°，0.48–0.62 保持完全拆解与六部件标注，0.62–0.90 重组回正。
- f172–f209（5.73–7.00s）：f171 起归位、f190 基本落定、f209 为稳定终态；新作 `settle`（progress 0.82–1），0.82 已回收约 96%，0.90–1.00 稳定显示合刃归位与刀架。

原帖为餐饮主题滚动叙事，本作只保留其滚动帧节奏与拆解/重组运动关系，画面主体、配色、文案与品牌语境全部重新设计为 DADA 能量刃。

## 配置字段与校验

优先级：`DEFAULT_CONFIG` ← `window.EFFECT_CONFIG` ← `mountEffect(el, opts)`。`window.DEFAULT_CONFIG` 可在挂载前读取默认值。仅接受 plain object（数组、字符串、数字、`null` 等整体忽略）。

| 字段 | 默认值 | 校验 |
|---|---|---|
| `pageTitle` | `DADA 能量刃 · 滚动拆解` | 文本，≤48；仅独立打开时写 `document.title` |
| `brand` | `DADA` | 文本，≤24 |
| `links` | `['武器','结构','工坊']` | 0–4 项字符串数组，每项≤12；任一项非法整组回退默认 |
| `hint` | `滚动，或用方向键` | 文本，≤32 |
| `cta` | `看归位` | 文本，≤12 |
| `stageAria` | `DADA 能量刃滚动拆解进度` | 文本，≤64 |
| `phases` | lift / split / settle 三组 | 每组 `kicker`≤4、`phase`≤8、`title`≤20、`sub`≤60、`aria`≤64，逐字段校验回退 |
| `partLabels` | `['刃身','导光槽','能量核','护手','握柄','尾环']` | 必须为长度 6 的字符串数组，每项≤12；否则整组回退默认 6 项 |
| `colors` | 7 个默认色 | `bgStart`、`bgEnd`、`inkStart`、`inkEnd`、`accent`、`blade`、`dark` 每个必须匹配 `#RGB` 或 `#RRGGBB`，非法字段单独回退 |
| `trackHeight` | `360vh` | 必须匹配 `/^\d{2,4}vh$/` 且数值 120–800，否则回退 `360vh` |

文本统一要求：必须为字符串，`trim` 后非空、长度不超过上限、不含控制字符 `[\u0000-\u001f\u007f]`、不含 `<` 与 `>`；单字段非法只回退该字段默认值，不影响其他合法字段。`getConfig()` 返回配置深拷贝，`update(next)` 按同一规则合并并刷新画面。

防 XSS：所有配置文案只通过 `textContent`（DOM）或 Canvas `fillText` 写入；脚本内不存在 `innerHTML`、`outerHTML`、`insertAdjacentHTML`、`document.write`、`eval` 或配置拼接；未知字段（如 `html`、`innerHTML`）直接忽略。

## 挂载契约

- 独立打开：页面自带静态 `[data-dada-standalone]` 标记且 `window.EFFECT_DISABLE_AUTOMOUNT !== true` 时，自动挂载到自带容器；嵌入宿主页没有该标记时不会自动挂载，由宿主调用 `window.mountEffect(el, opts)`。
- 返回值：`{ getConfig(), update(next), setProgress(p), destroy() }`。
  - `getConfig()` 返回当前配置副本。
  - `update(next)` 合并并校验下一份配置，立即重绘，返回句柄本身。
  - `setProgress(p)` 直接设置 0–1 进度并同步绘制，返回句柄本身。
  - `destroy()` 幂等：取消 rAF、移除 window `scroll` / `resize` 监听、`matchMedia` change 监听、`ResizeObserver`、按钮与元素事件，移除自建 DOM，释放 canvas 宽高与引用，不残留定时器、监听或帧循环。
- 同一容器重复挂载会先销毁旧实例；不同容器互不影响；旧 handle 的 `destroy()` 不会误删新实例。

## 宿主隔离与无障碍

- 独立页重置样式只作用于静态类 `html.cns-standalone` / `body.cns-standalone-body`；脚本不向 `body` / `html` 写 style，不移动、隐藏或改写宿主 `#app`，背景只在 canvas 与组件根容器内绘制。
- 所有 CSS 选择器以 `.cns-` 为前缀并限定在组件根内（`.cns-track`、`.cns-stage`、`.cns-copy` 等），不写裸 `*`、`body`、`html`、`canvas`、`header`、`h1` 等全局规则。同页可同时挂载多个实例，样式与状态互不串。
- 滚动机制：`.cns-track`（高度由 CSS 变量 `--cns-track-h` 控制，默认 360vh）+ `.cns-stage`（`position: sticky; top: 0; height: 100vh/100svh`）；只有 passive 的 window `scroll` 监听，用 rAF 合并一帧，`progress = clamp(-trackRect.top / (trackHeight - viewportHeight), 0, 1)`。已移除全部 wheel / touchmove / preventDefault 与全局 keydown 监听；页面停在某处即停在该帧，无补间、无自动滚动、空闲不保留 rAF。CTA「看归位」仅在用户点击时调用一次 `window.scrollTo` 把窗口滚到轨道终点。resize 由 `ResizeObserver` + passive `resize` 刷新布局与当前帧。
- 无障碍：舞台 `role="progressbar"` 同步 aria 值与 `aria-valuetext`；按钮为原生 `<button>` 可键盘聚焦；canvas 带随阶段更新的 `aria-label`；保留 `:focus-visible` 焦点样式。`readScrollProgress` 对页底做 1px 容差夹紧（`rect.bottom <= vh + 1` 或 `raw >= 1 - 1/denom` 返回精确 1），滚到页底与 CTA 点击均得到 `1.0000`。顶栏品牌/相位在窄屏可收缩并省略，CTA `flex-shrink: 0` 完整可见。
- 对比度：任意 progress（0–1，步长 0.001）下所有可见文案（标题/kicker/phase/sub/顶栏 mark/links/CTA/hint/canvas 标注）最低对比度实测 4.583:1（p=0.349），满足 ≥3:1 硬门禁且默认正文/按钮/顶栏全部 ≥4.5:1；详见 QA 证据 `contrast-analysis.txt`。

## 窄屏、减少动态与性能

- 窄屏：360 / 390 / 430px 实测无横向溢出、无文字重叠与裁切；标题使用自适应字号，≤640px 隐藏顶部 links；顶栏在合法上限配置（brand 24 / phase 8 / cta 12）下品牌与相位省略收缩、CTA 完整可点；CTA 触控高度 44px；触摸滚动完全自然（`touch-action: pan-y`，不阻拦页面滚动）。
- 减少动态效果：`prefers-reduced-motion: reduce` 初始直接绘制归位终态（progress=1），不滚宿主页面、不调用 `window.scrollTo`、不申请常驻 rAF；运行期双向同步：reduce→no-preference 立即按当前自然滚动位置恢复驱动，no-preference→reduce 立即原地画终态且不移动滚动条；监听在 destroy 时清理。
- 性能：1280×720 连续 240 次同步 `setProgress(0..1)` 实测平均约 0.24ms、p95 约 0.40ms（Windows 11，Node 24，Playwright 无头 Chromium，deviceScaleFactor=1），远低于单帧 ≤8ms 目标；Canvas 绘制禁用 `ctx.filter`、`ctx.shadowBlur` 与实时滤镜，空闲不跑空帧。

## 操作

自然滚动页面或使用方向键/翻页键驱动三拍进度；点「看归位」把窗口滚到本段轨道终点。
