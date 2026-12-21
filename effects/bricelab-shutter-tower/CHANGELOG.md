# 更新记录

## 1.1.0 — 2026-12-21

- 同步 gameweb 标准契约：顶部 `GAMEWEB-CONTRACT` 注释、`window.EFFECT_CONFIG` 集中配置、`window.mountEffect(container, config)` 返回 `{ destroy(), update(nextConfig), getConfig() }`，支持独立打开自动挂载 `.effect-stage` 与路由切换彻底释放资源。
- 去除仓库源码残留的 `bricelab.dev` / `hello@bricelab.dev`，默认替换为 `DADA REALM` / `世界观 · 塔楼档案 ↗`。
- 修复嵌入容器场景：`header` 改为 `position: absolute`；画布尺寸与指针坐标改为基于容器 `getBoundingClientRect()`；补全 `prefers-reduced-motion` 从开启切回关闭时的恢复重绘与监听器销毁；移除 `touch-action: none` 改为 `pan-y`。
- 视觉对照原作收敛：优化仰角机位使塔楼底部延伸出画框不再悬空；加强转角与外缘立柱轮廓；离屏预烘焙黄昏天空与左下粉紫薄云层；强化暖橙钢制百叶与冷蓝反光玻璃的冷暖对比；将 `tower` 与 `palette` 抽成可配置项。
- 关联 #318。

## 1.0.1 — 2026-11-24

- 手指抬起、手势被取消或窗口失焦后，百叶跟鼠标离开一样合上。拖动过程仍跟手指。
- 窗口尺寸没变就不重画；连续改尺寸合并成一帧。窗户绘制顺序只在初始化时排一次。
- 玻璃颜色始终是有限数，避免冒烟时把 NaN 写进渐变。

## 1.0.0 — 2026-11-24

- 首次收录。按预览里的黄昏转角塔楼，用自绘窗格做钢制百叶：成片、按指针距离先后翻开，露出暖黄灯光。
- 关联 automation-dashboard#278。
