# 交互文件夹卡片
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：Damien Ghader (@damienghader)，由 Inspora (@insporadesign) 发布
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/insporadesign/status/2118223952765911533
- 素材 ID：2118223952765911533
- 版本：1.2.0

## 复刻说明

自包含单文件页面：`code/index.html` 把样式、结构、交互与 `window.mountEffect` 全部收在一个 IIFE 里。浅灰背景上是 2×2 的玻璃文件夹卡片，两列四夹、数量固定为 3/4/3/3。默认语境改为 DADA 游戏档案，页面标题与可见文案全部由配置生成：

- 页面标题：`DADA 机密档案 · 熊猫游戏嘉年华`
- 文件夹面板标签：`DADA 游戏档案文件夹`
- 四夹默认文案依次为：机密档案（3 份，浅色，加号）、角色档案（4 份，浅色，省略号）、绝密档案（3 份，深色，加号）、限定藏品（3 份，浅色，省略号）

### 配置表

配置按 `默认值 ← window.EFFECT_CONFIG（仅普通对象） ← mountEffect 第二参数 opts（仅普通对象）` 合并；每个字段独立校验，非法或缺失只回退该字段默认值，不影响其他字段。

| 字段 | 默认值 | 上限 | 校验规则 |
|---|---|---|---|
| `pageTitle` | `DADA 机密档案 · 熊猫游戏嘉年华` | 60 字符 | 字符串，trim 后非空，不含 U+0000–U+001F / U+007F 控制字符与 `<` `>` |
| `boardLabel` | `DADA 游戏档案文件夹` | 40 字符 | 同上 |
| `folders` | 四项默认夹 | 恰好 4 项 | 必须是数组；非数组或长度不为 4 时整体用默认；非普通对象项按索引整项回退 |
| `folders[i].name` | 见上 | 12 字符 | 同一字符串规则，非法回退该索引默认名称 |
| `folders[i].meta` | 见上 | 8 字符 | 同一字符串规则，非法回退该索引默认份数 |
| `folders[i].tone` | 见上 | — | 只接受 `light` / `dark` |
| `folders[i].icon` | 见上 | — | 只接受 `plus` / `more` |

多余字段忽略；文件夹 id 与图片按索引绑定本地白名单资源，不从配置读取。动态文案只通过 `createElement` / `createTextNode` / `textContent` 写入，不拼 `innerHTML`、不使用 `eval`，图片只用固定的本地相对路径。`<title>`、根与面板 `aria-label`、四个原生按钮的 `aria-label`（含名称与份数）以及 `aria-live` 播报（如「机密档案 摊开，3 份。」「机密档案 合上。」）都会随配置更新。

### 视觉与几何

- 闭合态：每个文件夹由清晰封面图与只覆盖下部的 `backdrop-filter` 磨砂层叠成，磨砂层带透明到不透明的 `mask` 渐变，所以口袋顶边保留一条清晰卡片顶沿，下方才逐渐磨砂；左下角是名称与份数，右下角是加号或更多，深色夹使用深色前片与错开的深色背板，闭合时不会露出另一张卡片的异图或白缝。
- 悬停预览：仅 `(hover: hover) and (pointer: fine)` 且 `pointerType` 为鼠标时触发。最前卡顶部高出夹体约 0.38×夹宽（首夹机密档案约 0.45×），略倾 +3°；后卡只露窄边且不向左越出夹体 8px 以上。露出部分的卡片是同一张封面，窗口内静态封面在预览态淡出，不会出现上下两张脸。
- 点击展开：以口袋中心 x 与前片顶边 y 为原点，单卡约 0.83×夹宽 × 0.59×夹宽。三卡中心约 `(-0.31F,-0.48F)`、`(0,-0.55F)`、`(+0.31F,-0.48F)`，角度约 -8°/0°/+8°；四卡中心约 `(-0.40F,-0.465F)`、`(-0.13F,-0.56F)`、`(+0.13F,-0.56F)`、`(+0.40F,-0.465F)`，角度约 -12°/-4°/+4°/+12°。展开时卡片底缘完整离开前片顶边至少 0.08×夹宽，右卡位于最前，只在展开态把卡片层提到口袋之上，元信息文字始终在最上层。再次点击回到闭合态，需要移出后重新移入才会再次悬停预览。
- 节奏：主要位移动画 0.36s，透明度动画 0.3s；`prefers-reduced-motion: reduce` 下所有过渡为 `none`，初始与运行期切换都生效，点击仍可开合。

