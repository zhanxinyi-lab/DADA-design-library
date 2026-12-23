# 更新记录

## 2.2.0 — 2026-12-23

- DADA 熊猫家园角色筛选语境：标题/提示/角色卡池/维度选项换成八个熊猫世界角色与排序、稀有度、属性、阵营四个维度；角色补齐 rarity/element/role/power/tone/dex/obtained，六个排序两两产出不同顺序。
- 全部默认数据、文案、色彩、动画/弹簧参数收口到脚本顶部深层冻结的 CONFIG，暴露 `window.DEFAULT_CONFIG` / `window.ARNAB_CHIP_SHEET_DEFAULT_CONFIG`，保留 `window.EFFECT_CONFIG` 与 `mountEffect(container, config)` 覆盖（DEFAULTS < EFFECT_CONFIG < 调用参数）；字段逐字段校验、颜色白名单、数组/字符串限值、防原型污染，`getConfig()` 返回深拷贝。
- 安全收口：移除全部 HTML 字符串注入用法，DOM 全部以 createElement/createElementNS/textContent/属性构建；图标改为内置结构化 SVG 定义表与白名单 key。
- 宿主隔离契约：`mountEffect` 支持 Element 或选择器（非法容器抛 TypeError），返回冻结句柄 `{ destroy, update, getConfig, replayIntro, frameStats }`；WeakMap 保证同容器重复挂载先销毁旧实例；独立演示页仅识别 `[data-cs-standalone]` 标记且 body 无其它元素时自动挂载，全屏只加 `.cs-root--standalone`，不改宿主 html/body。
- CSS 全部限定在 `.cs-root` 前缀下，移除 head 全局规则；移除 document/window 级键盘监听，Escape 仅走组件 root keydown，焦点移入 sheet/chip；不设置 touch-action:none。
- 脚本内置完整 CSS 字符串：挂载时若 head 无 `style[data-cs-style]` 则 createElement("style")+textContent 注入，已存在不重复注入，destroy 不移除共享样式；嵌入式仅注入 script 也可用。
- 可见文字对比度全部校准至 WCAG ≥ 4.5:1（副标题/hint 改 #68625b，稀有度角标底色加深为 #8a6a1f/#5f4690/#34618f/#93395a，Apply 启用态改深蓝 #1c6fb5 白字，禁用态文字改 #959a9f/#8e9399）。
- 面板几何按 root 尺寸 clamp、矮容器内容区可滚动；reduced-motion 双向切换与 destroy 全量清理 rAF/监听/观察器。

## 2.1.0 — 2026-12-10

- 补入场圆球编排（#291）：直径 52px 的黑圆（与胶囊同色 #101210）从 dock 下方升起、静置、水平拉伸成胶囊宽（高度与圆角不变），胶囊内容淡入、FAB 左滑贴合；时间轴按原帖 30fps 帧序实测（f010 露头→f016 就位→f019–f022 拉伸→文字 23–26 淡入→FAB 27–33 归位，总约 1130ms）。挂载自动播一次（cfg.entryIntro:false 关闭），update({action:"replayIntro"}) 可重播；挂载时不在视口内不空播，IntersectionObserver 等首次进入视口（30% 阈值）再播；入场期间点击 FAB/胶囊直接落终态，reduced-motion 直接终态。
- 更正原帖收起段解读：逐帧放大复核确认收起时没有圆球中间态——此前分析的「圆核」是录屏触摸点涟漪；收起实为宽度守恒收矮+圆角放大+弹簧过冲回摆，本轮收起行为与上一轮一致，仅注释更正。

## 2.0.1 — 2026-12-09

- 排序六项换成角色语境：推荐排序 / 稀有度优先（SSR→SR→R，同档按战力降序）/ 战力从高到低 / 战力从低到高 / 最新入手 / 图鉴编号；角色数据补 dex（图鉴编号）与 obtained（入手序号）字段，缺失时回退 id；占位数据的 dex、战力与入手序号交错分布，六个排序维度两两产出不同顺序。排版与动画不动。
- 面板目标高度改按真实行数计算：行数缓存随芯片重建与宽度变化失效，目标几何时同步重测。窄屏（约 360px）六字长芯片放不下每排两枚时，面板随真实行数加高，内容不再溢出底边。

## 2.0.0 — 2026-12-09

- 按原帖逐帧分析重做（#291）：FAB+胶囊整组变形成面板、内容按排淡入、雾面毛玻璃背景、流水行芯片、主动选择带 × 徽、Apply/Clear 禁用态、收回宽度过冲、应用后蓝字+蓝点角标、胶囊可横滑；场景换角色卡池并接入 gameweb EFFECT_CONFIG / mountEffect 契约。

## 1.0.2 — 2026-11-25

- 上一次关闭的超时兜底不再误伤下一次折回。到点时要对上这一次的标记，否则直接丢掉。

## 1.0.1 — 2026-11-25

- 面板折回途中再按 Esc，不再把释放回调冲掉。弹层、遮罩和 inert 都会收掉，焦点回到排序芯片。

## 1.0.0 — 2026-11-25

- 首次收录（按预览视频复刻）。筛选条从筛选钮展开，排序面板从芯片长出，选完折回芯片。
