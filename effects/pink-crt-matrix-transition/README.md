# DADA 熊猫家园 · 粉色点阵字形首屏场景
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：@stackedlol
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/stackedlol/status/2118198633602625690
- 素材 ID：2118198633602625690
- 版本：1.0.0

## 页面语境

DADA 熊猫家园官网首屏：圆角黑窗嵌在缓慢流动的粉紫青绿液态渐变里，窗内镂空 LED 点阵拼出 DADA 立体字沿单点透视递远，左下落版为「DADA.」、标语「突破边界 · 熊猫纪元开启」与「立即预约 / 世界观实机」双按钮，右下为「世界观 / 角色 / 情报 / 预约」弧形导航，右上为遥测与「重播 / 切词 / 窗框」控制。

## 复刻与改造说明

自包含单文件、零外链 Canvas 复刻：粉色点阵立体字按深度分级着色（近奶白 → 粉 → 远品红紫），笔画内奶白 glitch 亮块闪烁并带发丝坐标标注；1/4 降采样 bloom、逐点 RGB 色差、扫描线、胶片颗粒与低分辨率液态渐变外框；远端水平拖影与 3D 透视终端文本跑道收束灭点；支持重播、切词（DADA / PANDA / REALM）与窗框开关。

- 配置集中收口于顶部冻结 `CONFIG`（并保留 `window.DEFAULT_CONFIG` / `window.EFFECT_CONFIG` 与 `mountEffect(container, config)` 合并），所有文案、词表、色彩、点阵与 CRT 后期参数均来自配置，不把配置字段拼入 HTML（DOM 使用 createElement / textContent / createElementNS）。
- 宿主隔离：`mountEffect` 返回 `destroy() / update() / replay() / setWord() / getConfig() / getState() / getMetrics() / resetMetrics()`；同容器重复挂载先销毁旧实例并恢复原容器子节点；不修改容器 / body / html 内联样式；所有 CSS 选择器（含 `@media`）严格限定在 `.pcm-root` 内；无 document/window 级键盘、滚轮、触摸监听，`touch-action: pan-y` 不劫持纵滑。
- 多端与可访问性：1280×720 与 360/390/430 窄屏自适应无横向溢出；`prefers-reduced-motion` 双向切换（动画中切 reduce 吸附目标停帧并停 rAF）；文字对比度 ≥ 4.5:1。
- 性能：静态底图/颗粒预烘焙，逐帧零 filter/shadowBlur/逐帧分配；稳态单帧耗时 ≤ 8ms。
