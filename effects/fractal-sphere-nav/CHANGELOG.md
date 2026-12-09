# 更新记录

## 1.1.0 — 2026-12-08

- gameweb 化改造：展示文案从原帖作者的研究项目名与英文标题换成 DADA 游戏官网语境（`DADA.` / `探索未知的世界` / `角色` / `世界观` / `预约`），全部可配置。
- 补统一组件契约：文件顶部 `GAMEWEB-CONTRACT` 注释；`window.EFFECT_CONFIG` + `Object.assign` 默认值合并；`window.mountEffect(container, config)` 返回 `{ destroy(), update(next), setActive(i) }`；独立打开自动挂载到 `.effect-stage`；同一容器多实例互不干扰。
- 新增鼠标/触屏统一拖拽旋转（pointer + setPointerCapture，带惯性衰减，6px 拖动阈值，点按即选中）；拖动暂停自动循环，松手 650ms 恢复；导航按钮随种子圆旋转，标签文字保持正立。
- 全部状态收进闭包；`destroy()` 用 AbortController 一次性解绑事件，释放 rAF、计时器、ResizeObserver / IntersectionObserver / matchMedia 监听与自建 DOM，重复调用安全。
- 尺寸用 ResizeObserver 自适应容器，DPR 上限 2 并监听变化；不可见时暂停 rAF。
- 性能：删除循环内 `ctx.filter='blur(1px)'`（契约禁止），改一次性 3×3 盒式模糊柔边，视觉不变差，实测单帧平均约 0.25ms。
- prefers-reduced-motion：读取并监听变化；reduce 时不自动循环、无惯性、切换瞬移。
- 嵌入注意：根节点 `touch-action: pan-y` 竖向滚动不锁；无 wheel 监听；0 外链自包含。

## 1.0.1 — 2026-11-19

- 高亮不再每帧重算整张图。光斑只在位置或形状变化时生成，并复用同一块缓冲。指针、方向键和按钮切换仍在。

## 1.0.0 — 2026-11-19

- 首次收录。按原帖约 21 秒视频复刻分形圆堆积球体，以及三个导航项之间的液态高亮导航。
- 不嵌入原视频或海报。许可未核验，页面不声称已获许可。
