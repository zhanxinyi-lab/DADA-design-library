# 熊猫终端 · 任务手记（编辑器粒子与故障排版）
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：stacked（stackedlol）
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/stackedlol/status/2120174721757004041
- 素材 ID：2120174721757004041
- 版本：1.1.0

## 复刻说明

自包含单文件，零外链，不引用外部字体、图片或接口。页面改造成 DADA 熊猫家园官网语境下的「熊猫终端 · 任务手记」编辑器：黑底极简编辑区、灰色行号、白色正文，当前词有红色角框与红底坐标标签（`X:.. Y:..`，优先放在框上方右对齐，遇到正文自动避让到框右侧、下方或画布空白处，不遮挡正文），当前词与上一词共用更大的浅红角框；光标右侧散开点阵尾迹，新输入字符带红/绿重影与轻微抖动。

对照仓库里的原帖 `preview.mp4`（720×568、30fps、8.00 秒）与抽帧：回车换行时会出现淡紫/翠绿的斜向平行四边形故障碎片和乱码字符拖尾，约 380ms 衰减。本实现重点补齐了回车冲击、自动演示的打字/换行/删除节奏与手动输入，以及宿主隔离契约。

### 交互与文案

- 内置两条 DADA 预设手记（「任务手记」「竹林巡检」），标题、提示、正文行、状态、按钮/标签与 aria 文案、配色、粒子/故障参数全部集中在脚本顶部 `CONFIG`。
- 支持真实键盘输入、粘贴、方向键、Shift 扩展选区、拖选与点击定位；仅当组件内部隐藏 textarea 聚焦时响应键盘，不对 document/window 挂 keydown/keyup/wheel/touch 监听，不劫持宿主输入与滚动。
- 提供可点击的「自动演示 / 暂停演示」按钮（带 `aria-label` 与 `aria-pressed`）以及「切换手记」按钮；用户手动输入或点选编辑区后自动演示停止，避免互相打架。
- 系统开启「减少动态效果」时，不生成粒子、不排动画帧、不跑自动打字，直接呈现静止内容；手动输入即时显示。切回普通模式后恢复动画与自动演示。

### 宿主契约

- `window.mountEffect(container, config)`：`container` 可为元素或选择器，无效时抛 `TypeError`；返回 `{ destroy(), update(config), getConfig(), replay(), getMetrics(), resetMetrics() }`。
- 配置支持 `window.EFFECT_CONFIG` 与 `mountEffect` 第二参数覆盖；`getConfig()` 返回深拷贝；字符串、颜色、数值与预设列表逐项严格校验，`__proto__` 等未声明字段会被忽略。
- 所有文本通过 `textContent` / `createElement` 构建，不使用 HTML 拼接。
- 坐标标签按未插值的目标词框定位，并对每个正文字符矩形做 2px 间距碰撞检测；候选位置依次为框上方右对齐、框右侧、框下方、画布内空白处兜底，始终完整留在画布内。
- 独立演示页仅在 body 只有专属 `[data-ept-standalone]` 容器与 script 时自动挂载，并给 `html` 加独立标记；嵌入页不自动挂载，不改宿主 `#app`/`body`/`html` 的属性、样式或 `title`。
- 同一容器重复 `mountEffect` 会先彻底销毁旧实例，旧 handle 的 `destroy()` 不影响新实例；`destroy()` 会清理全部 RAF、定时器、事件监听、ResizeObserver、matchMedia、Canvas/DOM，并恢复容器原有子节点。
- 注入的 `<style>` 每条选择器（含 `@media` 内）都以 `.ept-root` 或 `html[data-ept-standalone]` 开头；根容器自适应宿主尺寸，不破坏宿主自然纵向滚动（`touch-action: pan-y`）。
- `getMetrics()` 可读取帧数、平均/最大帧耗时、粒子/故障数量、rAF 状态与减少动态状态；静止无活动粒子时 rAF 自动停止，绘制 dpr 上限为 2。
