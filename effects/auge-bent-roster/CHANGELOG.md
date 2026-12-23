# 更新记录

## 1.1.4 — 2026-12-23

- 收紧 B1 严格屏蔽：删除 `pointercancel` 后按 scrollY/方向恢复 touch 兜底的例外逻辑（cancelPending/cancelScrollY/cancelY 全部移除）；Pointer Events 手势在 `pointercancel` 后到 `touchend`/`touchcancel` 之间不再 select/release，下一新 `touchstart` 才重置 blocked。
- `onPointerCancel` 仍清空选中并复位手势状态；纯 Touch（无 PointerEvent）路径保持 tap / 拖动 / 拖出 / touchcancel / 滚动清空。
- 说明：浏览器以 pan-y 接管纵向拖动时 PointerEvent 路径的跨项拖动会被 `pointercancel` 取消（真实滚动取消优先）；无 PointerEvent 纯 Touch 兜底路径的拖动 0→7 松手仍保持 7。

## 1.1.3 — 2026-12-23

- 修复 B1 触摸纵滚误触发/遗留选中：Pointer Events 路径在 `pointercancel`（滚动接管）时清空选中并持续屏蔽 touch 兜底；无滚动位移的拖动选择仍可连续切换并在按钮上松手保持；纯 Touch 兜底路径独立支持 tap / 拖动 / 拖出清空 / touchcancel 清空 / 滚动清空，`touchcancel` 后屏蔽本次手势残余事件。
- 修复 shader 编译/链接失败时的 Canvas2D 回退：丢弃失败 WebGL 上下文并替换为新 canvas（保留 class/id/aria-hidden/尺寸与位置）后再取 2D 上下文，回退可正常绘制。
- 其他回归保持：H1 空闲 rAF=0、H3 离开卡片无扭曲残留、reduce hover 稳定、窄屏 44px 零重叠、mountEffect destroy/重挂、性能 warm 帧 ≤8ms。

## 1.1.2 — 2026-12-23

- 修复复审 H2 触摸拖动松手被清空：touchend 改为按 changedTouches 落点调用 releaseAtPoint，落在名单项上保持该项，只有真正落在名单/卡片空白或外部才收回；touchcancel 才按取消规则收回；touch 监听在 Pointer Events 接管时不再重复选择。
- 修复复审 H3 鼠标离开卡片后 localPull 扭曲残留：pointerleave 时归零 pull 并立即重绘一次，不启动 rAF；H1 空闲 rAF 为 0 的结论保持。
- 底边弧度对齐原帖实测：宽屏垂直透视系数收到 0.05，顶边近平直、底边约 1–2px 轻弧，bbox 高度比约 0.365、中心 x≈0.50。
- 独立页 `update({title})` 同步 `document.title`（`syncDocumentTitle` 仅自动挂载实例启用，多实例页面不受影响）。
- 补充对应复测数据与证据。

## 1.1.1 — 2026-12-23

- 修复空闲 rAF 永不停：无选中项时不再按指针位置维持 pull 动画，离名单直接收敛到静止态，指针在卡内空白不再触发循环。
- 窄屏 360/375 名单项不再重叠：窄屏按钮固定 44px 触控高度并按容器高度动态排布，8 项 bbox 互不相交、命中自身、可点可达且无横向溢出。
- 减少动态宽屏选中不再移动名单位置（固定命中宽度与居中定位），hover 后小范围移动不串项不清空，真正移出名单才收回。
- 性能优化：降低网格密度、合并左侧预览为单缓冲多次绘制、缓存样式写入、预热着色器与纹理；在独立 600+ warm 帧测试中全部帧 ≤8ms。
- 曲面几何按原帖逐列实测收敛：顶边近乎平直、底边弧线、bbox 高度比约 0.368（x≈0.30–0.70，y≈0.30–0.67）。
- `roster` 不完整/非数组/非法项（`[{}]`、`[null]`、字符串等）统一安全回退默认 8 条；`update` 重建名单保留焦点与 active；pointerdown 仅响应主键并合并触摸/指针选择逻辑；WebGL 上下文恢复后强制重绘。

## 1.1.0 — 2026-12-23

- 名单与文案参数化：默认改为 DADA REALM 角色名录 8 条（001–008），移除全部占位词与原品牌名；角色卡按色板程序化自绘，支持 `window.EFFECT_CONFIG` 与 `mountEffect(el, opts)` 传入 `roster`/`title`/`hint`/`ariaLabel`，空或不完整数据安全回退默认 8 条。
- 新增 `window.mountEffect(el, opts)` 契约，返回 `{ destroy, update, replay, getConfig }`；容器隔离、`ResizeObserver` 自适应、同页多实例互不干扰；`destroy()` 幂等彻底清理监听、rAF、ResizeObserver 与全部 WebGL 资源并支持同容器重挂。
- 补全触摸交互（pointer/touch 轻点选中、按住拖动连续切换、离开松手收回、不阻断纵向滚动）与键盘操作。
- 窄屏断点改为容器宽度 ≤560px，720×540 恢复宽屏结构；360–430px 无横向溢出、8 项均可点可达。
- 宽屏曲面位置按原帖实测几何校正到卡片中心（x≈0.30–0.70、y≈0.30–0.67），名单当前项偏右（约卡宽 0.72），非当前项居中分布。
- 空闲停止 rAF 循环，交互/过渡时再启动；WebGL 上下文丢失自动恢复，保留 Canvas 2D 降级。
- `prefers-reduced-motion` 初始与运行中切换实时生效：无连续 rAF、选中即完成态、指针移动不拉动曲面、离开名单直接收回。
- 更新 README、CHANGELOG 与 DADA 外观快照。

## 1.0.2 — 2026-11-24

- 减少动态时，单个名单按钮的指针离开不再改曲面。只有指针离开整个名单时才直接收回。

## 1.0.1 — 2026-11-24

- 键盘焦点离开名单后收回浮出的曲面；焦点还在名单里换项时不收回。
- 开启减少动态效果时，指针滑动不再拉动曲面。移入某一项直接显示，移出名单直接收回。

## 1.0.0 — 2026-11-24

- 首次收录（按约 5.8 秒预览复刻）。名单悬停或键盘聚焦时，自绘色块贴在弯曲并拉伸的面上浮出，卡片的深浅分界一起弯。不嵌入原视频或客户作品。
