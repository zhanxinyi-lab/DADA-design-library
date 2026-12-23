# 工作室灯光（DADA 熊猫工作室）
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：@MengTo
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/MengTo/status/2124431846859813234
- 素材 ID：2124431846859813234
- 版本：1.1.0

## 复刻说明

自包含单文件，无外链。clean-room：只对照素材包里的预览视频与静帧自己用 Canvas 2D 重绘，不嵌原片、截帧或房间照片，也不搬原品牌字标和家具模型。

原帖预览为 720×406、30fps、8.0 秒：画面是一张 3D 书桌，左上有五张 Liquid Glass 灯光预设卡（Morning / Thunderstorm / Sunset / Afternoon / Night）和一条竖向亮度滑块，右侧是一盏蘑菇台灯。视频里光标点过卡片后切到 Sunset（窗外与屏幕转暖、房间变暗），再切回 Morning，窗光、显示器画面和台灯暖光都连续过渡而不是硬切。

这里把书桌重画成带透视与材质层次的 DADA 熊猫工作室场景：左侧百叶窗与窗外山林、木质桌面、投影键盘与鼠标、笔筒、显示器里的山谷湖面、前景椅子和右侧搁板上的蘑菇台灯。五张预设卡与亮度滑块保留 Liquid Glass 质感；灯光色板、窗光、屏幕光、台灯暖光和环境光各自独立，用约 0.98 秒平滑过渡，支持同时叠加。

| 模式 | 数值 | 窗景 / 屏幕 | 房间光线 |
|---|---|---|---|
| 晨光（默认） | 78 | 青绿晨雾加暖色窗边，屏幕晴日山谷 | 窗光偏冷，台灯微暖 |
| 雨夜 | 36 | 雨滴落在玻璃上，屏幕转暗 | 低照度冷调，台灯和屏幕微亮 |
| 午后 | 100 | 晴空与明亮山谷 | 窗光和屏幕最亮，台灯收暗 |
| 日落 | 64 | 低角度暖橙太阳 | 暖橙余晖加台灯暖光 |
| 入夜 | 22 | 月色和夜色湖面，屏幕转月色山谷 | 深蓝夜色，台灯暖光最明显 |

## 页面语境

所有可见文案、模式名称/说明、物件标签、亮度和模式光照色板都来自 `CONFIG`（`window.EFFECT_CONFIG` 或 `mountEffect` 参数）；书本、笔、键盘等少量陈设装饰使用内部绘制常量。默认语境为 DADA / 熊猫工作室游戏官网，不保留原界面占位词：

- 品牌 `DADA · 熊猫工作室`，标题 `工作室灯光`，页面标题 `DADA 熊猫工作室 · 灯光`。
- 五张预设卡：晨光 / 雨夜 / 午后 / 日落 / 入夜，分别带 `value`、`desc`、`status` 与 `icon`（`pen` / `rain` / `sun` / `bulb` / `moon` 白名单）。
- 三个书桌物件标签：`窗景：点击切换日夜模式`、`显示器：点击切换屏幕画面`、`蘑菇台灯：点击开关暖灯`。
- 屏幕状态播报会带上屏幕画面名称 `screenDay` / `screenNight`（晴日山谷 / 月色山谷）。
- 亮度、提示、屏幕/台灯状态与无障碍标签全部可配置；默认文案不含 `Studio lighting`、`Morning`、`Thunderstorm`、`Afternoon`、`Sunset`、`Night`、`Brightness` 等原界面占位词。

## 交互

- 点击玻璃卡片选择整组灯光预设；点击书桌左侧窗景按钮按顺序循环五个模式；点击显示器开关屏幕画面（晴日 / 月色山谷）；点击右侧蘑菇台灯开关暖灯。切换到「雨夜」「入夜」时屏幕也会切到月色山谷。
- 亮度滑块支持键盘方向键与拖动，范围 `0–100`，初始值跟随当前模式；切换卡片时亮度同步到该模式的默认值。
- 三个物件点击区与 Canvas 共用同一套 1280×720 虚拟场景坐标与 cover 裁切变换，桌面、窄屏与任意容器比例下坐标一致，无偏移、无 Y 轴镜像；按钮均有 `aria-label`、`title` 与 `:focus-visible` 焦点环。
- 不注册 `document` 级或 `window` 级键盘/滚轮/触摸监听，不劫持宿主 `Space` / `Enter` / 方向键与页面纵向滚动；Canvas 与物件按钮 `touch-action: pan-y`。

