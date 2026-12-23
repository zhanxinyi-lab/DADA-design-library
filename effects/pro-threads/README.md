# DADA 熊猫家园 · 光丝织字（pro-threads）
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：Kubai087（上游）；DADA 语境与组件契约改造
- 分类：品牌 · 网页交互
- 状态：has_code
- 许可证：MIT（Copyright (c) 2026 Kubai087）。全文核对自上游提交 1f1e885e7b79c16914bd219e9ef790c65d47d543 的 LICENSE，并保留在 `code/index.html` 顶部注释
- 原文：https://github.com/kubai087/pro-threads
- 已核对上游：https://github.com/kubai087/pro-threads/commit/1f1e885e7b79c16914bd219e9ef790c65d47d543
- LICENSE 原文：https://github.com/kubai087/pro-threads/blob/1f1e885e7b79c16914bd219e9ef790c65d47d543/LICENSE
- 上游快照：[upstream/pro-threads](../../upstream/pro-threads/)
- 素材 ID：pro-threads
- 版本：1.1.0

## 效果与语境

用 WebGL 2 把字母织成持续流动的光丝，默认展示 DADA 熊猫主题词 `PANDA`，左上角品牌为「DADA · 熊猫家园」与「光丝织字 · 竹光成字」。字母几何、光丝着色器和九套配色色值来自上游 MIT 源码；未复制上游设置面板、导出、英雄场景和演示图，也没有使用 Mac 壁纸或 Apple 素材，与 Apple 无关。

所有可见文案、九套 DADA 配色（竹海冷蓝、熊猫石墨、篝火余烬、锦鲤彩光、紫藤幻境、深海潮汐、极光雪原、霞光玫瑰、纸灯暖白）与光丝/指针参数都收口在脚本顶部的 `CONFIG`，可通过 `window.EFFECT_CONFIG` 或 `mountEffect(el, opts)` 覆盖。

## 嵌入契约

- 入口：`window.mountEffect(el, opts)`。`el` 可为元素或选择器，非法输入抛 `TypeError`；返回 `{ destroy(), update(nextOpts), replay(), getConfig(), getMetrics(), resetMetrics() }`。同一容器重复挂载会先销毁旧实例，旧句柄再调用 `destroy()` 不影响新实例。
- 配置：默认值 ← `window.EFFECT_CONFIG` ← 挂载第二参数；`update(nextOpts)` 在当前配置上局部更新；数值越界按范围钳制，非法字符串/配色整字段回退上一份有效值；`getConfig()` 返回深拷贝。
- 字段：
  - 文案：`documentTitle`, `brand`, `panelLabel`, `kicker`, `canvasAria`, `wordLabel`, `wordAria`, `paletteLabel`, `pauseLabel`, `playLabel`, `fallbackText`。
  - 展示：`defaultWord`（只允许 `A-Z`、`0-9` 和空格，最长 10 个字符，默认 `PANDA`）、`palettes`（最多 12 项，每项 `name` ≤ 24 字符且 `colors` 为 10 个 `#rrggbb`）、`palette`（默认配色索引）。
  - 光丝/指针：`speed`, `fibrePace`, `gain`, `density`, `texture`, `rim`, `reach`, `breathe`, `swell`, `floorDim`, `floorLit`, `warm`, `sparkle`, `corner`, `arch`, `tip`, `maxDpr`, `pointerStrength`, `pointerRadius`。
- 安全：配置字符串只通过 `textContent`、表单值或 ARIA 属性写入，不使用 `innerHTML`、不拼接 HTML、不注入 CSS；配色只接受严格十六进制颜色，单词输入过滤为字母数字。
- 宿主隔离：全部 DOM、Canvas、控件、HUD 与 scoped `<style>` 都创建在传入容器内；CSS 选择器逐条限定在 `.pt-root` 作用域内；不查询或改动宿主 `#app`，不覆盖 `body` / `html` 样式，挂载时暂存容器原有子节点并在 `destroy()` 原样恢复；不注册 `document` 级监听，不劫持宿主 `Space` / `Enter` / 滚轮 / 纵向触摸滚动。
- 独立演示页：仅当页面存在专属标记 `<div data-pt-standalone></div>` 且 `body` 除该标记与 `script` 外没有其它元素时自动挂载，根节点 `position: fixed; inset: 0` 铺满视口。
- 清理：`destroy()` 幂等，取消 rAF、断开 ResizeObserver、移除全部 window / Canvas / 控件 / matchMedia 监听、删除 WebGL buffer / texture / program / shader 并通过 `WEBGL_lose_context` 释放上下文、移除实例 DOM、恢复容器原有内容。
- 指针与触摸：使用 Pointer Events 读取画布本地坐标（左上原点、Y 向下，与着色器 `vUv` 同向），鼠标移动、按下和触摸轻触都会在落点周围点亮并加暖光丝；Canvas 与根节点 `touch-action: pan-y`，纵向滚动交还宿主；着色器另有 WebGL 上下文丢失后重建资源的处理。
- 减少动态：初始与运行期响应 `prefers-reduced-motion: reduce`；开启时停止 rAF 循环并保持静态帧，切换回 `no-preference` 恢复循环并重绘，尺寸变化、改词、换配色和指针交互在静态模式下仍会立即重绘。
- 降级：WebGL 2 不可用或初始化失败时显示可配置的 `fallbackText`，无控制台报错、无外链请求。

## 验证记录

- 静态检查：`node scripts/check-effects.mjs .` 通过；版本 `1.0.1 → 1.1.0`。
- 断网 Playwright 冒烟：1280×720、360×640、390×844、430×932 均零报错、零站外请求、画面非纯色；窄屏无横向溢出、控件不重叠不裁切。
- 对照基线：与改造前 `code/index.html` 同阶段 1280×720 截图及 3× 局部放大对比，光丝细纹、辉光层次与流动节奏保持一致，默认词与界面语境替换为 DADA 熊猫主题。
- 指针坐标：鼠标与触摸分别实测左上/右下落点，`getMetrics().pointer` 与期望比例一致，亮度变化严格落在落点象限，无 Y 轴镜像。
- 宿主与安全：非法容器抛 `TypeError`，重复挂载只留一个根节点且旧上下文已释放，`destroy()` 恢复原有子节点；配置注入 `img/svg/script` 仅作为文本渲染，未执行脚本；宿主键盘与滚轮事件均未被拦截。
- 性能：本地 Chromium 软渲染 1280×720 稳态每帧 JS/绘制提交耗时均值与峰值均 ≤ 8ms（实测约 0.0–0.1ms）。
- 快照：`snapshot.webp` 为当前版本 1280×720 首帧截图（默认 `PANDA`、竹海冷蓝配色）。
