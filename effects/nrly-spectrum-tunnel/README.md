# 光谱隧道（DADA 熊猫家园）
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：Nathan Riley (@rathniley)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/rathniley/status/2123437162821763476
- 素材 ID：2123437162821763476
- 版本：1.1.0

## 许可

原帖没有附上可供再分发的代码、着色器或开源许可。这里不声称拥有许可。本目录不收录原视频、海报或截图。

## 复刻说明

自包含单文件，无外链。页面是 DADA 游戏官网的「光谱隧道」首屏概念：青绿、暖金、薰衣草与深海军蓝的色块像雾一样向发亮的中心流动，形成柔和的多层景深，而不是硬边几何管道。指针或手指划过会扰动局部流向，点击或轻触从落点发出一圈光谱脉冲；拖入图片会从图中采样 6 种颜色并平滑过渡为自定义光谱；右上角可开关默认关闭的 Web Audio 合成环境音。

对照原帖 720×426、30fps、8 秒预览（前 3.27 秒冷青绿段落与后段暖橙粉段落）核对色块层次、中心亮核位置与流动节奏；默认状态使用六色配色，冷调「竹海晨雾」保留青绿主色、薰衣草光晕、暖白亮核与琥珀远景，暖调「曦光熔谷」对应桃粉、奶油亮核与深蓝暗部。默认按 36 秒轮换 7 个光谱状态，约 2.2 秒平滑过渡，与线上观察到的驻留节奏一致。

## 页面语境

所有可见文案、状态名称与配色均来自 `CONFIG`，默认语境为 DADA / 熊猫家园游戏官网，不保留原界面占位词：

- 品牌：`DADA · 熊猫家园`，页脚 `DADA 游戏官网 · 光谱首屏`；页面标题 `DADA 熊猫家园 · 光谱隧道`。
- 7 个默认光谱状态：竹海晨雾、霓虹雾谷、曦光熔谷、潮汐深境、极光雪原、赤焰峡谷、桃霞云海，每个状态 6 个十六进制颜色（暗部、深色、主色、光晕、亮核、远景强调色）。
- 状态区显示当前光谱与下一站倒计时；底部显示流速、光谱深度、色彩样本、流体扰动；指针提示「点击释放脉冲」；拖入图片提示「拖入图片，采样新的光谱配色」；WebGL 不可用时显示可配置的回退文案。

## 嵌入契约

- 入口：`window.mountEffect(el, opts)`。`el` 可为元素或选择器，非法输入抛 `TypeError`；返回 `{ destroy(), update(nextOpts), replay(), getConfig(), getMetrics(), resetMetrics() }`。重复挂载同一元素会先销毁旧实例，旧句柄再次 `destroy()` 不会影响新实例。
- 配置：挂载前可设 `window.EFFECT_CONFIG`，也可传 `mountEffect` 第二参数；与默认配置合并，`opts` 优先于全局配置，`update(nextOpts)` 在当前配置上局部更新。`getConfig()` 返回深拷贝，外部修改不会影响实例。
- 字段（均有默认值、类型与长度校验，非法值整字段回退默认或钳制）：
  - 文案：`documentTitle`, `brand`, `canvasAria`, `soundLabel`, `soundOn`, `soundOff`, `stateKicker`, `nextTemplate`（`{name}` / `{seconds}`）, `velocityTemplate`（`{value}`）, `depthTemplate`（`{value}`）, `paletteLabel`, `disruptionTemplate`（`{value}`）, `footer`, `cursorHint`, `dropHint`, `fallbackText`, `sampledName`。
  - 配色：`states` 为 `{ name, colors }` 数组，最多 12 项；每项 `name` 非空且 ≤24 字符，`colors` 必须为 6 个 `#rrggbb` 颜色；无合法项时回退默认 7 状态。
  - 参数：`dwellSeconds`（6–360，默认 36）、`fadeSeconds`（0.2–12，默认 2.2）、`gridSize`（16–96 整数，默认 48）、`initialState`、`initialTime`、`initialDepth`、`maxDpr`（1–3，默认 2）、`fluidDamping`、`pointerStrength`、`pulseStrength`、`velocityBase`、`velocityDrift`、`velocityPointerGain`、`velocityMax`、`depthRate`、`disruptionScale`、`soundVolume`、`soundBaseHz`、`soundDetuneHz`。
- 安全：配置字符串只写入 `textContent`、文本模板或 ARIA 属性，不拼接 HTML、不写入 `innerHTML`、不注入 CSS；颜色必须通过严格十六进制校验，杜绝 XSS 与样式注入。
- 宿主隔离：所有 DOM、Canvas、HUD 与 scoped `<style>` 都创建在传入容器内，选择器全部限定在 `.spt-root` 作用域；不查询或改动宿主 `#app`，不覆盖 `body` / `html` 样式，不改宿主已有节点（挂载时暂存容器原有子节点，`destroy()` 原样恢复）。根容器宽高完全跟随传入容器（无固定最小高度），内部 `overflow:hidden` 只裁切自身画面，不改变宿主页面自然滚动；0×0 容器不撑开宿主。
- 独立演示页：仅有专属标记 `<div data-spectrum-standalone>` 且 body 除该标记与 `script` 外无其它元素时才自动挂载；此时根节点用 `position:fixed; inset:0` 铺满视口（`100vh` / `100dvh`），不改 `html` / `body` 样式。
- 清理：`destroy()` 幂等，取消 `requestAnimationFrame`、断开 `ResizeObserver`、移除全部 window / 容器 / Canvas / 按钮 / matchMedia 监听、关闭 `AudioContext`、删除 WebGL buffer / texture / program / shader 并释放上下文、移除实例 DOM 与样式、恢复容器原有内容；不注册 `document` 级监听，不劫持宿主 `Space` / `Enter` / 滚轮 / `touchmove`。
- 交互与窄屏：统一使用 Pointer Events（鼠标 / 触摸 / 笔）；Canvas 与交互层 `touch-action: pan-y`，纵向滚动交还宿主；HUD 通过容器实测宽度切换紧凑布局，360 / 390 / 430px 下无横向溢出、状态区与底栏不重叠，声音按钮触控目标不小于 44px。
- 减少动态：响应 `prefers-reduced-motion: reduce` 初始状态及运行期切换；开启时停止 rAF 循环并保持静态画面，点击脉冲、拖入图片、容器尺寸变化仍会重绘；关闭后恢复动画循环。
- 性能与无障碍：WebGL 单次绘制只更新 48×48 流体纹理并复用顶点/纹理缓冲，HUD 文本与色块仅在变化时写入 DOM；本地 Chromium 软渲染 1280×720 / 390×844 实测稳态平均帧耗时 < 1ms。Canvas 带 `role="img"` 与可配置 `aria-label`，声音为真实 `<button>` 并带 `aria-pressed`，状态名称通过 `aria-live="polite"` 播报。
