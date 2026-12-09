# 浅色灯珠进度条

- 作者：@kaolti（Zsolt Kacso）
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/kaolti/status/2119597119925313929
- 素材 ID：2119597119925313929
- 版本：1.1.0

## 复刻说明

自包含单文件、0 外链的 Canvas 复刻。原帖只有一句「Light progress bar.」，没有代码、演示链接或许可证；站点记录没有 `license` 字段，`code_links` 为空。这里不声称已获许可。页面不嵌入原视频、海报或任何原图，灯珠、舱体、数字全部当场用 Canvas 画出。

1.1.0 起按原帖逐帧分析重做（对照 8 秒 720×540 预览、240 帧全覆盖逐帧测量，含 3× 局部放大与双层前缘逐帧追踪）：

- **蜂窝错排微 LED 矩阵**：5 排、错排、直径约 3.6px、节距 7px，全条约 500 颗；上 2 排冷白淡紫、下 3 排暖琥珀双色温；单颗带径向微渐变。
- **随填充延伸的深红基座**与底部贯穿细轨线；未点亮槽近纯黑，只剩一排极暗刻度细线。
- **顶部通长高光带**：红色斜纹 + 两条玻璃反光，跨过中央数字缺口连续延伸；其 reveal 前缘 = 完全点亮位置，比灯珠最外缘滞后约 30px（与渐隐带宽一致）。缺口裁剪只作用于灯珠矩阵和基座。
- **平直顶边 + 两端斜切金属端帽**的舱体外形，克制的紫红 bloom（半径约 40px，两端淡出）。
- **中央固定数字缺口**：灯珠与基座分左右两段，左段先填满、右段从面板右缘重新起涨；内凹深色面板（上紫红渐变到深黑，两侧红色侵入）；数字为 Canvas 描边路径自绘的宽体几何科技风字形（0/8 方圆角矩形环、% 两个方圆角圈+斜杠），三层描边叠出霓虹辉光，不加载任何字体文件。
- **填充前缘约 30px 单调渐暗**（调光渐变，不是硬切，也没有独立的领头高亮灯珠）。
- **拖拽跟随交互**：鼠标/触屏 pointer 在灯带上按下拖动，填充边缘以约 2 帧延迟的指数缓动追踪目标，快扫约 0.3 秒冲过、回落自然减速、无过冲；数字始终跟随实际填充值。键盘方向键步进一格、Home/End 到两端（role=slider + aria-valuenow，可聚焦）。
- `window.EFFECT_CONFIG` / `mountEffect(container, config)` 可配：value、autoPlay（默认关）、autoPlaySeconds、ledRows、ledPitchX、ledDiameter、coolColor、warmColor、baseColor、glowColor、glowRadius、falloff、labelText、interactive、ariaLabel。
- `mountEffect` 返回 `{ destroy(), update(nextConfig) }`；destroy 取消 rAF、解绑全部监听（AbortController）、断开 ResizeObserver/IntersectionObserver、移除自建 DOM，同页多实例互不干扰。
- 系统开启减少动态效果时数值瞬移到目标、不自动播放；不监听 wheel、不劫持滚动，根节点 `touch-action: pan-y`。
- 性能：灯带静态纹理（舱体/刻度/高光带/灯珠矩阵/光晕）全部预烘焙进离屏画布，逐帧只做 clip + drawImage 切片与数字描边；无循环内 `ctx.filter`/`shadowBlur`。实测 `update()` 连续重绘平均约 0.1ms/帧。

与原帖仍有的差异（如实记录）：蜂窝每颗灯珠的透镜分面肌理在 720px 宽度下只能近似；端帽金属拉丝质感简化为渐变+高光切线；原帖录制中的鼠标指针不属于组件、未复刻。
