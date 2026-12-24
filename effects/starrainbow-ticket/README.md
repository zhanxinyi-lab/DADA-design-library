# 全息彩虹票券 / DADA 游戏嘉年华门票
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：Acream (@acream_1)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 版本：1.2.0
- 原文：https://x.com/acream_1/status/2118353894506180923
- 素材 ID：2118353894506180923

目录名是效果名，素材 ID 写在 README。

## 复刻说明

自包含单文件，无外链，也不嵌入原片。以原帖 1280×720、2.9 秒循环、30fps 的成片为基准逐帧对照。

版式：

- 页面是浅紫白渐变底，带大面积柔和淡紫、淡蓝光晕，不再铺整块横向色面。
- 左栏约 x=13%~35%：顶部黑色圆标（内含白色花瓣星形）与品牌字；中部活动名、时间行、地点行；底部竖条条形码与票号小字。左栏文字在卡片旋转时保持静止可读。
- 约 x=37% 处一条竖向浅色虚线撕口。
- 右侧约 x=46%~78%、垂直居中一块竖向 4:5 圆角全息卡：约 1.3px 柔和白边（半透明白边 + 内侧轻高光 + 外侧柔和白光晕），不改圆角几何与卡片位置尺寸；卡面为柔焦奶感分区混色：左侧钴蓝楔形、右上半透明水青团块、中下粉紫/洋红主体与乳白/淡紫柔化过渡；液体大理石由模块级一次预计算的三张 300×375 域扭曲脊状 FBM 遮罩（柔和深玫红暗脉 rgb(170,68,162) / 偏粉半透明亮脊 rgb(255,216,232) / 虹彩）组成，融合低频涡旋扭曲与多频段脊线细丝、以 smooth(0.36,0.90) 宽过渡保持柔焦，以约 1.05~1.07 倍近 1:1 尺度按循环相位缓慢旋转/缩放/位移，并用 multiply 0.55 / screen 0.55 叠加，在 3× 局部可辨识弯曲暗脉与粉白亮脊且无硬边、无 S<15 大块纯白（实测白块 <1%）；蓝楔、青团、顶雾与右侧奶雾随循环相位缓慢呼吸；高光为极宽、完全羽化、峰值 alpha ≤0.22 的漫反射光斑/宽光带，随倾斜与指针扫过卡面，并沿亮脊叠加微弱虹彩提亮；静态细白线框（两个小框、连线与圆点节点）、少量白色星点、两个小标签坐标与契约不变，表层为低对比 2~3px 软斑驳 + 极少量 1px 细亮屑的细腻霜面颗粒。

运动（2.9 秒循环）：

- 卡片绕 Y 轴透视旋转并带轻微 rotateZ 倾斜：0.0s 近正面，0.6~0.8s 窄到接近侧立（宽度约为正面 0.28），1.2s 回到约 0.7，1.4~1.6s 基本回正，1.6~2.4s 正面展示，2.8s 再次开始收窄。
- 3D 倾斜由卡片容器的 CSS `perspective` / `rotateY` / `rotateZ` / `scale` 施加，卡面 canvas 只负责全息色团、高光与静态线框/星点/颗粒层。

DADA 票面文案与配置：

- 页面标题：`DADA 全息门票 · 熊猫游戏嘉年华`。
- 默认值：brand=`DADA`，eventName=`熊猫游戏嘉年华`，dateTime=`2026.12.20 10:00`，venue=`主会场 · 测试资格票`，ticketNo=`No. 0001-2026-1220`，cardLabelA=`展区 A`，cardLabelB=`展区 B`。
- 配置来源与优先级：`DEFAULTS ← window.EFFECT_CONFIG（仅普通对象）← opts（仅普通对象）` 浅合并。每个字段独立校验：必须为 string，trim 后非空且不超过上限，不得含控制字符（U+0000–U+001F、U+007F）或 `<`、`>`；非法即回退该字段默认值，不影响其他字段。
- 字段上限：brand 20、eventName 32、dateTime 28、venue 28、ticketNo 32、cardLabelA 10、cardLabelB 10。
- 所有动态文本只用 `createElement` / `createTextNode` / `textContent` 写入。条形码由 ticketNo 经确定性哈希生成，同一票号图案稳定，换票号图案变化，不依赖外部库。

交互与无障碍：

