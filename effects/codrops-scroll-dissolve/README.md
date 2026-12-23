# 滚动转场 / 11 种分区边缘变化
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：@codrops
- 分类：网页实验
- 状态：ai_recreated
- 原文：https://x.com/codrops/status/2116144602465931717
- 素材 ID：2116144602465931717
- 版本：1.2.0

## 复刻说明

单文件、自包含的 DADA 游戏世界观章节溶解转场演示。顶部 `01`–`11` 编号按钮对应 Codrops SeamTransitions 的 11 种边缘处理：墨染、碎瓦剥落、织物散边、字中画、等高线、大理石纹、雾霭、金缮裂纹、根系、沉积层和木屑卷。选择样式后向下滚动，sticky 的首屏会按滚动进度揭开写有 `PANDA CHRONICLE` 世界观的下一章节；滚动驱动，不是自动播放。桌面、窄屏与手机横屏均可使用，窄屏下编号条可横向滑动。

页面顶部有 `GAMEWEB-CONTRACT` 契约注释，默认文案为 DADA / 熊猫 / 游戏世界观章节（`name: 'DADA'`、`nextTitle: 'PANDA<br>CHRONICLE'` 等），也可在加载前设置 `window.EFFECT_CONFIG` 覆盖标题、章节文案、配色、projects、variations 与滚动提示。

嵌入宿主页面时调用 `window.mountEffect(container, config)`，返回 `{ destroy(), update(nextConfig), replay() }`：所有 DOM 都创建在传入的 `container` 内（内部为 `.story` + sticky `.effect-stage` 结构），同一页面可挂载多个实例互不干扰；`destroy()` 会取消 rAF、移除滚动/尺寸/`prefers-reduced-motion` 监听、断开 ResizeObserver 并移除本实例 DOM；`update()` 合并配置并重建编号按钮；`replay()` 回到 01 变体与初始说明并重绘（独立模式滚回 story 起点，不劫持宿主滚动）。舞台高度由容器实测高度变量 `--stage-height` 驱动（独立打开时按视口高度），不写死 100vh，也不向 `body`/`documentElement` 写全局样式。

实现使用 Canvas 与原生滚动，不引用任何外部资源（无 CDN / 字体 / 图片请求）。原先 `type` 变体中的逐帧 `ctx.filter` 已改为离屏画布一次性预着色，渲染循环内不设置滤镜或 blur。系统开启「减少动态效果」时，揭示在滚动中点切换为静态完成态。11 种边缘纹理由程序绘制，是自包含重绘，不载入 Codrops 源码或图像资产。

`snapshot.webp` 为 1280×720 下滚动到约 35%（墨染边缘转场进行中）的页面截图，不含浏览器 UI。
