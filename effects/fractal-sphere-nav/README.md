# 分形球体导航
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：stacked (@stackedlol)
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/stackedlol/status/2119627630936989732
- 素材 ID：2119627630936989732
- 版本：1.2.0

## 复刻说明

自包含单文件，无外链。原帖正文只提到用分形球导航展示研究项目，没有代码、许可证或仓库链接；站点记录没有 `license` 字段，`code_links` 为空。这里不声称已获许可。

对照的是原帖整段视频（720×788、60fps、约 21 秒）和站点上的 8 秒预览与海报帧。页面不嵌这段视频、海报或任何原图片。圆、点和字都是当场画的。

### 看得到、并且做进页面的

黑底。左上两行标题（默认 `DADA.` 与副标 `探索熊猫家园`）。中间是一颗由圆堆积成的分形球，圆边是细点，球外有两圈更淡的点状环；整颗球会缓慢自转，和原片一样在不操作时保持轻微流动。

三个 DADA 熊猫家园探索节点不是叠在球上的按钮，而是长在三个大圆里的导航项：

- `角色` 在左上，冷色（青绿到品红），字前有一个十字标记，选中后展开「认识竹海里的熊猫伙伴与守护者」。
- `区域` 在右侧，暖色（桃橙到品红），选中后展开「穿越竹林、雪岭与雾谷，点亮世界地图」。
- `章节` 在下方，冷色，字前有四个小圆点，选中后展开「沿主线章节探索熊猫家园的故事」。

高亮是一块带色边和颗粒的液态光斑，会在三个节点之间流过去，并保留原片的两段式过渡（旧光斑淡出、新光斑同时拉出）。正中有一个不被选中的小几何标记；选中节点会有一条很淡的虚线连向中心，左下角同步显示当前节点的项目卡片（`探索节点 01 / 03`）。所有文字状态都按 ≥4.5:1 对比度校过（未选中标签 12.7:1，选中深色字在光斑核心/中段 7.6–16.4:1）。

### 1.2.0 的组件契约

- 配置全部收口在脚本顶部的 `CONFIG`（冻结并暴露为 `window.DEFAULT_CONFIG` / `window.FRACTAL_SPHERE_DEFAULT_CONFIG`），可通过 `window.EFFECT_CONFIG` 或 `mountEffect(container, config)` 覆盖；默认值 ← `window.EFFECT_CONFIG` ← 挂载参数。字段：`pageTitle`、`title`、`subtitle`、`navLabel`、`canvasAria`、`cardLabel`、`fallbackText`、`items`（每项 `label` / `desc` / `href` / `tone` / `mark`）、`background`、`showTitle`、`showCard`、`showLinks`、`autoCycle`、`cycleMs`、`autoRotate`、`rotateSpeed`、`dragRotate`、`dragThreshold`、`resumeDelay`、`maxDpr`、`sphere`（半径比、中心高度、种子半径与角度、圆堆积数量/最小最大半径、外圈环半径、点线与中心标记颜色、三组光斑形状）、`palette`（cool/warm 的 edge/mid/core）、`text`（标题/标签/卡片文字颜色）。
- 逐字段校验：字符串裁剪长度、数值钳制范围、颜色只接受 `#rgb` / `#rrggbb` / `#rrggbbaa`、`items` 固定 3 个种子圆（多于 3 项忽略，少于 3 项补空位），未知字段忽略，非法值回退默认或上一份有效值；`getConfig()` 返回深拷贝。`href` 过滤 `javascript:` / `data:` / `vbscript:` 等协议。
- 安全：配置字符串只经 `textContent`、ARIA 属性或已校验的十六进制颜色写入；源码不使用 `innerHTML` / `outerHTML` / `insertAdjacentHTML` / `document.write`，不拼 HTML、不注入 CSS。断网、零外链、零控制台报错。
- 入口：`window.mountEffect(container, config)`，`container` 可为元素或选择器，非法输入抛 `TypeError`；返回冻结句柄 `{ destroy(), update(nextConfig), setActive(index), getConfig(), getMetrics(), resetMetrics(), frameStats(), replay() }`。同一容器重复挂载会先彻底销毁旧实例；旧句柄再调用 `destroy()` 不影响新实例。
- 宿主隔离：全部 DOM、Canvas 与卡片都在传入容器内创建；挂载暂存容器原有子节点并在 `destroy()` 原样恢复。CSS 选择器逐条限定在 `.fsn-root ...` 或 `html[data-fsn-standalone] ...` 前缀内；不查询或改动宿主 `#app`，不覆盖宿主 `body` / `html` 样式。无 `document` / `window` 级键盘、滚轮或滚动监听，不劫持宿主 `Space` / `Enter` / 方向键 / 滚轮。
- 独立演示页：仅当页面存在专属标记 `[data-fsn-standalone]` 且 `body` 除该标记与 `script` 外没有其它元素时自动挂载，给 `html` 加 `data-fsn-standalone` 并设置 `document.title`；`destroy()` 恢复标记与标题。
- 清理：`destroy()` 幂等，取消 rAF、清理计时器、断开 `ResizeObserver` / `IntersectionObserver`、移除全部 pointer / nav / matchMedia 监听、清零 Canvas 缓冲并移除自建 DOM，恢复容器原有节点。
- 指针与触摸：透明导航按钮只覆盖节点文字区域（互不重叠，保证键盘焦点与可访问名称），点击节点圆任意位置由根节点命中测试选中；统一 Pointer Events，坐标按 `getBoundingClientRect()` 换算并支持页面滚动与容器 padding/border，无 Y 轴镜像；鼠标与触摸点按选中节点，拖动整颗球 2D 旋转并带惯性衰减；拖动阈值 `dragThreshold`，未超阈值视为点按；`pointercancel` 只复位拖拽态，不误选不跳转。根节点与 Canvas 均 `touch-action: pan-y`，竖向触摸滚动交还宿主页面/容器；不监听 wheel。键盘方向键切换并管理 `aria-pressed` / `focus-visible`。
- 减少动态：初始与运行期响应 `prefers-reduced-motion: reduce`；开启时停止 rAF 循环、无惯性、自动循环停住并静态重绘当前节点，拖拽仍可立即改角度；切回 `no-preference` 恢复循环、自转与自动循环并重绘。
- 性能：分形点阵预烘焙到离屏画布，旋转只做 `drawImage`；光斑低分辨率光栅化 + 一次性 3×3 盒式模糊并按内容指纹缓存；`prefers-reduced-motion` 下不跑循环。

