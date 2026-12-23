# 目录悬停让位
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：AmirMušić（原帖） / DADA 复刻
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/AmirMushich/status/2119859995248312662
- 素材 ID：2119859995248312662
- 版本：1.1.0

## 复刻说明

自包含单文件，无外链、无外部字体、图片和脚本，零依赖。只复刻这一套交互：一排目录卡平时收成窄脊，指针悬停时两侧卡片横向让位，指针下的那张被抽出、放大，并滑出说明；指针离开卡片行后收回。文案与配色改为 DADA / 熊猫 / 游戏官网语境，默认 6 张卡：熊猫战士、竹节长棍、竹筏飞车、迷雾竹林、灵竹符文、铁甲巨猿。

### 配置与挂载契约

- 配置优先级：`DEFAULTS` → `window.EFFECT_CONFIG` → `mountEffect(el, opts)` 的 `opts`（浅合并）。
- 可配字段：`eyebrow`（顶部小标，默认「DADA · 目录随指针让位」）、`ariaLabel`（目录 `aria-label`，默认「DADA 游戏素材目录」）、`items`（卡片数组，元素含 `category` / `title` / `desc` / `paper` / `ink`）。`items` 缺省或任一项非法时回退默认 6 项。
- `window.mountEffect(elOrSelector, opts)`：支持传入 `HTMLElement` 或选择器字符串；找不到容器抛 `TypeError`。返回 `{ destroy(), update(nextConfig), activeIndex }`。
  - `update(nextConfig)`：浅合并新配置并重绘文案与卡片。
  - `destroy()`：可重复调用且幂等；移除本实例全部 pointer / click / keydown / document 级监听、取消 rAF / timer（本效果无）、断开 matchMedia 监听、移除本实例 DOM、清理容器 `__csmInstance` 与 `window.__catalogHoverInstance` 引用。
- 所有 DOM 创建在传入容器内的 `.csm-root` 中，所有 CSS 作用域到 `.csm-root`，不写 `html` / `body` / `documentElement` 全局样式。同一容器重复挂载会先销毁旧实例；同页多容器实例状态独立。
- 独立打开 HTML 时自动挂载到 `#csm-standalone`（`.csm-root.csm-standalone` 以 `100svh` 铺底），仍保留 `window.EFFECT_CONFIG` 覆盖能力，也可被外部再次调用 `mountEffect`。

### 交互与无障碍

- 桌面鼠标：`pointerenter`（`hover: hover` + `pointer: fine` + `pointerType === 'mouse'`）激活对应卡，两侧卡片横向让位，卡片抽出放大并展示说明；`pointerleave` 离开卡片行且未固定时收回。
- 触摸：不依赖 hover；点按卡片切换抽出/收回（再点同卡收回），点另一张切换，点卡片行外收起；混合设备不会出现 `pointerenter + click` 双触发。`touch-action: pan-y`，不 `preventDefault` 纵向滚动，不劫持页面滚动。
- 键盘：聚焦卡片行后 `ArrowLeft` / `ArrowRight` 在卡片间循环移动并给出同等抽出/高亮，焦点跟随卡片；`Escape` 收起；卡片按钮本身可 Tab / Enter / Space 操作。
- ARIA：`role="listbox"` / `role="option"`，`aria-selected` 与实际激活同步；`aria-activedescendant` 仅在存在激活卡时指向当前卡。
- 窄屏 360–430px：响应式 `clamp()` 适配高度、间距与字号，无横向溢出、无文字重叠或裁切，说明文字在抽出卡内完整可读。
- `prefers-reduced-motion: reduce`（含运行期偏好变化监听）：所有过渡直接到位，功能不受影响。

### 原视频核对

对照站点 `preview.mp4`（720×406，30fps，240 帧，实际 8.0 秒）。原片是唱片店货架随指针抽出专辑封面的交互；封面、店名、商品和品牌均未搬用，复刻使用原创色块与 DADA 虚构条目，保留原片的让位节奏、抽出层级与说明滑出方式。