## 嵌入契约

- 入口：`window.mountEffect(el, opts)`。`el` 可为元素或选择器，非法输入抛 `TypeError`；返回 `{ destroy(), update(nextOpts), getConfig(), getState(), selectMode(id), resetMetrics(), getMetrics() }`。同一容器重复挂载会先销毁旧实例，旧句柄再次 `destroy()` 不会影响新实例。
- 配置合并优先级：默认配置 → `window.EFFECT_CONFIG` → `mountEffect` 第二参数 → `update(nextOpts)` 局部更新；`getConfig()` 返回深拷贝，外部修改不影响实例。`update()` 可更新文案、颜色、模式与参数，并重建卡片。
- 字段（均有默认值、类型/长度/色值校验，非法值整字段回退默认或钳制）：
  - 文案：`documentTitle`、`brand`、`title`、`canvasAria`、`windowLabel`、`monitorLabel`、`lampLabel`、`brightnessLabel`、`brightnessAria`、`hint`、`liveLabel`、`screenDay`、`screenNight`、`screenOnText`、`screenOffText`、`lampOnText`、`lampOffText`。
  - 模式：`modes` 最多 8 项，每项 `id`（仅字母数字横线下划线，≤24）、`name`/`desc`（≤24）、`status`（≤120）、`icon`（白名单）、10 个 `#rrggbb` 颜色（`wall`、`wallRight`、`wood`、`woodDark`、`skyTop`、`skyBottom`、`forest`、`screenTop`、`screenBottom`、`screenWater`）以及数值参数（`value`、`brightness` 0–100，`sunX`/`sunY` 0–1，`sunSize` 0.02–0.4，`warm`/`rain` 0–1，`windowLight`/`ambient`/`lamp`/`screenLight` 0–1.4）；无合法项时回退默认 5 模式。
  - 参数：`transitionMs`（120–3000，默认 980）、`maxDpr`（1–3，默认 2）、`minBrightness`、`maxBrightness`、`iconSize`（20–48，默认 34）。
- 安全：所有配置字符串只经 `textContent`、文本属性或 ARIA 属性写入，脚本内无 `innerHTML`，不拼接 HTML、不注入 CSS；颜色必须通过严格 `#rrggbb` 校验，图标走白名单，杜绝 XSS 与样式注入。
- 宿主隔离：全部 DOM、Canvas、HUD、`<style>` 都创建在传入容器内，选择器全部限定在 `.msg-root` 作用域；不查询或改动宿主 `#app`，不覆盖 `body` / `html` 样式（独立页仅给根节点加 `.msg-root--standalone` 固定铺满）；挂载时暂存容器原有子节点，`destroy()` 原样恢复。嵌入容器宽度 <660px 自动切紧凑布局；挂载前测到宿主明确高度（≥80px）时铺满容器，否则稳定保持 16:9 自适应（不会因自身撑开容器而反复切换）；低高度非全屏容器自动进入紧凑 2 列卡片布局，物件点击区仍按真实场景坐标映射，不撑开宿主也不破坏自然滚动；固定高度窄容器内部纵向滚动，不向宿主页面溢出。自动高度容器即使原有占位子节点高于 80px，也会在移除占位后判定为自适应 16:9，不塌陷。
- 独立演示页：仅当 body 里只有 `<div data-dada-standalone>` 与 `script`/`style` 时自动挂载；此时根节点铺满视口（`100vh` / `100dvh`），窄屏改为 HUD 在上、场景在下并显示状态条，不改 `html` / `body` 样式。
- 清理：`destroy()` 幂等，取消 `requestAnimationFrame`、断开 `ResizeObserver`、移除 `window` resize 与 `matchMedia` 监听、移除实例 DOM 与样式、恢复容器原有内容；不注册 `document` 级监听。
- 减少动态：响应 `prefers-reduced-motion: reduce` 初始状态及运行期切换；开启时停止 rAF、直接跳到目标灯光并重绘，关闭后恢复平滑过渡与动画循环。
- 性能与无障碍：稳态单次绘制耗时记录在 `getMetrics()` 的 `lastPaintMs` / `avgPaintMs` / `maxPaintMs`；无过渡时 rAF 自动停止。预设卡为真实 `<button>` 并带 `aria-pressed`，物件按钮和滑块有可配置标签，状态变化经 `aria-live="polite"` 播报。
