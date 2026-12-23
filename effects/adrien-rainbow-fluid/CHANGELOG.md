# 更新记录

## 1.0.0 — 2026-12-21
- 首次迁入 `effects/adrien-rainbow-fluid/`（以 gameweb 42 发布版为起点，对照原片 `preview.mp4`、`poster0.jpg`、`img1.jpg`–`img3.jpg`）。
- 视觉调优：薄膜干涉彩虹边缘收敛为暖金琥珀 / 柔粉紫 / 青蓝紧贴轮廓；增强深色墨核内部缎面褶皱反光与湿润高光；中性灰径向柔光底色加颗粒防色带；增加快速拖尾卷曲与边缘提前剔除优化。
- 契约完善：`window.EFFECT_CONFIG` 增补 `hueShift` 与 `flowSpeed` 并加入数值边界钳制；新增 `window.mountEffect(container, config)` 返回 `{ destroy(), update(nextConfig), getConfig() }`，彻底清理 rAF、`ResizeObserver`、`IntersectionObserver`、事件监听与 WebGL 资源；独立打开 HTML 自动挂载。
- 交互与可用性：`.effect-stage` 改为 `touch-action: pan-y` 避免锁死移动端纵滚；补齐 `prefers-reduced-motion` 运行期切换、`document.hidden` / 离屏停帧、360–430px 移动端防重叠排版。
- 审查返工：WebGL shader 编译/链接失败与 `webglcontextlost` 时释放 GL 资源并重建全新 canvas 降级 Canvas 2D；同一容器重复挂载自动销毁旧实例；`mountEffect` 合并 `window.EFFECT_CONFIG` 且 `null`/`undefined` 回退默认值；README 嵌入样式作用域说明。
- 复审返工：挂载时始终更换全新 canvas 再初始化 WebGL，既有 `.effect-stage`+canvas 重挂载/重复挂载不再永久降级 2D；减弱动态静态像素对比改用截图比对。
- 二审修复：WebGL 主路径 metaball 坐标改为与 shader 一致的 y 向下物理像素（修正指针跟随 Y 轴上下镜像），并补充 WebGL/Canvas2D 双向跟随质心断言。
- 关联 #327。