### 触摸、键盘与窄屏

- 桌面与键盘：原生 `<button>` 支持 Enter / Space；`pointerenter` 预览、`pointerleave` 收回；`focus` 预览、`blur` 收回；Escape 与点击文件夹外部都会关闭展开或预览；同一时刻只有一个文件夹处于展开或预览态。
- 触摸：`touch-action: pan-y`，不调用 `preventDefault` 劫持纵向滚动。短按 tap 在闭合与展开间切换，点另一张会先关旧的再开新的；按住约 280ms 且位移不超过 8px 进入可取消的预览，松开或 `pointercancel` 回到闭合且不触发点击；按住期间移动超过 8px 立即取消预览，把纵向滚动交还浏览器且不误开；事件按 `pointerType` 区分鼠标、触摸与笔。
- 360–430px 单列：按视口宽度反算夹宽，使闭合与展开都不产生横向滚动，四夹展开扇形（含旋转外接框）都落在 `[4, innerWidth-4]`；顶部留白保证首夹展开扇形在 `scrollY=0` 时不低于 0；行间距按夹宽放大，任一夹的展开扇形都不会遮挡其他夹的名称、份数与按钮；夹内名称/份数与圆形按钮之间保留至少 12px 水平间距，长名称省略显示；页面可正常纵向滚动。

### 宿主契约与性能

- 单文件 IIFE 暴露 `window.mountEffect(el, opts)`：`el` 可为 Element 或可命中选择器字符串，非法或找不到时抛 `TypeError`；同一容器重复挂载会先销毁旧实例；返回句柄包含 `destroy()`、`update(opts)`、`getState()`。`destroy()` 幂等，取消所有定时器（本实现无 rAF 动画循环）、移除全部 pointer / click / keydown / focus / blur / resize / matchMedia change / visibilitychange 监听与 ResizeObserver，移除本次创建的 DOM、唯一 `data-fc-instance` 标记、实例表项，并恢复页签标题。
- 多实例互不干扰：每次挂载生成唯一的裁剪 `clipPath` id（`fc-clip-<uid>`），全部样式作用域在 `.fc-root` 内，不使用全局 `html` / `body` / `*` 选择器，不依赖固定 id，不查询或修改宿主 `#app`，保留容器已有内容与兄弟节点。
- 独立页只在存在专用挂载标记 `<div id="dada-folder-cards-standalone" data-dada-standalone></div>` 时自动挂载并赋 `window.__effectInstance`；无该标记的嵌入宿主只暴露 `mountEffect`，不会自动挂载。全屏背景与布局样式只作用于 `.fc-root.fc-standalone`。保留 `?pose=` 调试入口，新 id 为 `dossier` / `roster` / `lore` / `relic`，支持 `:peek` 与 `:open`。
- 无外链、无网络请求、无外部字体或脚本；无 canvas / WebGL、无 rAF 动画循环，全部为 CSS transition；`document.hidden` 时清理按住计时器，不留下定时器泄漏。

### 素材与证据

- `code/` 下 13 张本地 jpg 仍是原工作图的缩小副本，本次只重命名为 `dossier-1..3`、`roster-1..4`、`lore-1..3`、`relic-1..3`，内容未改；图片许可未核验，仅作预览，不是原帖授权素材。
- 本次实测截图、测量 JSON 与 3× 局部对比保存在仓库外的 QA 目录（`qa-32-pr359/`），不随仓库提交。
