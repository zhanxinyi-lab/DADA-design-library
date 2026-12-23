# 预约报名 · DADA 熊猫家园活动彩蛋：整页折成纸飞机飞向分享终点
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：@jesper_alpacka
- 分类：网页交互
- 状态：video_recreated
- 版本：1.2.0
- 原文：https://x.com/jesper_alpacka/status/2125978426372952133
- 素材 ID：2125978426372952133

## 许可

原帖没有代码、代码链接或许可证。这里不声称已获许可，也不嵌入原视频、海报或截图。

## 当前语境

DADA · 熊猫家园游戏官网活动页彩蛋「预约报名 / 分享后折纸飞走」。白纸上显示品牌小字「DADA · 熊猫家园」、大标题「预约报名」和四行活动页正文；保留蓝底 `#0f2cf6`、白纸、右上角线框目标「分享终点」、右下投影、折痕和纸飞机连续 0→1 的进度。纸飞机飞抵目标后，目标文字从「分享终点」切换为「分享达成」，底部提示显示「活动彩蛋已达成，可以分享给伙伴了」。代码、README、可见画面和快照中不再出现旧邮件/收件箱/简历语境，也不再复制任何地址或调用剪贴板。

## 自包含与操作

单文件 `code/index.html`，无外链、无网络请求、无第三方依赖。独立打开时自动挂载；点一下整页、或聚焦页面后按回车/空格，折痕会收成纸飞机并飞向右上角分享终点。运行中重复触发会被忽略，不会重启动画。

`?at=0..1` 可冻结在对应进度（用于逐帧对照与截图），终点在进度 ≥ 0.98 时显示完成文案。

## CONFIG 与校验安全

配置优先级：内部 `DEFAULT_CONFIG` → `window.EFFECT_CONFIG` → `mountEffect(el, opts)` 的浅合并，均为逐字段覆盖。`window.DEFAULT_CONFIG` 用 `Object.defineProperty` 定义为 `writable:false, configurable:false` 且内部整体冻结（`sheetLines` 也冻结），整体重赋值无效；`mountEffect` 返回的 `getConfig()` 返回冻结副本。

全部可见/无障碍文案与时长均可配置：

| 字段 | 默认值 | 校验上限/规则 |
|---|---|---|
| `pageTitle` | `预约报名 · DADA 熊猫家园活动彩蛋` | 字符串，trim 非空，≤60 字；仅独立打开时同步 `document.title` |
| `brand` | `DADA · 熊猫家园` | ≤24 字 |
| `sheetTitle` | `预约报名` | ≤24 字 |
| `sheetLines` | 4 行活动页正文（见代码默认值） | 1–6 项数组，每项 ≤48 字；任一项非法则整组回退默认 |
| `targetLabel` | `分享终点` | ≤16 字 |
| `targetDoneLabel` | `分享达成` | ≤16 字 |
| `actionLabel` | `把预约报名页折成纸飞机，飞向分享终点` | ≤40 字 |
| `doneLabel` | `分享达成` | ≤24 字 |
| `hintDone` | `活动彩蛋已达成，可以分享给伙伴了` | ≤60 字 |
| `statusIdle` | `预约报名彩蛋：点击页面，把这一页折成纸飞机飞向分享终点。` | ≤80 字 |
| `statusDone` | `纸飞机已飞抵分享终点，活动彩蛋达成。` | ≤80 字 |
| `durationMs` | `4600` | 必须为有限数字，clamp 到 2400–8000；非法回退 4600 |

校验规则：`EFFECT_CONFIG` / `opts` 非 plain object 时整组忽略；字符串必须 `typeof === "string"`、trim 后非空、不含控制字符 `[\u0000-\u001F\u007F]`、不含 `<` 和 `>`、不超上限；非法值逐字段回退默认；未知字段（如 `html`、`innerHTML`、`__proto__`）一律忽略。源码零 `innerHTML/outerHTML/insertAdjacentHTML/document.write`，动态文案只经 `textContent` 或 canvas `fillText`；XSS payload 只会被拒绝回退为默认或按纯文本处理，不会成为 HTML/脚本。

