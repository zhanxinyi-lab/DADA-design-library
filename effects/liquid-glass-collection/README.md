# Liquid Glass 玻璃组件合集
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：@bilalgursen（Bilal Abdullah Gürşen）
- 分类：组件 · 网页交互
- 状态：has_code
- 原文：https://github.com/bilalgursen/liquid-glass
- 素材 ID：liquid-glass-collection
- 版本：1.1.0

## 许可

上游 `liquid-glass (MIT) by Bilal Abdullah Gürşen (bilalgursen)` 以 MIT License 发布，版权 (c) 2026 Bilal Abdullah Gürşen。
本目录按 #305 要求照源码移植（React + WebGL2 → 无构建 vanilla JS 单文件），保留许可证全文与署名；
移植基准 commit：`b46fc979769eee55bac92deb2c3c738d40aa14c9`。
controls 渲染器中 wave 部分的噪声场来自 Distortion Waves 0.1.0（MIT）by Jakub Antalik。
`code/index.html` 顶部注释、README 与 CHANGELOG 均保留上游署名与 commit，页面页脚使用无外链文本署名。

MIT License 全文：

```
MIT License

Copyright (c) 2026 Bilal Abdullah Gürşen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 移植说明（1.1.0）

单个 `code/index.html`（无构建、零外链、零 HTML 注入）收录上游全部 22 类液态玻璃组件能力，
以 DADA 熊猫世界观游戏官网「DADA · 熊猫家园」语境一页展示，所有文案/选项/列表/公告/FAQ/Toast/Carousel/页脚
均收口进顶部单一 `CONFIG` 的 `copy` 树：

- 表单类：Button / Action Button / Button Group / Switch / Checkbox / Range Slider / Input / Search / Select / Dropdown Menu / Slide to Confirm / Date Reel（年月日滚轮，zh-CN）
- 展示类：Tabs / Badge / Card / Accordion / Dialog / Toast / Popover / Carousel
- 引擎演示：页面常驻 sweep（扫光）与 gather（收拢）引擎级演示，与所有组件共用同一 WebGL2 上下文

### CONFIG 与公开契约

顶部 `CONFIG` 收口 `theme`、`colors`（仅 `#rgb/#rrggbb/#rrggbbaa`）、`optics`/`glass`（`refraction` / `dispersion` /
`fresnel` / `rim` / `tint` / `blur`，映射为 `.lg-root` 上的 `--lg-*` CSS 变量并在 `update` 生效）与全部 `copy`。

- `deepFreeze(CONFIG)` 深度冻结，并暴露 `window.DEFAULT_CONFIG = CONFIG`。
- 合并优先级：`DEFAULT_CONFIG < window.EFFECT_CONFIG < mountEffect(container, config)`；仅白名单字段、深拷贝、
  过滤 `__proto__` / `constructor` / `prototype` 污染，颜色字段仅接受十六进制；非法值回退默认值。
- 所有配置字符串只经 `textContent` / DOM API / Canvas 文本显示，不进入任何 HTML 解析路径。
- `window.mountEffect(containerOrSelector, config?)` 返回冻结句柄 `{ destroy, update, getConfig, getState }`；
  `update(next)` 可更新主题 / 文案 / 颜色 / optics 并重新渲染；`getConfig()` 返回深拷贝。
- `window.mountEffect` 用 `WeakMap` 记录容器实例：同一容器重复挂载会先完整销毁旧实例，最终仅保留 1 个 `.lg-root`。
- `destroy()` 取消 rAF、清定时器、移除全部事件监听、断开 ResizeObserver / IntersectionObserver / MutationObserver，
  移除自建 DOM 与全部 `<style data-lg-style>`（引用计数：最后一个实例销毁时样式清零），
  删除全部 WebGL program / shader / buffer / texture / VAO / framebuffer 并调用 `WEBGL_lose_context.loseContext()`。
  可反复 mount/destroy 无泄漏，多实例共存。

### 宿主隔离（Host isolation）

- 独立演示页 `body` 只放 `[data-lg-standalone]` 标记与 `<script>`；仅当 `body` 仅含该标记 + 脚本时自动挂载。
  根 `.lg-root.lg-root--standalone` 自铺背景，`position:fixed; inset:0; overflow-y:auto`，页面可自然滚动。
- 仅引入 `<script>` 的嵌入宿主页不会自动挂载，不改宿主 `html` / `body` / `#app` 的结构、class、style、
  `document.title`，不向 `body` 追加弹层 / canvas / 样式；所有弹层与门户挂进组件根 `.lg-root`。
- 主题只写 `.lg-root[data-theme]`（兼容根 `.dark` 类用于旧 CSS），不设置 `document.documentElement` 的 theme/class。
- 所有 JS 注入 CSS 统一经 `scopeCss(cssText)` 改写，处理 `@media` / `@supports` / `@container` 递归、
  `@keyframes` 内部不前缀、逗号选择器逐个前缀与 `:is/:where` 展开，再经中央样式注册表写入
  `<style data-lg-style>`；CSSOM 每个选择器都以 `.lg-root` 开头。
- 事件根域化：不在 `window` / `document` 上监听 wheel / touch / key / scroll；键盘事件仅挂组件根，
  `Escape` 仅在弹层打开时由组件根处理；canvas 与交互区 `touch-action: pan-y`，纵向触摸滑动不劫持。

### 视觉、降级与性能

- 保留上游 WebGL2 液态玻璃着色器与 22 类控件外观；桌面 1280×720 / 移动 360、390、430px 无横向溢出、不重叠不裁切；
  深浅主题正文 / 提示 / 控件标签 / 选项对比度 ≥ 4.5:1。
- 硬件 WebGL2（NVIDIA RTX 3070 实测）稳态单帧平均/最大 ≤ 8ms；静止态 rAF 完全停止。
- 无 WebGL2 时所有组件退为 CSS 玻璃样式（`backdrop-filter` + 边框），无报错可读可用。
- `prefers-reduced-motion`：初次加载无自动动画、切换瞬吸目标、动画中切 reduce 立即吸附并停帧、切回恢复。
- 断网打开零外链请求、零 console error、零 pageerror。

### 验收取证

版本 1.1.0 的静态检查、隔离 / 契约 / XSS / 降级 / reduced-motion / 性能 / 触摸 / 对比度实测与
side-by-side、3× 局部放大图，见 PR 的 `qa-45-pr/`（不随仓库提交）。
