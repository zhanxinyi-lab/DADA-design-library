# Liquid Glass 玻璃组件合集
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：@bilalgursen（Bilal Abdullah Gürşen）
- 分类：组件 · 网页交互
- 状态：has_code
- 原文：https://github.com/bilalgursen/liquid-glass
- 素材 ID：liquid-glass-collection
- 版本：1.0.0

## 许可

上游仓库 `bilalgursen/liquid-glass` 以 MIT License 发布，版权 (c) 2026 Bilal Abdullah Gürşen。
本目录按 #305 要求照源码移植（React + WebGL2 → 无构建 vanilla JS 单文件），保留许可证全文与署名；
移植基准 commit：`b46fc979769eee55bac92deb2c3c738d40aa14c9`。
controls 渲染器中 wave 部分的噪声场来自 Distortion Waves 0.1.0（MIT）by Jakub Antalik。
页面页脚与 `code/index.html` 顶部注释均保留上游署名与 commit。

MIT License 全文：

```
MIT License

Copyright (c) 2026 Bilal Abdullah Gürşen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 移植说明

单个 `code/index.html`（无构建、无外链）收录上游组件库全部 22 个组件，以 DADA 游戏官网语境
（虚构游戏「星轨纪元」）一页展示，全部可交互：

- 表单类：Button / Action Button / Button Group / Switch / Checkbox / Range Slider / Input / Search / Select / Dropdown Menu / Menu / Slide to Confirm / Date Reel（年月日滚轮，zh-CN）
- 展示类：Tabs / Badge / Card / Accordion / Dialog / Toast / Popover / Carousel
- 引擎演示：页面导航区常驻 sweep（扫光）与 gather（收拢）两个引擎级演示，与所有组件共用同一 WebGL2 上下文

引擎按上游架构移植：一个隐藏共享 WebGL2 上下文 + DOM 快照采样，组件 lens 由各组件自己的
2D canvas 以 drawImage 拷贝主上下文帧合成。controls 小渲染器（switch/checkbox/slider/tabs 等）
与 sweep/gather 全部合并进同一个上下文（独立 VAO/UBO，绘制前后保存恢复 CURRENT_PROGRAM），
因此**整页 getContext('webgl2') 创建次数恒为 1**——mount/destroy 循环也只复用这一份上下文，
GPU 对象（texture/buffer/program/framebuffer/vao）随 destroy 全量对账释放。

验收口径（取证在 PR 的 `_audit-305/`）：

- 交互压测 5s（鼠标滑动 + slider 拖拽）帧耗时 p95 1.8ms / p99 2.3ms（单帧上限 8ms；SwiftShader CPU 光栅化环境，真 GPU 更快）
- destroy×3：每轮 texture/buffer/program/framebuffer/vao 净变化全为 0，DOM 无残留
- 双实例：两个 mountEffect 实例各自点亮 24 个组件互不干扰，共享上下文总数仍为 1
- 静止 1s 内 rAF 注册次数 = 0（完全停帧）
- 断网（file:// 直接打开）外链请求 0
- 无 WebGL2 时所有组件退为 CSS 玻璃样式（backdrop-filter 磨砂 + 边框），可读可用；
  `prefers-reduced-motion` 时动画与指针灯效直接到位
- 鼠标 / 触屏 / 键盘（Tab 聚焦 + 方向键 + Space/Enter + ESC）等价操作；不劫持 wheel/touchmove

页面对外暴露 `window.mountEffect(container, config) -> { destroy, update }`；
`window.EFFECT_CONFIG` 可在加载前声明。配置项：`theme: 'dark'`（默认）/ `'light'`，
`update({theme})` 实时切换整页明暗。
