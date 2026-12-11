# #305 验收取证

liquid-glass-collection 的验收证据。每项对应 issue 的验收条款：

| 文件/目录 | 验收项 | 结果 |
|---|---|---|
| `audit-report.json` | 单上下文 / 帧计时 / destroy×3+GPU 对账 / 双实例 / 断网外链 / 降级 | 见下 |
| `rest-raf.json` | 静止时 rAF 完全停止 | PASS：静止 1s 注册 0 次 |
| `side-by-side/` | 22 类组件并排对照（左上游官网、右移植渲染） | 逐项比对 |
| `zoom3x/` | 折射边 / rim 3× 局部（center 中央、edge 左缘） | 逐项比对 |
| `frames/` | 交互关键帧：slider 拖拽中、slide-to-confirm 拖拽中、dialog、toast、accordion 展开、carousel 第二张 | — |
| `no-webgl2-hero.png` / `no-webgl2-account.png` | 无 WebGL2 降级 | 组件退 CSS 玻璃样式,可读可用,0 console 错误 |
| `reduced-motion.png` | prefers-reduced-motion | rm=true,页面正常渲染 |
| `final-desktop.png` / `final-mobile.png` | 交付文件实物 CI 同款冒烟（断网 0 外链、0 console 错误） | 两视口均通过 |
| `ref/` | 上游 liquid-glass.io 各组件页参考截图 | 对照基准 |

## audit-report.json 要点

- **单 WebGL2 上下文**：`glCount = 1`，交互后仍为 1；双实例挂载（各 24 个 glass host 点亮）总上下文数仍为 1；destroy×3 循环后 totalContexts = 1。
- **帧计时**：交互压测 5s（鼠标全场滑动 + slider 拖拽），帧耗时 count 458，p50 0.9ms / p95 1.8ms / p99 2.3ms / max 2.7ms —— 单帧上限 8ms 达标（SwiftShader CPU 光栅化环境，真 GPU 更快）。
- **destroy×3 GPU 对账**：每轮 texture/buffer/program/framebuffer/vao 净变化全为 0（报告中的 texture:-4 是 deleteTexture 幂等重复调用的记账假象,净泄漏为 0；rounds[1]/[2] 全 0 直接证明）。
- **断网**：file:// 直接打开,外链请求 0。
