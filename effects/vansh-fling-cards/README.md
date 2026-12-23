# 甩动卡片
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：Vansh (@vansh1029)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/vansh1029/status/2116523080931475887
- 素材 ID：2116523080931475887
- 版本：1.2.0

按住浅色圆角角色卡再甩出去。甩得越快，卡片沿甩出的方向拱得越厉害；慢下来以后恢复平直。页面是单文件 WebGL，不引用外网，无 WebGL 时退回 Canvas2D 交互降级。

## 内容与配置

默认 9 张原创 DADA 角色卡（熊猫战士、竹节长棍、竹筏飞车、迷雾竹林、灵竹符文、铁甲巨猿、青岚弓手、竹影刺客、云海机关）：浅纸底、深墨字、强调色标签与单字印章，全部在离屏 2D canvas 上用 `fillText` 绘制后作为 WebGL 纹理，不使用任何原帖占位文案或原片素材。

配置优先级：`DEFAULTS` → `window.EFFECT_CONFIG` → `mountEffect(el, opts)`，全部浅合并：

| 字段 | 默认值 | 说明 |
|---|---|---|
| `cards` | 9 张默认角色卡 | 每项 `{ name, role, tag, accent?, mark? }`；非数组、空数组或单张缺 `name`/`role`/`tag` 时安全回退默认卡 |
| `background` | `#161616` | 仅接受合法 hex / rgb(a) 颜色，否则回退 |
| `hint` | 底部操作提示 | 传空字符串 `""` 隐藏；底部提示带从卡片活动区域中让出，不遮挡卡片 |
| `ariaLabel` | 舞台无障碍说明 | 写入 canvas 的 `aria-label` |
| `autoDemo` | `true` | 首次自动演示；`prefers-reduced-motion: reduce` 时不生效 |

所有文本字段做类型检查与长度截断（角色字段上限 24 字符，提示 96、无障碍文案 140），只经 canvas `fillText` 或 DOM `textContent` 输出，不拼接 HTML/CSS 字符串；非法颜色回退默认值。

## 挂载契约

```js
const fx = window.mountEffect(elOrSelector, opts); // HTMLElement 或选择器；找不到容器抛 TypeError
fx.update({ background: '#101010' });                // 浅合并并重建卡片/文案
fx.getConfig();                                      // 返回配置副本
fx.getState();                                       // 只读运行状态（模式、布局、卡片位置/速度/弯曲量）
fx.destroy();                                        // 幂等：取消 rAF、断开 ResizeObserver/matchMedia、移除指针/resize 监听、释放 WebGL 资源与 loseContext、移除本实例 DOM
```

- 同一容器重复挂载会先销毁旧实例；同页多容器实例互不影响。
- 独立打开 `code/index.html` 时自动挂载到 `#vfc-standalone`（`.vfc-root.vfc-standalone` 铺满视口），并读取 `window.EFFECT_CONFIG`；仍可外部再次调用 `mountEffect` 到任意宿主容器。
- 嵌入时所有样式写在实例自己的 root/canvas/hint 上，不改写 `html`/`body`/`head`，不污染宿主已有子节点，`destroy()` 后容器恢复原样；只保留 `window.mountEffect` 一个全局入口。

## 交互、弯曲与适配

- 指针统一由 `pointerdown/move/up/cancel` 与 `lostpointercapture` 处理，只跟踪主指针，忽略第二指与右键；`setPointerCapture` 并在结束/取消时释放。
- 松手速度取最近约 110ms 窗口的指针采样（`dt` 下限 0.008s，速度钳制 2400px/s），拖拽时含抓取偏移；松手后指数阻尼滑行，低于阈值停止。
- 边界按卡片旋转后的四边包围盒（含圆角/旋转外扩）钳制，法向速度反向并乘 0.34 恢复系数；不引入卡片间碰撞，窗口缩放后把卡片收回活动区域。
- 顶点网格 22×14：沿速度方向平滑余弦拱起（静止为 0，速度越快单调变大），带透视放大；着色器内 5 采样方向拖影近似运动模糊，静止时退回单采样；不使用 Canvas2D 循环内模糊滤镜。速度降低时拱起指数回落至平直。
- 360×640、375×667、390×844、430×932 窄屏采用 2 列网格（≥520px 宽用 3 列），初始 9 张卡不重叠、不溢出且避开底部提示带；1280×800 桌面为 3 排错落布局；`touch-action: none` 只作用于效果自身 root/canvas。
- 初始与运行期均监听 `prefers-reduced-motion`：reduce 时关闭自动演示、弯曲归零、松手直接收敛，但拖拽仍可操作。

## 性能与降级

- 主路径 WebGL；无 WebGL 或着色器失败时自动换用 Canvas2D 降级（同样支持配置、拖拽、边界回弹与 destroy，无阴影模糊滤镜）。
- DPR 上限 2；1280×800、DPR 2 下实测 rAF 回调内 JS 平均与 p95 均低于 8ms。

## 对照了什么

原帖只有一段公开视频与 “fling it. the cards bend based on how fast you throw them.” 文案，没有源码和许可证。核对到的原片（`preview.mp4`，720×406，30fps，8.0s）为：近黑底带细点阵、多张插画纸卡环形散布、被甩动时沿运动方向明显拱起并带运动模糊、停下恢复平直；卡片互不相撞，飞出时只从边缘挡回，不弹回原位。本实现按公开视频核对到的弯曲方向、幅度与边缘回弹节奏做了独立实现，没有复制原片插画或作者页面/着色器；角色卡内容为原创 DADA 游戏官网虚构角色。

## 许可

原帖、作者介绍和已发布条目都没有许可证。这里没有复制作者的页面或着色器，只按公开视频里能核对到的抛掷和弯曲做了独立实现。

## 用在哪些项目

| 项目 | 用的版本 | 什么时候 | 负责人 | 备注 |
|---|---|---|---|---|
| — | — | — | — | 还没有项目用过 |
