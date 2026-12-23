# 结冰碎裂全息卡（DADA 破冰抽卡）
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->



- 作者：Jae (@Jaenam97)
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/Jaenam97/status/2123418601713762583
- 素材 ID：2123418601713762583
- 版本：1.1.0

## 许可

原帖没有附上可供再分发的代码、着色器或开源许可。这里不声称拥有许可。本目录不收录原视频、海报或截图。

## 复刻说明

自包含单文件，无外链，也不嵌入原帖媒体。以原帖 1200×750、25fps、176 帧、约 7.04 秒的预览视频为对照基准，逐帧核对结冰静态、裂纹生长、碎裂飞溅与全息凭证倾斜扫动。

页面改为 DADA 游戏官网的「破冰抽卡 / 稀有掉落」场景，彻底去除原帖的商标与旧场景文案：黑底卡面覆霜结冰，卡面显示 DADA、破冰抽卡、LIMIT POOL、限定卡池、概率 UP · SSR 与 UID；点击或触摸冰面，白蓝双线裂纹与冰晶碎片从落点生长；点击「破冰开卡 →」，整张卡碎成三角冰片旋转飞溅下落；从碎裂处弹性弹入一张带透视、随指针或触摸倾斜的全息「稀有掉落凭证 / DROP TICKET」，虹彩条带与细碎闪光随倾斜流动；点「再破一块」回到结冰卡。卡面使用八芒星徽记，不使用任何卡片组织商标或仿制卡面元素。凭证只列游戏掉落品项与稀有度。

裂冰、碎裂、冰晶纹理与虹彩均为本页现写，未使用 HTML-in-Canvas 或原帖着色器。

## 嵌入契约

- 入口：`window.mountEffect(el, opts)`。`el` 可为元素或选择器；返回 `{ destroy(), update(nextOpts), replay() }`。重复挂载同一个元素会先销毁旧实例。
- 配置：挂载前可设 `window.EFFECT_CONFIG`，也可传 `mountEffect` 第二参数；与默认配置深合并，`opts` 优先于全局配置。`update(nextOpts)` 在当前配置上局部更新并保持当前阶段（结冰 / 碎裂 / 凭证），只重绘文案与几何；`replay()` 回到结冰卡面。
- 字段（均有默认值、类型与长度校验）：`brand`, `title`, `subtitle`, `series`, `cardUid`, `poolLabel`, `rateLabel`, `actionLabel`, `receiptTitle`, `receiptSubtitle`, `receiptVenue`, `receiptCodeLabel`, `receiptCode`, `receiptDateLabel`, `receiptTimeLabel`, `dropNoLabel`, `dropNo`, `thanks`, `againLabel`, `hintCrack`, `hintDrop`, `hintReceipt`, `ariaCanvas`, `ariaReceipt`, `ariaAction`；`items`（数组，最多 6 项，每项 `{ name, rarity }`）；`voucherLabels`（对象，含 `guarantee`, `rarity`, `hologram`, `note`）；`maxImpacts`（数值 4–24，默认 14）。
- 校验：字符串必须为非空、去首尾空白后不超上限、不含控制字符，否则回退默认；`items` 只接受对象数组并过滤非法项，无有效项时回退默认，最多 6 项；`maxImpacts` 仅接受有限数值并取整钳制到 4–24，其余类型回退默认。配置字符串只写入 `textContent`、Canvas `fillText` 或 ARIA 标签属性，不拼接 HTML、不注入 CSS，杜绝 XSS。超长 `actionLabel` 会自动降字号并在必要时以省略号截断（Canvas 卡面与 DOM 按钮一致）；卡面其余长文案按可用宽度缩字/截断并传 `fillText` 的 `maxWidth`。
- 宿主隔离：所有 DOM、Canvas 与 scoped `<style>` 都创建在传入容器内；不查询或改动 `#app`、`body`、`html`。根容器宽高完全跟随传入容器（无固定最小高度）；宿主需给容器明确尺寸，0×0 或过小容器会空布局停绘且不撑开宿主；独立打开时标记容器使用 `100vh / 100dvh`。独立打开时页面只有一个专属标记容器 `<div data-iced-standalone></div>`，仅当 body 除该标记和 script 外无其它内容才自动挂载。挂载时暂存容器原有子节点，`destroy()` 原样恢复。
- 清理：`destroy()` 幂等，取消 `requestAnimationFrame`、断开 `ResizeObserver`、移除全部 window/容器/元素/matchMedia 监听、关闭 `AudioContext`、清空数组并释放离屏 Canvas、删除实例 DOM 与样式、恢复容器原有内容。
- 触摸与窄屏：统一使用 Pointer Events（鼠标/触摸/笔）；触摸点击冰面裂开，拖动或移动可倾斜凭证，松手/`pointercancel`/失焦缓动回正。主按钮与「再破一块」触控目标均不小于 44px。360–430px 宽度下卡片与按钮不出视口、提示不与卡片/按钮/凭证重叠、凭证可滚动不溢出、页面无横向滚动条；独立页高度使用 `100dvh`。
- 纵向滚动：Canvas 与交互层 `touch-action: pan-y`，不在 `touchmove`/`wheel` 上 `preventDefault`。
- 减少动态：响应 `prefers-reduced-motion: reduce` 及运行期变化；裂纹直接出现、不生成飞溅粒子与冰片、凭证立即到位、虹彩不自动扫动、倾斜幅度收小，仍可点击破冰与重置。
- 性能：Canvas 渲染循环不使用 `ctx.filter` 与 `ctx.shadowBlur`，静态卡面缓存到离屏 Canvas；Chromium rAF 300 帧实测单帧耗时低于 8ms。
- 无障碍：Canvas 可聚焦并带 `role="img"` 与 `aria-label`，Enter/Space 在落点裂冰；按钮为真实 `<button>` 且有可见 focus-visible；凭证带分组语义与 `aria-label`；提示为 `aria-live="polite"`。
