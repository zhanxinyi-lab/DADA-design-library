# 更新记录

## 1.1.0 — 2026-12-23

- DADA 文案与视觉改造：清除全部唱片店/音乐专辑文案与品牌残留，默认 6 张卡改为熊猫战士、竹节长棍、竹筏飞车、迷雾竹林、灵竹符文、铁甲巨猿，顶部小标改为「DADA · 目录随指针让位」，目录 `aria-label` 改为「DADA 游戏素材目录」。
- 参数化配置：支持 `window.EFFECT_CONFIG` 与 `mountEffect(el, opts)`，优先级 DEFAULTS → `window.EFFECT_CONFIG` → `opts`；支持 `eyebrow` / `ariaLabel` / `items`，非法或不完整 `items` 回退默认 6 项，所有文案通过 DOM API / `textContent` 写入。
- 新增 `window.mountEffect(elOrSelector, opts)` 契约：返回 `{ destroy(), update(nextConfig) }`，支持 HTMLElement 与选择器，找不到容器抛 `TypeError`；重复挂载同一容器先销毁旧实例，容器实例互相隔离，`destroy()` 幂等清理监听、DOM、容器标记与 window 引用。
- 容器隔离与样式作用域化：删除 `html, body` 全局 reset 与无作用域 `*` 重置，全部 CSS 收进 `.csm-root`，独立预览根节点以 `100svh` 铺底。
- 触摸与键盘交互加固：触摸点按切换/点外收起且不劫持纵向滚动，混合设备无 pointerenter + click 双触发；左右方向键循环移动并同步 `aria-selected` / `aria-activedescendant`，Escape 收起；`prefers-reduced-motion` 含运行期变化监听。
- 360–430px 窄屏响应式适配：高度、间距、字号改用 `clamp()` 与媒体查询，无横向溢出与文字裁切。
- 重新生成 1280×720 `snapshot.webp`（DADA 新版页面，含一张卡抽出放大）。
- 完成 240 帧原视频逐帧对照、局部放大对比与 Playwright 交互/契约自动化验证。

## 1.0.0 — 2026-11-28

- 首次收录。一排目录卡随悬停横向让位，指针下的卡被抽出并放大。
- 移动端点按等效；左右方向键在卡间移动并给出同样的高亮。减少动态时直接到位。
