# 更新记录

## 1.2.0 — 2026-12-23

- 来自 #384 对照原帖复查与 DADA 官网契约改造：默认标题、副标、三个探索节点与项目卡片文案改为 DADA / 熊猫家园游戏官网语境（`DADA.` / `探索熊猫家园` / `角色` / `区域` / `章节`），节点描述随选中同步展开；所有节点数据、文案、配色、球体与动效参数收口进冻结的 `CONFIG`，`items` 固定 3 个种子圆并逐字段校验。
- 安全：全部配置文本只经 `textContent` / ARIA 属性写入，彻底不使用 `innerHTML` 等 HTML 拼接；颜色只接受十六进制、数值钳制范围、`href` 过滤危险协议，恶意配置不执行脚本、不产生注入节点。
- 组件契约：`window.mountEffect(container, config)` 支持元素或选择器，非法容器抛 `TypeError`；返回冻结句柄 `{ destroy, update, setActive, getConfig, getMetrics, resetMetrics, frameStats, replay }`；同容器重复挂载先彻底销毁旧实例，`update()` 同步文案/颜色/几何/标题卡片显隐，`destroy()` 幂等并恢复容器原有子节点、标题与 `html` 标记。
- 宿主隔离：移除全局 `*` / `body` / `html` / `:root` 样式覆盖，全部 CSS 选择器限定在 `.fsn-root ...` 或 `html[data-fsn-standalone] ...`；独立演示页仅由专属标记 `[data-fsn-standalone]` 自动挂载并加独立根类；不触碰宿主 `#app` / `body` / `html`，不注册 document/window 键盘或滚动监听。
- 交互与多端：指针坐标按 `getBoundingClientRect()` 换算并适配容器 padding/border 与页面滚动，无 Y 轴镜像；`touch-action: pan-y` 保留纵向触摸滚动，`pointercancel` 不误选；新增缓慢自转、选中节点到中心徽标的淡虚线层次，以及左下角节点项目卡片；`prefers-reduced-motion` 双向切换真正停/启 rAF，reduce 下拖拽无惯性。
- 资源与性能：`destroy()` 清理 rAF、计时器、ResizeObserver / IntersectionObserver 与全部事件监听并清零 Canvas；分形圆堆积提升到 320 圆、光斑放大并更贴合原帖全圆覆盖与暖冷色边层次；稳态单帧 avg 0.41ms / p95 1.40ms / max 2.50ms（≤ 8ms），断网零报错零外链。
- 同步刷新 1280×720 首帧 `snapshot.webp`、README 契约与验证记录（v1.1.0 → v1.2.0）。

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
