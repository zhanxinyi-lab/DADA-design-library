# 更新记录

## 1.1.0 — 2026-12-23

- 改造为 DADA 熊猫世界观「世界观 / 版本章节」语境：默认文案支持 `title`、`brand`、`markLines`、`ribbonText`、`statement`、`navItems`、`cueLabel`、`aria`、`palette`、`trackHeight` 全字段参数化（关联 Issue #360）。
- 新增严格配置校验与回退：类型、长度、有限数、hex 颜色、trackHeight 范围与 nav 项过滤，全部文本经 `textContent` 写入防 XSS。
- 提供 `window.mountEffect(container, opts)` 契约（`getConfig` / `update` / `setProgress` / `getState` / `destroy`），样式收敛到 `.ess-` 作用域与独立页标记，嵌入宿主时不改写 `#app`/body/html。
- 取消时间累积自转，螺旋旋转仅由滚动进度决定（`shift = progress * 4.2`），正反向滚动同一进度画面一致；清理 rAF/scroll/resize/pointermove/matchMedia/ResizeObserver 监听与 DOM。
- 保留 landing/follow/隧道节奏与离屏 ribbon 缓存；reduced-motion 初始/运行期双向切换均立即同步画面与 aria（`getState().progress` 反映实际渲染进度并单独提供 `scrollProgress`，离开 reduce 时无条件按真实滚动进度重绘），清理未使用的 rAF 死代码与重复字段；刷新 1280×720 `snapshot.webp`。

## 1.0.2 — 2026-11-29

- 补上自录复刻页 `preview.webm`（1280×720，vp9，25fps，411 帧，实测 16.44 秒）。目录 `duration_s` 按这段时长四舍五入为 16。效果代码未改。

## 1.0.1 — 2026-11-09
- 分屏标成 `aria-hidden` 时同步加上 `inert`，键盘不会再聚焦到已经移出画面的按钮。
- 短视口横屏（约 640×360）保持左右分栏并缩小叠字，避免标题压到眉题和底部导航。
- README 写明底部四个词对应三段滚动：Atlas 和 Signal 都在反向分屏内，只是进度不同。

## 1.0.0 — 2026-11-09
- 首次收录（AI 复刻）。按原帖与站点首屏可见的左右分屏、螺旋文字隧道和反向落版做成可换字的单页。
