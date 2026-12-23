# DADA 熊猫世界观 · 螺旋分屏叙事
<!-- SNAPSHOT:BEGIN -->
![效果快照](snapshot.webp)
<!-- SNAPSHOT:END -->

- 作者：Edo (@edo_lunardi)
- 分类：滚动叙事 / 转场
- 状态：ai_recreated
- 版本：1.1.0
- 原文：https://x.com/edo_lunardi/status/2117757773018792447
- 素材 ID：2117757773018792447

## 复刻说明

自包含单文件，无外链、无外链字体或图片。对照原帖 `preview.mp4`（实测 720×540、30fps、75 帧、2.5s）与 `poster0.jpg`（1440×1080）的三段节奏，保留原始左右分屏与螺旋文字隧道结构，并在本次改造中接入 DADA 熊猫世界观语境：

1. **开场分屏**：左暖纸面大标题 + 右上滚动提示 + 底部章节导航，右侧留空透明。默认标题三行「熊猫 / 世界观 / DADA」，眉题为「DADA · 熊猫世界观」。
2. **螺旋文字隧道**：滚动推进后，纸面分屏左移、螺旋文字隧道完整可见。隧道文字使用「DADA 熊猫世界观」，由滚动进度唯一驱动旋转角（`shift = progress * 4.2`，固定常量，无时间累积自转）。
3. **章节收束**：继续滚动进入反向分屏，左侧墨底 echo 叠字，右侧纸面收束句「在竹林深处，翻开第一页世界观。」。

## 参数化（CONFIG）

支持 `window.EFFECT_CONFIG`（全局默认）、`window.mountEffect(container, opts)`（实例覆盖）与实例 `update(next)`（增量覆盖）。默认文案与字段：

- `title`：页面标题（仅独立模式写入 `document.title`）
- `brand`：开场眉题
- `markLines`：开场大标题三行与收束 echo 共用（1–6 行，每行不超过 24 字）
- `ribbonText`：螺旋隧道文字
- `statement`：收束句
- `navItems`：`[{ label, to }]`，`to` 为 0–1 进度，最多 6 项
- `cueLabel`：右上滚动提示
- `aria`：`{ stage, landing, follow, nav }`
- `palette`：`{ paper, ink, void, ribbon }`，仅接受 3/6 位十六进制颜色
- `trackHeight`：滚动轨道高度，仅接受 `200vh..600vh` 或 `600px..4000px`

所有字段严格校验：类型不符、非有限数、超长、空字符串、非法 hex、非法 trackHeight、非法 nav 项都会回退默认值或被过滤（字符串 trim 后校验，超出长度上限按非法处理）。`update(null)` / 非对象入参不改变现有有效配置。所有配置字符串只经 `textContent` 写入，颜色与轨道高度写入前均通过白名单校验，杜绝 HTML 注入。

## mountEffect / destroy 契约

```js
const api = window.mountEffect(container, opts);
api.getConfig();      // 当前有效配置副本
api.update(next);     // 增量更新并校验
api.setProgress(0.5); // 手动定位进度 0..1
api.getState();       // { progress, renderedProgress, scrollProgress, reduced, destroyed, stage, standalone }
api.destroy();        // 解绑 scroll/resize/pointermove/matchMedia/ResizeObserver 并移除创建的 DOM
```

- 仅在独立页面（`html[data-ess-standalone]` + `[data-standalone-stage="true"]`）自动挂载；作为脚本嵌入宿主时不会自动创建或移动任何 DOM，必须由宿主调用 `window.mountEffect(container, opts)`。
- 所有样式限定在 `.ess-` 作用域与 `html[data-ess-standalone]` 内，不改写宿主 `#app`、body/html 的类名、样式或布局。
- 同一容器重复挂载会先销毁旧实例；新实例接管后旧实例的所有监听与 DOM 均已清理。
- 滚动进度通过 `track.getBoundingClientRect()` 相对视口计算，不依赖全局 `window.scrollY`，可嵌入宿主任意位置或长页；滚动只读 passive，不 `preventDefault`、不锁定页面滚动。

## 无障碍与响应式

- `prefers-reduced-motion: reduce` 初始及运行期切换均立即停在静态确定画面（渲染进度 `REDUCED_PROGRESS = 1` 的收束分屏，`getState().progress` 返回实际渲染进度 1，同时保留 `scrollProgress` 记录真实滚动位置），无 rAF 循环、无指针视差、无自转；切回 `no-preference` 时无条件按当前 `scrollProgress` 立即重绘并刷新分屏 transform、stage 与 aria-live（即使滚动位置未变化），随后恢复被动滚动驱动。
- 阶段切换同步更新 `aria-live` 提示、`aria-hidden` 与 `inert`；底部导航按钮可键盘聚焦，点击后滚动到对应进度。
- 360×640 / 390×844 / 430×932 与 1280×720 下无横向溢出，标题、导航与 statement 互不重叠；短高度横屏保留左右分栏并缩小字号。

## 运行与验证

独立打开 `code/index.html` 即自动挂载，可用 `?at=0..1` 定位调试进度。Canvas 仅使用 2D 绘制与离屏 ribbon 缓存，不使用滤镜、阴影模糊或任何外链资源。