## mountEffect 契约与宿主隔离

- `window.mountEffect(el, opts)` 只操作传入的 `el`，返回 `{ destroy, update, replay, getConfig, getMetrics, resetMetrics }`；`destroy()` 幂等。
- 仅当文档根 `<html>` 自身带 `[data-dada-standalone]` 时自动挂载到 `[data-pfp-mount]` 并同步 `document.title`（独立实例 destroy 时恢复原标题）；宿主页面任意普通元素带该标记不会把手动 `mountEffect` 当作独立页，也不会改写宿主 `document.title`；嵌入宿主无根标记不自动挂载；`window.EFFECT_DISABLE_AUTOMOUNT = true` 可关闭自动挂载。`?at=0..1` 仅对自动挂载的独立实例生效，嵌入态忽略宿主 URL 的 `at` 参数。
- 同一容器重复 mount 会先销毁旧实例；旧 handle 的 `destroy()` 不会误删新实例 DOM/状态；不同容器互不影响。
- `mountEffect` 使用 `ResizeObserver` 监听传入 `el`/canvas 尺寸变化重绘（尺寸未变不重复绘制），`destroy()` 时 `disconnect()`；`destroy()` 取消 rAF、移除 window resize、ResizeObserver、matchMedia change 与元素 pointer/click/keydown 等全部监听，移除自建 DOM；不改动宿主容器属性、不改写 `html/body` 样式、不查询或修改宿主 `#app`、不占用全局固定 id、不修改 `document.title`（独立模式除外）。
- 所有 CSS 组件选择器统一带 `.pfp-root` 前缀，独立页专属样式限定 `html.pfp-standalone`；无裸 `*` 或全局 `html,body` 规则。
- 键盘：不挂全局 window keydown；嵌入态只在事件目标位于效果根内时响应，宿主 input/button/a/details 原生行为不受影响；按钮使用原生 button 键盘行为，Enter/Space 只触发一次。
- 触摸/指针：支持 pointer/touch，位移阈值 <12px 才算点击；`touch-action: pan-y`，不 `preventDefault` touchmove，不劫持宿主纵向滚动。
- Canvas 为 2D；rAF 回调内不使用 `ctx.filter`/`shadow*`；动画结束停止 rAF（idle rAF=0）。
- `prefers-reduced-motion: reduce`：初始 reduce 直接显示 progress=1、不排 rAF；运行期双向切换均停帧/同步 paint，监听只绑定一次，`destroy()` 后移除。

## 原作逐帧对照结论

使用 OpenCV 对素材 `preview.mp4` 全画幅抽取全部 172 帧（720×362、30fps、5.733s），按动作能量核对阶段：f0–f12 稳定初始页；f13（0.43s）触发；f14–f32（0.47–1.07s）右上/右侧折角并整页卷折出折痕；f32–f78（1.07–2.60s）折叠保持与收拢过渡；f78–f96（2.60–3.20s）变形为纸飞机飞向右上角线框目标；f96–f110（3.20–3.67s）落入目标并切换完成文案；f110 后稳定到 f171。证据目录包含 172 帧原帧、带帧号/秒数的 `grid.jpg`/`keys.jpg`、11 张带全幅缩略图与动态主体裁切的同阶段 3× 局部对比图（f20/f26/f32/f52/f66/f72/f84/f96/f100/f104/f110）。

现版本用线性 0→1 进度逐阶段对齐：