- 鼠标在卡片上 pointerenter / pointermove 产生轻微倾斜与扫光跟随，pointerleave 平滑归零回到自动循环。
- 触摸在卡片上 pointerdown / pointermove 拖出扫光与轻微倾斜，pointerup / pointercancel 释放复位；卡片与根容器 `touch-action: pan-y`，不拦截纵向滚动，不调用 `preventDefault()`。
- 暂停/播放按钮为原生 button，触控尺寸不小于 44×44px，Tab 可达，Enter/Space 可切换，`:focus-visible` 有可见焦点；按钮默认“暂停”，暂停态显示“播放”，`aria-pressed` 与播放态同步，live region（`aria-live=polite`）随播放/暂停/减少动态更新。
- 卡片 canvas `aria-hidden=true`，票券容器 `aria-label` 由字段拼出，默认包含 DADA、活动名、时间、地点、票号。
- 360~430px 窄屏改为纵向堆叠（信息区 + 卡片 + 条形码），卡片区上下保留 14px/8px 垂直间距，无横向溢出、文字与卡片不重叠；页面允许纵向滚动但不劫持。
- `prefers-reduced-motion: reduce`：初始不自动播放，停在可读正面帧（t≈2.15s），按钮显示“播放”；用户可手动点按播放/暂停；运行期切到 reduce 会立即停 rAF 并停在可读帧，切回 no-preference 且非用户手动暂停时恢复自动播放。
- `document.hidden` 时暂停 rAF，可见后按播放状态恢复；resize 用 ResizeObserver 与 resize 监听并在 destroy 时移除；DPR 上限 2。

宿主契约：

- 暴露 `window.mountEffect(el, opts)`，接受 Element 或可命中选择器字符串，非法容器抛 `TypeError`；返回 `{ destroy(), update(opts), seek(seconds), pause(), play(), getConfig(), getState() }`，`destroy` 幂等。`getConfig()` 返回当前 7 字段配置（brand/eventName/dateTime/venue/ticketNo/cardLabelA/cardLabelB）的独立副本：每次调用生成新对象，外部修改返回值不污染内部配置；`update(opts)` 后返回最新配置，并与 `getState().config` 同源。
- 每次 mount 生成独立实例，全部 DOM/CSS 作用域在唯一根 `.sr-root`（带唯一 `data-sr-instance`），不写全局 html/body 选择器，不查询、不修改、不移位宿主 `#app`，保留容器内其他兄弟节点；重复 mount 同一容器先销毁旧实例，多容器互不干扰。
- 仅当页面存在专用挂载标记 `#dada-holo-ticket-standalone[data-dada-standalone]` 时自动 mount；无该标记的嵌入宿主只暴露 `window.mountEffect`，不自动挂载。独立页使用固定全屏样式，不依赖全局 body reset。
- `destroy()` 取消 rAF、移除全部 pointer/resize/matchMedia change/visibilitychange/click 监听、断开 ResizeObserver、移除创建的 DOM 与实例标记，重复调用安全。

性能与证据：

- Canvas 每帧绘制不使用 `filter` 与 `shadowBlur`，静态线框/星点/颗粒层在尺寸变化时缓存，流体色团在 300×375 缓冲绘制后放大，DPR 上限 2；大理石暗脉/亮脊/虹彩三张纹理在模块级按 300×375 直接生成并全局缓存一次，所有实例共享，每帧仅少量 drawImage 与羽化渐变。
- 本地自动化包装 rAF 回调采样单帧耗时（单帧 ≤8ms），并用统一卡区裁剪口径对照原帖拆帧 f000/f020/f030/f045/f060 记录逐帧占比、高频能量 HP 与中频结构 MID（BoxBlur r=2 − r=12）：新版本实测 t=0/0.6/1.0/1.55/2.15 蓝 9.3/15.0/14.8/8.9/5.0%、青 12.9/4.6/4.8/8.7/8.5%、洋红 30.8/31.7/31.5/41.0/48.0%、平均 S 63.4/66.9/66.7/67.3/66.9；正面 t=1.55 MID 3.07（原帖 f045 3.27，约 94%）、t=2.15 MID 3.02（原帖 f060 3.12，约 97%）；正面 HP 约 1.07（原帖 f045 约 1.21），t=0.6 含颗粒 HP 约 1.72 其中去颗粒静态层约 1.53（透视压缩所致，非颗粒）。与原帖拆帧相比，正面平均 S 仍略高于原帖 f045、t=2.15 洋红高于原帖按统一口径约 2 点；详细逐帧对照表、3× 两类局部并排图与日志保存在仓库外 QA 目录（不提交 git）。
