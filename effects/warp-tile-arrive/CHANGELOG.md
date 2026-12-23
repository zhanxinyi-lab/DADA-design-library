# 更新记录

## 1.1.0 — 2026-12-23

- 移除 `wheel` / `touchstart` / `touchmove` 的 `preventDefault` 劫持与 `touch-action: none`；改为 track + sticky stage + 被动 scroll 监听，progress 由滚动位置线性映射 0–1，反向严格原路回退，静止无 rAF 循环。
- DADA 化视觉叙事：默认语境改为 DADA · 熊猫家园游戏官网；Canvas 自绘熊猫/竹林/山景/星象抽象预览卡，实现首屏风车大标题、两张预览卡老电视扭曲飞入并上移、中段标题切换、色块散开与多卡网格落定。
- 全量配置化：新增 `window.DEFAULT_CONFIG`、`window.EFFECT_CONFIG`、`mountEffect(el, opts)` 契约（destroy / update / replay / getConfig / getMetrics / resetMetrics / setProgress）、严格配置校验与文本安全回退、宿主隔离与多实例清理；清除全部占位文案。
- 保留 `?at=` 独立页确定性定位；完善窄屏/触摸、减少动态、性能与安全验证证据。

## 1.0.0 — 2026-11-27

- 首次收录。青绿色底上的扭曲从中心拉开，纯色块沿同一段进度被拉长、弯着飞开，最后落成松散方块。
- 素材 2125965920547840252。写代码：Cindy。
