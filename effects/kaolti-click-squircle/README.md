# 拟物发光点阵开关

- 作者：@kaolti（Zsolt Kacso）
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/kaolti/status/2119151022014894260
- 素材 ID：2119151022014894260
- 版本：2.0.0

## 许可

原帖只有一段约 14.4 秒的视频，正文是 “Clicking this is almost more fun than building it.” 没有代码、素材包，也没有开源许可。站点目录里的 `code_links` / `code_snippets` 为空。本目录不收录原视频、海报或截图，页面是按公开预览里能看到的反馈自行编写的。

## 复刻说明

对照站点已发布预览 `assets/2119151022014894260/preview.mp4`（与原帖同一条 720×540、30fps、240 帧视频）逐帧拆解后重做。原作是一枚拟物化的亮/暗双态开关，不是 1.x 版理解的按压玩具：

- 滑轨 314×148px 胶囊凹槽；旋钮 137×140px 超椭圆（pow4 squircle），静止中心 x288（暗）/ x434（亮），净行程约 146px。
- 旋钮外 3-5px 缝隙处悬浮一条约 180° 发光弧：暗态在 6 点钟方向（核心 #ebffff、主色 #8a8efe 蓝紫），亮态在 12 点钟方向（核心 #fff886、主色 #e0b754 暖金）。弧随滑块行程沿圆周连续旋转，暗→亮顺时针经过 3 点钟，亮→暗逆时针经过 10 点半。
- 旋钮上是像素点阵图标：暗态月亮（12×12 圆盘被咬掉一块 + 棋盘抖动的暗格，右上一枚十字星、两枚单星），亮态太阳（7×7 去四角 45 格，正交光芒 3 格、对角 2 格）。飞行途中粒子炸开又按目标形状重组，散射强度跟随行程中点。
- 交互三种：点击旋钮或轨道任意位置直接切换并过冲 8-12px；按住拖拽是无级 scrubbing，松手过半程 commit、未过半回弹；全程背景明暗、弧角度与色相、沁光、粒子散射都连续跟随同一个行程参数 t。
- 按下有果冻挤压（压扁→回弹），亮态背景 #d8d8d8 中心暖灰、暗态 #141414 四角微亮。

渲染分两层：WebGL 片元着色器用 SDF 画背景渐晕、凹槽内外阴影、旋钮投影、弧泛光、磨砂玻璃体、1px 玻璃高光细边和弧核心亮线（第 0-6 层）；Canvas 2D 逐像素画点阵图标和粒子（第 7 层）。软渲染环境（SwiftShader/llvmpipe）自动整条退到 Canvas 2D 近似绘制。

`prefers-reduced-motion` 时点击/键盘瞬时切换、无弹簧无飞行。`role="switch"` + `aria-checked`，Tab 聚焦后 Enter/空格切换。竖向页面滚动不被拦（touch-action: pan-y）。无外链，DPR 上限 2。

「立即预约」类文案默认不显示；配置 `label` 后显示在滑轨外下方、不挡命中，颜色跟随明暗态。

自包含单个 `code/index.html`：挂载 `.effect-stage` 或调 `window.mountEffect(el, opts)`，`opts` 含 initialLight / label / ariaLabel / 颜色与弹簧参数 / onChange(isLight) / onPress / onRelease；返回 `{ destroy, update }`。
