# 更新记录

## 1.1.0 — 2026-12-23

- 来自 #375 复查与 DADA 官网契约改造：默认词改为 `PANDA`，页面标题、品牌、kicker、控件与九套配色名称改为 DADA / 熊猫家园游戏官网语境，全部文案、配色与光丝/指针参数收口进 `CONFIG`；配置只通过 `textContent` / DOM API 写入，杜绝 `innerHTML` 与 XSS。
- 新增 `window.mountEffect(el, opts)` 组件契约，返回 `{ destroy, update, replay, getConfig, getMetrics, resetMetrics }`；支持 `window.EFFECT_CONFIG` 与挂载参数合并、逐字段校验与非法回退/钳制、深拷贝配置、同容器重复挂载自动清理旧实例。
- 宿主隔离：移除全局 `html/body` 样式覆盖，全部选择器限定在 `.pt-root` 作用域；不触碰宿主 `#app` 与 `body`/`html`；挂载暂存并恢复容器原有节点；仅独立演示页专属标记自动挂载；移除全局 Space 暂停劫持，不拦截宿主键盘/滚轮/纵向触摸滚动。
- 新增指针 / 触摸局部光丝响应：使用 Pointer Events 与画布本地左上原点坐标（与着色器同向、无 Y 轴镜像），落点周围点亮并加暖光丝；`touch-action: pan-y` 保留自然纵滚。
- 修复 `update()` 后配色下拉与渲染/配置不同步、品牌更新后控件组 `aria-label` 未同步，以及 `defaultWord` 非法时回退上一份有效值的问题。
- 完整资源清理：`destroy()` 取消 rAF、断开 ResizeObserver、移除全部监听、删除 WebGL buffer / texture / program / shader 并释放上下文；继续支持 WebGL 上下文丢失恢复与不可用降级。
- 保留 `prefers-reduced-motion` 双向切换：reduce 下停止循环并静态重绘，切回 no-preference 恢复动画；窄屏 360/390/430px 控件自适应换行无溢出。
- 同步刷新 1280×720 首帧 `snapshot.webp`、README 契约说明与 MIT 上游归属说明。

## 1.0.1 — 2026-11-29
- 补上自录复刻页 `preview.webm`（1280×720，vp9，25fps，200 帧，实测 8.00 秒）。打开页面等视口稳定后，按页面自己的动画录下冷蓝 PRO，中途换成余烬，末尾仍在变。目录 `duration_s` 记为 8。效果代码未改。

## 1.0.0 — 2026-11-12
- 首次收录。用上游 MIT 着色器和字母几何做成可预览的单文件光丝字，默认显示 PRO。不含整仓、设置面板和 Mac 壁纸素材。
- 核对 kubai087/pro-threads 提交 1f1e885e7b79c16914bd219e9ef790c65d47d543 的 LICENSE、letters.js、shader.js 和 palettes.js。WebGL 上下文丢失后在恢复时重建资源；暂停时停止 requestAnimationFrame。
