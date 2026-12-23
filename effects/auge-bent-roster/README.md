# 名单浮出弯曲面
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：AUGE Experience（帖子来自 @awwwards）
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 版本：1.1.4
- 原文：https://x.com/awwwards/status/2120805352417472527
- 素材 ID：2120805352417472527

## 许可

原帖没有代码、代码链接或许可证。这里不声称已获许可，也不嵌入原视频、海报、截图或客户作品。

## 复刻说明

自包含单文件，无外链。对照的是站点里的 `preview.mp4`：720×540、30 帧/秒、174 帧、约 5.8 秒。页面灰边里是一张圆角卡片。卡片上是一列名单，当前项更大，靠在一块宽画面旁边；画面不是矩形提示框，顶边和底边弯成弧，中间被拉高。切换时这块画面先收成一条扁的弯曲带，宽度先回来，高度再撑开。卡片本身也分成奶油色和黑色，分界是一条向下弯的弧，当前项一换，深浅跟着换。左侧还有一列小预览，贴在同一张面上。

名单、编号和色块都是另写的，不是原片里的客户名或镜头。色块画在本地 canvas 上，再贴到自行细分的曲面上。默认名单是 DADA REALM 角色名录的 8 条角色（001–008，深浅交替），每条角色卡由色板程序化自绘，不引用外链或原视频。

## 交互

- 鼠标：划过某一项浮出曲面；方向键、Home、End、Tab 也可换项；焦点离开名单后曲面收回。
- 触摸：Pointer Events 为主路径，轻点某一项选中；按住拖动经过名单可连续切换，松手落在某项上保持该项、真正离开名单/卡片空白才收回。纵向滑动页面时浏览器接管滚动（`pointercancel`）会直接清空选中，并在本次手势内严格屏蔽 touch 兜底（直到 `touchend`/`touchcancel`，下一次 `touchstart` 才重置），滚动后不遗留选中；不拦截页面纵向滚动（`touch-action: pan-y`，触摸监听为 passive）。`touchcancel` 按取消规则收回并屏蔽本次手势残余事件。无 Pointer Events 的环境走纯 Touch 兜底路径，支持 tap、拖动、空白松手、取消与滚动清空。
- 窄屏：容器宽度 ≤ 560px 时切为窄屏布局，曲面移到名单上方，名单整列居中；360–430px 宽度下 8 项均可点可达且无横向溢出。720×540 及以上仍为宽屏结构（画面居中偏左，名单在右）。
- 减少动态：`prefers-reduced-motion: reduce` 初始与运行中切换均实时生效。开启时没有连续 rAF，指针移入即显示完成态且选中项不移动列表位置（避免 hover 目标瞬移），移动指针不拉动曲面，离开名单直接收回。
- 空闲时停止 rAF 循环，只在交互与过渡期间运行。

## mountEffect 契约

```js
const instance = window.mountEffect(el, opts);
// 返回 { destroy(), update(nextOpts), replay(), getConfig() }
```

独立打开页面时会自动挂载 `[data-effect-auto]` 容器，并读取 `window.EFFECT_CONFIG` 作为默认配置；页面标题随配置中的 `title` 同步。

- `el`：挂载容器元素，所有 DOM、样式类、事件监听与 WebGL 资源都限定在该容器对应的实例内，同一页面可同时挂载多个实例互不干扰。容器尺寸变化由 `ResizeObserver` 自适应。
- `opts` 支持：
  - `title`：页面内一级标题与独立页 `document.title`。
  - `hint`：卡片下方提示文案。
  - `ariaLabel`：名单与卡片区域的无障碍名称。
  - `roster`：`[{ idx, lines: [line1, line2], dark, palette? }]`。`palette` 为 2–5 个 CSS 颜色字符串；缺省时按序号复用内置色板。传入空数组、非数组、`[{}]`、`[null]` 或任一项缺行文案等不完整/非法数据时，整份回退到默认 8 条，不生成占位角色名。
- `update(nextOpts)`：合并更新配置，必要时刻重建名单、色板与纹理；重建时保留名单内焦点与 `active`，项数缩减时夹取到合法下标。
- `replay()`：重置动画状态并重新选中第一项。
- `getConfig()`：返回当前配置的副本。
- `destroy()`：幂等彻底清理——取消 rAF、移除 window/document/元素监听、断开 ResizeObserver、删除纹理/缓冲/程序/着色器并调用 `WEBGL_lose_context.loseContext()`、移除内部创建的 DOM；销毁后同一容器可再次 `mountEffect`。
- `getMetrics()`：返回本次挂载累计 draw 次数与 JS 耗时（毫秒），用于性能验证。

WebGL 不可用、或 shader 编译/链接失败时会丢弃该 WebGL 上下文并替换为新 canvas（保留 class、id、aria-hidden、尺寸与容器位置）再走 Canvas 2D 绘制；WebGL 上下文丢失后会在恢复时重建资源并重绘。切换过渡的垂直映射以顶边为锚点（顶边近直、底边仅保留与原帖一致的约 1–2px 轻弧），水平透视拉宽保持原造型；空闲与离名单后不保留 rAF 循环。
