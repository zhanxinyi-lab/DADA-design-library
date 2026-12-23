# 悬停波浪边缘接管五格
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：codrops
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/codrops/status/2116466349337706878
- 素材 ID：2116466349337706878
- 版本：1.2.0

## 复刻说明

对照用的预览在素材目录 `assets/2116466349337706878/preview.mp4`：8.0 秒、约 722×406、240 帧（30 帧/秒）。海报是同目录的 `poster0.jpg`。这个效果目录里没有预览视频文件。发布批次里也没有 `preview.webm`、`preview.gif`、`video.mp4`，条目里这三项是 null。画面中间是稳定的 3 列 × 2 行竖格，左右大边距在整段里不动。

六格会先后各自变化，分界不是一条直线，弯曲大约 30–48 像素，格子里的画面也在跟着挪。能看清进入方向的只有三格：左上从左缘推进，上中从底缘推进，左下从左缘推进。另外三格也在动，但进入方向不稳定，看不出原帖标题里的融化、揭皮、液态玻璃或电视换台。所以页面只复刻这一种波浪边缘接管：上中从底边进来，其余从左边进来。自动巡格的顺序跟预览一样：左上、上中、右上、右下、下中、左下。

代码是自写的单文件，没有使用 Codrops 仓库、GSAP，也没有照搬原片或演示照片。Codrops 仓库的代码是 MIT；演示照片不在这份许可里。

默认文案改为 DADA / 熊猫 / 游戏官网语境：顶部小标「DADA · 立绘展示」，提示「悬停或点按格子，沿波浪边缘接管画面」，无障碍名称「DADA 游戏立绘展示」。默认 6 项依次为 01 熊猫主视觉（左缘）、02 竹林守卫（底缘）、03 竹筏飞车（左缘）、04 静谧竹海（左缘）、05 灵竹符文（左缘）、06 铁甲巨猿（左缘）。

`preview.webm` 是打开 `code/index.html` 后，等页面加载完、视口停在 1280×720，再让页面自己按左上、上中、右上、右下、下中、左下巡格录下的一轮：1280×720、vp9、25fps、250 帧、实测 10.00 秒。从满幅六格开始，结尾停在左下那格波浪边缘还在从左边推进的时候，没有静止尾段。不是把原片 `preview.mp4` 重编码。`duration_s` 按这段时长四舍五入记为 10。

## 配置与挂载契约

- 配置优先级：`DEFAULTS` → `window.EFFECT_CONFIG` → `mountEffect(el, opts)` 的 `opts`，浅合并；非对象、null、数组等非法顶层会被忽略，不抛错。
- 可配字段：
  - `eyebrow`：顶部小标，trim 后 1–40 字符，默认「DADA · 立绘展示」。
  - `hint`：提示语，trim 后 1–60 字符，默认「悬停或点按格子，沿波浪边缘接管画面」。
  - `ariaLabel`：根节点无障碍名称，trim 后 1–60 字符，默认「DADA 游戏立绘展示」。
  - `items`：数组，1–6 项，默认 6 项。严格 all-or-nothing：非数组、长度为 0 或超过 6、任一项不是普通对象、或任一 `name` 缺失/非法（非字符串或 trim 后不在 1–24 字符）时，整个 `items` 回退默认 6 项。
    - 每项字段：`{ index?, name, note?, edge? }`。
    - `name`：必填字符串，trim 后 1–24 字符。
    - `note`：可选字符串，trim 后 1–32 字符；缺省、非法或空时按该项 `edge` 生成「从底缘进入」或「从左缘进入」。
    - `index`：可选字符串，trim 后 1–4 字符；缺省或非法时该项回退按位默认编号 `01`…`06`。
    - `edge`：可选，只接受 `'left'` 或 `'bottom'`；缺省或非法时该项回退该位默认方向 `[left, bottom, left, left, left, left]`。
  - 条目少于 6 项时仍按 3 列网格渲染实际条目数，自动巡格只在已配置条目间循环；默认 6 项保持 3×2。
