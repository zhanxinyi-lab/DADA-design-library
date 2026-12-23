# 全息材质切换卡片
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：@sucodeee
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/sucodeee/status/2104139709756657931
- 素材 ID：2104139709756657931
- 版本：1.2.0

## 许可

原帖是一段展示视频，没有附上代码、素材包或开源许可。这里不声称拥有许可。本目录不收录原视频、海报或截图，页面是按公开预览里能看到的反馈自行编写的。

## DADA · 熊猫家园语境

这是 DADA / 熊猫家园游戏官网的角色图鉴全息卡。默认卡面文案为「No. 044 / 团团 / SSR · 绒光限定 / DADA · 熊猫家园图鉴」，下方中文提示为「移动指针或手指转动卡片，点选下方色板切换镀层」。全部文案、材质预设与界面色彩集中在顶部 `CONFIG`，深层冻结后暴露为 `window.DEFAULT_CONFIG`。

## 四种全息镀层

下方四枚材质圆点保留原有中文名与片元着色器质感，切换时在大约 400ms 内插值过渡：

- **虹彩**：低饱和液态大理石底，随倾斜流转的宽色带与细衍射纹。
- **银缎**：压掉色相，留下低饱和液态金属皱褶与锋利铬带高光。
- **星闪**：蜂窝亮片与稀疏闪点，每枚亮片独立朝向，对上视线时点亮。
- **菱镜**：轴对齐方砖，每块砖由四面锥法线反光，转动时砖面明暗交替。

卡面编号、角色名、稀有度、徽章与四角星标由 Canvas 2D 烘焙成贴图，再贴到细分网格上随膜面一起弯曲；文字不是浮在卡面上的 HTML 层。

## 挂载契约

```js
const handle = window.mountEffect(containerOrSelector, config?);
// 返回冻结句柄：{ destroy(), update(next), getConfig(), getState() }
```

- `containerOrSelector`：Element 或 CSS 选择器；找不到或类型非法抛 `TypeError`。
- 配置合并优先级：`window.DEFAULT_CONFIG` < `window.EFFECT_CONFIG` < `mountEffect` 参数。只接受白名单字段并深拷贝校验，防原型污染；所有颜色字段只接受 `#rgb` / `#rrggbb` / `#rrggbbaa`，非法值回退默认值。`window.DEFAULT_CONFIG` 与所有子对象/数组深层冻结。
- 同一容器重复挂载时，先用 `WeakMap` 找到旧实例并 `destroy()`，再挂载新实例。
- `update(next)` 按同一白名单增量更新文案、材质、色板、色彩与交互参数。
- `destroy()` 取消 rAF、移除全部事件监听、断开 ResizeObserver、注销 matchMedia 监听、移除自建 DOM，并删除 WebGL program/shader/buffer/texture、调用 `WEBGL_lose_context.loseContext()`。
- 颜色、文案与贴图字段只作为文本或绘制数据使用，不拼接 HTML；组件不使用 `innerHTML` / `document.write`。

## 嵌入注意

- 自包含、零外链，断网可用。样式由运行时向 `document.head` 注入唯一 `<style data-holo-style>`；嵌入宿主只需引入本文件的 `<script>`，不会自动挂载，也不会修改宿主 `html` / `body` / `#app` 的结构、样式或 `document.title`，容器内原有子节点保留。
- 仅在独立演示页（`body` 只有 `[data-holo-standalone]` 标记与 `<script>`）自动挂载，根元素加 `.holo-root--standalone` 并用 `position: fixed` + `box-shadow` 自铺深色底；不写任何全局 `html` / `body` / `*` CSS。
- 所有 CSS 选择器逐条以 `.holo-root` 开头，嵌入时不会污染宿主样式；根元素 `min-height: 0` 严格等高宿主容器，中等/矮容器会自动收缩卡面与色板并重排间距，避免卡底、提示与色板重叠。
- 画布为 `touch-action: pan-y`，不监听或拦截 `wheel` / `touchmove` / `document`、`window` 的键盘或滚动事件；键盘交互依赖原生 `<button>` 的 Space/Enter，页面纵向滚动不被劫持。
- 指针与触摸共用 pointer 坐标映射，卡上方对应膜面向上鼓起与倾斜，左右方向同样跟手，不做 Y 轴镜像。
- `prefers-reduced-motion: reduce` 下无自动迎客动画、无材质过渡；动画中切到 reduce 会立即吸附目标并停帧，切回正常后恢复交互缓动。
- WebGL 不可用时优雅降级为 Canvas 2D 静态卡面 + 随倾斜/指针移动的高光，材质色板仍可切换且无报错。
- 性能：DPR 上限 2；渲染循环只在有变化时运行，初始迎客倾角与过渡结束后 rAF 收敛停止；稳态单帧耗时目标 ≤8ms。

`tilt-cam-foil` 和 `starrainbow-ticket` 也做全息箔感，但那是平面倾斜加 CSS 渐变，没有膜面弯曲和材质切换系统；这里没搬它们的实现。