- 折页阶段 p≈0–0.24（约 0–1.1s）：用斜向折痕轴 + 平滑整页卷折几何，右侧/下侧纸张沿对角折痕卷起翻折，露出灰色背面与对角折痕，同时整页顺时针倾斜、下移并缩小。p≈0.07 对齐 f20：整页右手/右上卷折，左侧纸面与文字仍大幅可见；p≈0.13 对齐 f26：整页斜置大块折叠形，白纸正文保留、灰色卷折背面与透视可见；p≈0.20 对齐 f32：形成宽大的折叠纸面/初始纸飞机轮廓，占画面左侧约半屏，不再是细长尖片或丝带。**残余偏差**：当前卷折为参数化斜向平滑卷曲，折面用三角网格着色，因此灰色背面上可见分段明暗带；原作纸张边缘更锐利、折痕更硬且文字排版不同，f26 整页块面比原作略大、位置略偏高，f32 楔形上沿轮廓与原作不完全一致。
- 保持与起飞阶段 p≈0.24–0.86（约 1.1–4.0s）：p≈0.24–0.64 纸飞机完整留在画面内、位于左下（无左缘裁切），机头指向右上目标并保留文字纸面、中心折痕与双面明暗；p≈0.64–0.84 沿弧线飞向右上并在目标左上方缩小悬停，对齐 f52/f66/f72/f78/f84/f96。**残余偏差**：当前纸飞机是单层三角网格折面，轮廓比原作更扁平，缺少原作机翼的叠层厚度与立体折边；目标线框比原作略大且更靠右。
- 落入与文案 p≈0.90–1.0：p≈0.90（f100）飞机仍悬在目标左上方小方框上方、尚未落入；约 p≈0.93–0.98 快速落入目标框内并缩到最终尺寸，目标文字 `targetDoneLabel` 约 p≈0.94–1.0 渐显替换 `targetLabel`，p=0.98 起进入完成态并显示底部提示，p=1.0 稳定（对齐 f104–f110）。最终纸飞机为窄三角折纸形，带中心折痕、双翼明暗与纸面肌理，落点在目标框内且目标线框在飞机之上绘制不被遮死。**残余偏差**：最终机翼层次仍为简化网格，不是原作逐折层叠的完整折纸模型；完成提示为本项目新增的活动页无障碍/可见反馈。

## 窄屏、触摸与减少动态

实测 360×640、390×844、430×932 独立页与 360px 宽嵌入宿主容器：无横向溢出，文字/线框目标/底部提示无重叠，点击与触摸整页可触发并完整播放。触摸纵向滑动由宿主正常滚动，不触发折纸，不 `preventDefault`。减少动态效果初始直接终态，运行期双向切换同步，停止后无 rAF 残留。

## 性能实测

Playwright 无头 Chromium（系统 Chrome）1280×720，通过 `mountEffect` + `replay()` 连续测量 rAF 内绘制耗时（本地 QA 证据 `perf.json`）：

- 前次测量帧数：277；绘制 avg 1.13ms / p95 1.70ms / max 2.30ms（要求 max ≤8ms）
- 动画结束与空闲后 `rafActive=false`，idle rAF=0
- 外链 0、console/pageerror 0

## 自动化验证摘要

本地 QA 自动化覆盖以下场景：mount/destroy 幂等、重复 mount、旧 handle 不影响新实例、双容器独立、宿主 `#app` 与 `html/body` 未污染、逐条检查 CSS 根前缀、挂载前后宿主同名元素的样式和尺寸不变、宿主键盘/纵向滚动不被劫持、360/390/430 独立与嵌入无溢出、触摸点击与拖拽阈值、`?at` 阶段与嵌入态忽略 `at`、CONFIG 合法/非法回退与 XSS payload、`DEFAULT_CONFIG` 不可重写、独立根标记与 title 恢复、ResizeObserver 重绘与 disconnect、无 `innerHTML`、无 filter/shadow、reduce 运行期双向同步、外链 0、console/pageerror 0。证据（原始帧、拼图、3× 局部对比图、截图、`automation_results.json`、`perf.json`、报告）保存在仓库根本地 QA 证据目录，不随 PR 提交。

## 更新记录

见 [CHANGELOG.md](CHANGELOG.md)。