## 验证记录

- 静态检查：`node scripts/check-effects.mjs .` 通过（50 条素材）；`node scripts/check-version-bump.mjs origin/main` 通过（`fractal-sphere-nav`：1.1.0 → 1.2.0）。
- 断网 Playwright 冒烟：1280×720、360×640、390×844、430×932 均零 console error / 零外链请求 / 画面非纯色；窄屏无横向溢出，标题与卡片不重叠不裁切。
- 视觉对照：与 `preview.mp4` 抽帧及 `poster0.jpg` 做同阶段 side-by-side 与 3× 局部放大对比（`qa-35-pr/shots/compare-item*.png`、`compare-3x-item*.png`）：分形圆堆积、点状圆边、外圈点环、光斑层次、节点选中与卡片联动均对齐；默认文案已换为 DADA 熊猫家园语境，旧研究项目名零残留。
- 交互与坐标：鼠标与触摸实测三个节点中心点按按预期选中，无 Y 轴镜像；容器带 padding/border 及页面滚动后点击仍准确；拖动旋转带惯性，`pointercancel` 不误选；真实 CDP 触摸纵滑使宿主页面滚动 0→129px 且不触发选中。
- 宿主与安全：嵌入前后 `title`、`html/body` 属性与计算样式、`#app` 子节点完全一致；CSSOM 全部规则作用域正确；宿主输入框、按钮、链接、`Space` / `Enter` 与滚轮滚动均未被拦截；同容器重复挂载仅留 1 个根，`destroy()` 恢复原有子节点；监听器新增/移除 48/48 平衡，ResizeObserver / IntersectionObserver 各 4/4 断开，销毁后再无 rAF 回调；恶意 `<img onerror>/<script>/<svg onload>/iframe` 配置只作为文本渲染，未执行脚本、未产生注入节点，危险 `href` 被清空。
- 性能：1280×720 稳态 3 秒 180 帧，单帧耗时 avg 0.41ms / p95 1.40ms / max 2.50ms（≤ 8ms）。
- 减少动态：初始 reduce 停循环（无 rAF）；切到 no-preference 恢复循环并切换高亮；再切回 reduce 立即停循环并静态重绘；reduce 下拖拽无惯性。
- 快照：`snapshot.webp` 为本版默认配置 1280×720 首帧实拍（`角色` 选中、`DADA. / 探索熊猫家园`、左下项目卡片）。
