# 更新记录

## 1.2.0 — 2026-12-23
- 内容替换：移除全部原帖占位文案，改为 9 张原创 DADA 角色卡（熊猫战士、竹节长棍、竹筏飞车、迷雾竹林、灵竹符文、铁甲巨猿、青岚弓手、竹影刺客、云海机关），浅纸底 + 深墨字 + 强调色标签与印章，离屏 2D 绘制后作为 WebGL 纹理。
- 配置与安全：支持 `DEFAULTS → window.EFFECT_CONFIG → opts` 浅合并、卡片/颜色/文本校验回退、文本长度截断；全部经 canvas `fillText` 或 `textContent` 输出，防止 XSS。
- 交互与边界：最近约 110ms 指针采样求速度、拖拽抓取偏移、`pointercancel`/`lostpointercapture` 清理、忽略第二指与右键；改为按旋转后四边包围盒回弹（恢复系数 0.34），不引入卡片间碰撞。
- 窄屏与动态偏好：360–430px 窄屏 2 列网格无溢出、初始不重叠、避开底部提示带；初始与运行期监听 `prefers-reduced-motion`，reduce 时关闭自动演示、弯曲归零、松手收敛但仍可拖拽。
- 弯曲对照：22×14 顶点沿速度方向平滑余弦拱起 + 透视放大，着色器内 5 采样方向拖影近似运动模糊；对照原片核对静止/慢甩/快甩/回弹节奏。
- 挂载契约：实现 `window.mountEffect(elOrSelector, opts) -> { destroy(), update(nextConfig), getConfig(), getState() }`，支持独立 `#vfc-standalone` 自动挂载、同容器重复挂载替换、多容器隔离、destroy 彻底清理 rAF/ResizeObserver/matchMedia/指针/resize 监听与 WebGL 资源；无 WebGL 时 Canvas2D 交互降级。

## 1.1.1 — 2026-11-29
- 补上自录复刻页 `preview.webm`（1280×720，vp9，25fps，122 帧，实测 4.88 秒）。从满幅画面开始，末尾仍在动。目录 `duration_s` 按这段时长四舍五入为 5。效果代码未改。

## 1.1.0 — 2026-11-10
- 按公开视频补上可甩动的 WebGL 卡片：速度越快，沿甩出方向拱起越明显。
- 原帖没有源码和许可证，这一版是独立实现。

## 1.0.0 — 2026-11-02
- 只做库存登记，当时没有复刻。