- `window.mountEffect(containerOrSelector, opts)`：支持 `HTMLElement` 或选择器字符串；找不到容器抛 `TypeError`。返回 `{ destroy(), update(nextOpts) }`。
  - `update(nextOpts)`：把新配置浅合并进当前 `opts` 后重新校验，重建文案与条目；非法顶层忽略，监听与循环保持正确清理。
  - `destroy()`：幂等；取消 rAF 与临时定时器，移除全部格子监听、document 级 `pointerdown` / `visibilitychange` 监听与 `matchMedia` 的 `change` 监听，移除本实例 DOM 与容器实例标记，不删除容器原有其他子节点。
- 所有 DOM 由 `mountEffect` 在传入容器内创建（根节点 `.lb-root`），全部 CSS 作用域到 `.lb-root`，不写 `html` / `body` 全局样式，不出现、查询或修改宿主 `#app`。核心脚本不写死宿主 `#app`。
- 独立打开页面时脚本只在存在 `[data-dada-standalone]` 标记的专用挂载点 `#dada-hover-standalone` 上自动挂载，根节点带 `.lb-root.lb-standalone` 铺满视口并允许纵向滚动。嵌入式宿主没有该标记时只暴露 `window.mountEffect`，不自动挂载、不改动宿主节点。同一容器重复挂载会先销毁旧实例；同页多容器实例互不干扰。

## 交互与无障碍

- 桌面鼠标：`pointerenter`（仅 `pointerType === 'mouse'` 且 `matchMedia('(hover: hover)').matches`）激活接管，`pointerleave` 收回。
- 触摸与混合设备：点按格子切换接管/收回，点另一格切换，点格子外收回；hover 只在鼠标悬停能力下生效，避免 `pointerenter` 与 `click` 双触发。根节点与格子设置 `touch-action: pan-y`，不 `preventDefault`，不劫持纵向滚动。
- 键盘：Tab 聚焦格子触发接管，失焦收回，`Escape` 收回；格子是原生按钮，支持 Tab / Enter / Space 操作。
- ARIA：按钮 `aria-pressed` 与画面接管状态同步，每个格子附带由配置生成的隐藏描述（例如「熊猫主视觉，从左侧波浪边缘展开」），根节点带 `role="region"` 与 `aria-label`。
- 窄屏 360–430px：保持 3 列网格（默认 6 格为 3×2），用 `clamp()` 收紧内边距、间距与字号，无横向溢出、文字不重叠不裁切，页面可自然纵向滚动。
- `prefers-reduced-motion: reduce`（含运行期 `change` 监听）：停止自动巡格与缓动平滑，悬停/点按立即完整接管或收回；关闭后恢复自动巡格。
- 自包含单文件，零外链、零网络请求、零外部字体/脚本/图片，不使用 Canvas / WebGL，不使用 CSS `filter` / `backdrop-filter`。动态文案只用 `createElement` / `createTextNode` / `textContent`，不拼接 HTML，不把用户字符串写入 CSS 或选择器。

## 原视频核对

- 对照素材：`preview.mp4` 720×406、30fps、240 帧、8.0 秒；全 240 帧解出与同阶段改版截图保存在 QA 证据目录的 `original_frames/`、`current_frames/`、`compare/`、`zoom/`。
- 原片节奏：0–1.3s 左上格接管完成；1.3–2.3s 上中格接管；2.6–3.6s 右上格；4.2–4.9s 右下格；5.2–5.7s 下中格；6.2–7.1s 左下格；7.2s 后切下一批。
- 保留项：3×2 网格、14 段波浪公式 `sin(x*PI*2.15+0.4/0.6)*0.14*env`（`env=sin(PI*p)`）、720 / 520 / 460 / 180ms 节奏、12px 内容位移、上中底缘进入与其余左缘进入、描边与几何色块风格。
- 改版只动文案、配置、交互、窄屏、挂载契约、清理与性能，不改已达标视觉形态。
