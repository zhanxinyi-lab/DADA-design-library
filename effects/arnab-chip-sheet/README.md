# 筛选芯片从按钮长出面板

<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：Arnab Debnath (@arnab_design)
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/arnab_design/status/2124235064125034827
- 素材 ID：2124235064125034827
- 版本：2.2.0

## 许可

原帖没有附上代码或开源许可。这里不声称拥有许可。本目录不收录原视频、海报或截图。

## 复刻说明（DADA 熊猫家园角色筛选语境）

自包含单文件，无外链。视觉与交互沿用 2.1.0 对原帖的逐帧复刻：FAB + 胶囊整组 morph 成面板、chip 按排 stagger 淡入、雾面背景 blur + dim、折回宽度过冲、已选项蓝字 + 蓝点角标、入场圆球编排、折回胶囊横滑暗示。

默认内容换成 DADA 熊猫家园官网的角色筛选：八个熊猫世界角色（竹安安、雪团团、雾蒙蒙、溪糖糖、云朵朵、火绒绒、墨团团、星竹竹），每个带 `id / name / rarity / element / role / power / tone / dex / obtained` 字段。四个维度：排序（`sort`，type `sort`）、稀有度（`rarity`，filter）、属性（`element`，filter）、阵营（`role`，filter）。六个排序项两两产出不同顺序：推荐排序 / 稀有度优先（SSR→SR→R，同档按战力降序）/ 战力从高到低 / 战力从低到高 / 最新入手 / 图鉴编号。角色网格按真实维度重排与过滤。

## CONFIG 2.2.0

全部默认数据、文案、色彩、动画/弹簧参数收口在脚本顶部 `Object.freeze` 深层冻结的 `CONFIG`，并暴露为 `window.DEFAULT_CONFIG` 与 `window.ARNAB_CHIP_SHEET_DEFAULT_CONFIG`。合并优先级：`DEFAULTS < window.EFFECT_CONFIG < mountEffect(container, config)`。`getConfig()` 返回当前配置的深拷贝。所有字段逐项校验，未知字段忽略，非法值回退默认或上一有效值：

- `dimensions`：`[{ key, label, icon, sheetTitle, type }]`，`type` 为 `sort` / `filter`；`icon` 只接受内置 SVG 图标白名单 key（`sort` / `rarity` / `element` / `role` / `filter` / `sliders` / `leaf` / `star`），未知回退默认。
- `options`：`{ <dimensionKey>: string[] }`，每维度第 1 项为默认（不占筛选）。
- `defaultSelected`：`{ <dimensionKey>: string }` 初始默认项。
- `multi`：`false` 单选互斥 / `true` 同维度多选。
- `applyLabel` / `clearLabel` / `hint`：文案（字符串限长）。
- `accent` / `rarityColors` / `defaultCardTone`：颜色仅接受 `#rgb` / `#rrggbb` / `#rrggbbaa`。
- `entryIntro`：挂载后是否自动播放入场（`false` 关闭）。
- `characters`：角色卡池数组，含 `id / name / rarity / element / role / power / tone / dex / obtained`；缺失 `dex` / `obtained` 时排序回退 `id`。
- `rarityOrder`：稀有度排序档位，默认 `["SSR","SR","R"]`。
- `motion`：时长、圆角、入场时间轴、开合弹簧（zeta / omega）等动画参数，数值钳制。

## 安全 / XSS

源码不使用任何 HTML 字符串注入接口，所有 DOM 以 `createElement` / `createElementNS` / `textContent` / 设置属性构建；图标来自内置结构化 SVG 定义表，由 `createElementNS` 创建 path / circle 等节点，配置里的 `icon` 只是白名单 key。所有可配字符串只经 `textContent` 或属性文本写入。配置解析逐字段校验：字符串限长、数值钳制、颜色白名单正则、数组限长、未知字段忽略，并拒绝 `__proto__` / `constructor` / `prototype` 键。

## 组件契约 / 宿主隔离

- `window.mountEffect(container, config)`：`container` 支持 Element 或选择器字符串，非法容器抛 `TypeError`。返回冻结句柄：`{ destroy(), update(next), getConfig(), replayIntro(), frameStats() }`；`update({ action: "replayIntro" })` 也支持。
- 嵌入：组件根 `.cs-root` 为 `position:relative; width:100%; height:100%; min-height:0; overflow:hidden`，只追加自建 root，不搬运/移除宿主原有子节点；`destroy()` 只移除自建 root。
- 独立演示页：仅当页面存在专属标记 `[data-cs-standalone]` 且 `body` 除该标记与 `script` 外没有其它元素时自动挂载；此时仅在组件根加 `.cs-root--standalone`（`position:fixed; left:50%; top:0; transform:translateX(-50%); width:min(440px,100vw); height:100dvh; box-shadow:0 0 0 100vmax #e8e5e0`，即 440px 居中列 + 全视口米色底），不修改/覆盖宿主 `html` / `body` 的任何样式、类、属性、`#app` 或 `document.title`。
- 重复对同一容器调用 `mountEffect`：用 `WeakMap` 记录实例，先彻底销毁旧实例；旧句柄之后调用 `destroy()` 不影响新实例。`destroy()` 幂等，清理 rAF、全部事件监听、`ResizeObserver`、`IntersectionObserver`、`matchMedia` 监听并移除自建 DOM。

## 键盘 / 滚动 / 触摸

不绑定任何 `document` / `window` 级键盘、滚轮或触摸监听。Escape 只在组件 root 的 `keydown` 处理，面板打开时焦点移入 sheet/chip，Escape 冒泡到 root 关闭。FAB、分段、芯片与按钮均为原生 `button`，Enter / Space 原生可用；芯片组方向键 / Home / End 在 `chipsBox` 内处理。不设置 `touch-action:none`，不拦截纵向触摸滚动；胶囊条自身横向滚动保留。

## 自适应 / 性能 / 降级

- 样式完整 CSS 同时保存在脚本内字符串常量：挂载时若 `document.head` 中没有 `style[data-cs-style]`，以 `createElement("style")` + `textContent` 注入一份，嵌入式宿主只注入 `<script>` 也能正常工作；独立页保留同一份 `<style data-cs-style>`，已存在则不重复注入，`destroy()` 不移除共享样式。CSSOM 每条规则（含媒体查询内）均以 `.cs-root` 开头；JS 类名/选择器均为 `cs-` 前缀。
- 所有可见文字状态按 WCAG 相对亮度对比度 ≥ 4.5:1 调色（含禁用态按钮文字、卡片副标题、hint、稀有度角标白字、Apply 启用态白字、已选亮蓝字）。
- 桌面与 360 / 390 / 430 宽无横向溢出；面板四边按 root 尺寸 clamp 始终在 `.cs-root` 内，矮容器（如 360×300）内容区可纵向滚动。芯片行数按真实 DOM 测量，resize 失效重测；胶囊条横滑暗示 `fitBarCutoff` 保留且每次重测先清零内边距。
- 静止态无持久 rAF：仅展开、折回、入场播放期间申请 rAF，结束即停；`frameStats()` 可查看帧数/帧耗时。
- `prefers-reduced-motion` 双向切换：reduce 时展开/关闭/入场直接终态且不申请 rAF；运行时切回 no-preference 后动画恢复；监听在 `destroy()` 解除。

## 证据说明

本版为现有 2.1.0 视觉/交互复刻之上的语境、配置收口与宿主隔离契约改造，不改变原有效果机制与版式；`snapshot.webp` 为 1280×720 首帧稳定态截图。改动限于 `code/index.html`、`README.md`、`CHANGELOG.md` 与 `snapshot.webp`。
