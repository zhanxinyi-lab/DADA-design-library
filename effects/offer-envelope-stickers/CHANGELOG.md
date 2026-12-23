# 更新记录

## 1.1.0 — 2026-12-23

- 改造为 DADA · 熊猫家园 游戏官网「预约奖励 / 福利信封」语境：页面标题、文案、aria、信封正面与 12 张预约奖励贴纸全部重写，图形自绘 SVG/CSS，去除原帖语境与原创品牌词。
- 对照原帖 240 帧重调节奏：封口先掀开、贴纸分批沿弧线飞出（非齐射）、落地回弹、两张正面贴纸后段飞回信封正面并轻微回弹。
- 新增全量配置 `DEFAULT_CONFIG` / `window.EFFECT_CONFIG` / `mountEffect(el, opts)`，文本与 `stickers` 白名单严格校验，动态文案只走 `textContent`，无 `innerHTML`。
- 新增 `mountEffect` 宿主隔离契约：返回 `destroy/update/replay/getConfig/getMetrics/resetMetrics`，同容器重复挂载先销毁旧实例，彻底清理 rAF/计时器/事件监听，CSS 全部作用域化，不写全局样式、不占用全局 id、不碰宿主 `#app`。
- 补齐触摸 pointer 交互、`touch-action: pan-y`、360–430px 窄屏与嵌入窄容器适配。
- 补齐 reduced-motion 初始终态与运行期切换、性能帧耗时采样（frames/avgMs/maxMs/p95Ms）、独立页与嵌入页 QA 验证。

## 1.0.0 — 2026-11-25

- 首次收录（AI 复刻）。按实测 8.00 秒预览复刻信封开口、贴纸分批沿弧线飞出并贴住。
