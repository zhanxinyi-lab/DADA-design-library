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
- 所有配置字符串只经 `textContent` / DOM API / Canvas 文本显示，不进入任何 HTML 解析路径；
  `copy.nav.links[].href` 额外做协议白名单，仅允许 `#` 片段或站内相对路径，`javascript:` / `data:` / `vbscript:` 等一律回退 `#`。
- `getState().reducedMotion` 实时读取 `matchMedia('(prefers-reduced-motion: reduce)')`，不缓存旧值。
- `window.mountEffect(containerOrSelector, config?)` 返回冻结句柄 `{ destroy, update, getConfig, getState }`；
  `update(next)` 可更新主题 / 文案 / 颜色 / optics 并重新渲染；`getConfig()` 返回深拷贝。
- `window.mountEffect` 用 `WeakMap` 记录容器实例：同一容器重复挂载会先完整销毁旧实例，最终仅保留 1 个 `.lg-root`。
- 多实例严格按根隔离：组件的键盘 / 点击 / 焦点监听与弹层、Toast、Gather 画布都挂到各自所属 `.lg-root`（不再使用全局首根）；
  engine / runtime 的根级监听与主题 MutationObserver 通过 `registerRoot` / `unregisterRoot` 按根注册与注销；
  `createGlassToaster` 返回绑定自身队列的 `toast`，B 实例的 Toast 只出现在 B 根且 Escape 可用；销毁 A 时移除 A 根上的全部
  监听 / 观察者，不影响 B 的键盘、Select、Dialog、Toast 等交互。
- `destroy()` 取消 rAF、清全部定时器 / interval、移除全部事件监听（含 Toast 项内监听与离场 timeout、Gather field 的 context 监听）、
  断开 ResizeObserver / IntersectionObserver / MutationObserver，移除自建 DOM 与全部 `<style data-lg-style>`
  （引用计数：最后一个实例销毁时样式清零），删除全部 WebGL program / shader / buffer / texture / VAO / framebuffer
  并调用 `WEBGL_lose_context.loseContext()`；Gather field 的 GL 资源随共享上下文一起释放。
  可反复 mount/destroy 无泄漏，多实例共存且销毁后监听 / 观察者计数回到基线。

### 宿主隔离（Host isolation）

- 独立演示页 `body` 只放 `[data-lg-standalone]` 标记与 `<script>`；仅当 `body` 仅含该标记 + 脚本时自动挂载。
  根 `.lg-root.lg-root--standalone` 自铺背景，`position:fixed; inset:0; overflow-y:auto`，页面可自然滚动。
- 仅引入 `<script>` 的嵌入宿主页不会自动挂载，不改宿主 `html` / `body` / `#app` 的结构、class、style、
  `document.title`，不向 `body` 追加弹层 / canvas / 样式；所有弹层与门户挂进组件根 `.lg-root`。
- 主题只写 `.lg-root[data-theme]`（兼容根 `.dark` 类用于旧 CSS），不设置 `document.documentElement` 的 theme/class。
- 所有 JS 注入 CSS 统一经 `scopeCss(cssText)` 改写，处理 `@media` / `@supports` / `@container` 递归、
  `@keyframes` 内部不前缀、逗号选择器逐个前缀与 `:is/:where` 展开，再经中央样式注册表写入
  `<style data-lg-style>`；`scopeSelector` 使用精确前缀边界（`.lg-rootfoo` 不会被误认为已前缀），
  `lgAppendStyle` 对非 `<style>` 节点安全返回不递归；CSSOM 每个选择器都以 `.lg-root` 开头。
- 事件根域化：不在 `window` / `document` 上监听 wheel / touch / key / scroll；键盘事件仅挂组件根，
  `Escape` 仅在弹层打开时由组件根处理；canvas 与交互区 `touch-action: pan-y`，纵向触摸滑动不劫持。

### 视觉、降级与性能

- 保留上游 WebGL2 液态玻璃着色器与 22 类控件外观；桌面 1280×720 / 移动 360、390、430px 无横向溢出、不重叠不裁切；
  深浅主题所有可见正文 / 提示 / 控件标签 / 选项 / placeholder / 数值 / 未选中 tab / Slide to Confirm 文案 / 日期滚轮 /
  Toast / Dialog 文本对比度 ≥ 4.5:1（提高 `--glass-ctl-sub`、未选中 tab、浅色 Slide 轨道文字与占位符对比度，
  并在 `data-lg-contrast` 覆盖样式中统一校正）。
- 硬件 WebGL2（NVIDIA RTX 3070 实测）稳态单帧平均/最大 ≤ 8ms；静止态 rAF 完全停止：Slide to Confirm 自动 hint
  最多触发一次并清除 interval，演示页默认 `hint:false`，静止 11s rAF 增量为 0 且 `getState().rafActive=false`。
- 无 WebGL2 时所有组件静默退为 CSS 玻璃样式（`backdrop-filter` + 边框），不输出 console warning / error；
  `clear` 与 `tinted` Button / ButtonGroup 均具备可读的 CSS 玻璃 fallback。
- `tinted` Button / ButtonGroup 的 ready 目标与 `:not([data-glass-ready])` 采样 fallback 在深浅主题统一为浅色玻璃 + 深色字
  （`rgba(255,255,255,.82)` / `#171717`），避免 `attachGlassLayer` 采样时落入深色 fallback 导致玻璃绘成深绿而文字仍深色；
  深浅主题真实像素对比度 ≥ 4.5:1，保留玻璃高光与细节。
- 并发打开 Popover + Toast + Dialog 时，Gather field 在每次 `take()` / `beginPass()` 显式绑定自身纹理与 unit 0，
  避免共享上下文被其他玻璃改写绑定后 `texSubImage2D` 写入错误尺寸纹理，消除 `GL_INVALID_VALUE: glCopySubTextureCHROMIUM` 噪声。
- Search 高度 spring 保留 `done` 生命周期标志，并在 `springTo()` 同步测量 `body.offsetHeight`、ResizeObserver 更新 `bodyHeight` 后若展开中且高度变化则重新驱动 spring；液滴 melting 计时结束（`meltTimer` 回调 `melting=false`）后若面板处于 open 也再次 `springTo()`；修复聚焦等待 3s（液滴 apart）/清空等待 1s / 立即输入单个「雾」等所有路径面板卡 48px 裁切；
  Popover 支持字符串/结构化 `content`（DOM API + `textContent`）渲染；ActionButton / SlideToConfirm 统一支持 `successLabel` 并兼容 `doneLabel`。
- 对比度补充：深色未选中 Tab、深色 Dialog quiet 按钮、Gift Badge 在硬件 WebGL2 与无 WebGL2 fallback 的深/浅主题全部实测 ≥4.5:1；
  Sweep 过渡期间 window 级仅监听 `pointerdown`，无 wheel/keydown/scroll/touch 监听。
- `prefers-reduced-motion`：初次加载无自动动画、切换瞬吸目标、动画中切 reduce 立即吸附并停帧、切回恢复；
  演示页与控件过渡均遵循 reduce。
- 断网打开零外链请求、零 console error、零 pageerror。

### 验收取证

版本 1.1.0 的静态检查、隔离 / 契约 / XSS / 降级 / reduced-motion / 性能 / 触摸 / 对比度实测与
side-by-side、3× 局部放大图，见 PR 的 `qa-45-pr/`（不随仓库提交）。
