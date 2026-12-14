# #305 验收取证（修订版）

liquid-glass-collection 的验收证据。每项对应 issue 的验收条款。

## 关键结论（audit-report.json，最终一次运行）

- **单 WebGL2 上下文**：`glCount = 1`，交互后仍为 1；双实例（各 24 个 glass host 点亮）总数仍为 1；destroy×3 循环后 totalContexts = 1。
- **帧计时**：交互压测 5s（鼠标全场滑动 + slider 拖拽）475 帧，p50 1.2ms / **p95 2.4ms** / p99 3.3ms / max 5.9ms —— 单帧上限 8ms 达标（SwiftShader CPU 光栅化环境，真 GPU 更快）。
- **destroy×3 GPU 对账**：测前做一轮不计入的预热挂载/销毁（引擎级共享资源——frost 管线、混合器、图层池——首次使用时分配并随存活实例保留，属一次性初始化而非泄漏）。三轮计量每轮 texture/buffer/program/framebuffer/vao 净变化**严格全 0**。计数器已修正：null 句柄的幂等删除不再计为负（原报告中 -2/-4/-4 是纯计数假象，对象级身份对账 probe-texid 证实真实泄漏为 0）。
- **断网**：file:// 直接打开，外链请求 0，console 错误 0（desktop + mobile）。
- **静止停帧**：rest-raf.json —— 静止 1s rAF 注册次数 0。

## 目录说明

| 目录/文件 | 内容 |
|---|---|
| `ref-tight/` | 上游官网各组件**紧致裁剪**（同 DPR=1，28px padding），对照基准 |
| `ours-tight/` | 移植渲染同口径紧致裁剪（深底 DADA 语境） |
| `ours-light/` | button/slider/switch/tabs/slide-to-confirm 五组件放在与官网同色浅底（#f5f5f4）的对照版 |
| `side-by-side/` | 22 类组件并排对照：左上游、右移植，1:1 像素不重采样；5 个组件用浅底版，其余深底并注明 |
| `zoom3x/` | 折射边/rim/中央 3× 局部，**左右成对**（上游 vs 移植同部位），NEAREST 放大 |
| `video-frames/` | 原帖视频（twitter mp4，45.4s）slide-to-confirm 段落 0.5–7.5s 抽帧：透镜游走、色散 rim、弹簧回弹、确认态 |
| `ours-frames/` | 我们侧同交互关键帧（拖拽 start/mid/far、弹簧 2 帧、thumb 透镜 4× 局部） |
| `video-compare/` | 视频帧 vs 我们帧并排 3 组：拖拽中段、远段、松手弹簧 |
| `no-webgl2-*.jpg` / `reduced-motion.jpg` | 降级证据：无 WebGL2 全组件退 CSS 玻璃样式可读可用 |
| `final-desktop.jpg` / `final-mobile.jpg` | 交付文件实物冒烟截图（断网 0 外链 0 报错） |

## 移植修正记录（验收中发现并修复）

1. **slide-to-confirm thumb 透镜**（本轮修复）：上游用 Tailwind 任意变体 `[[data-glass-moving]_&]:opacity-0` 在透镜激活后隐藏白色垫底 disc；vanilla 移植漏掉这条规则，导致透镜被实心白盘盖住（无折射无色散）。已补为一次性注入的等价 CSS（`[data-glass-moving] [data-glass-slide=disc]{opacity:0}`），修复后 thumb 折射轨道文字、rim 色散与上游一致（见 video-compare 与 zoom3x/slide-to-confirm-*）。

## 已知差异（有意为之）

- 上游 carousel 文档页当前 404，carousel 无上游静态对照，用视频/组件行为验证。
- 我们 demo 的 slide-to-confirm 尺寸小于上游 xl 演示（md 规格），色散带宽等比缩小，比率一致。
- 文案/语境为 DADA 游戏官网（虚构「星轨纪元」），组件底色为深底（设计语境），5 个组件另附浅底对照组。
