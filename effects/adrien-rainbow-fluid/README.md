# 彩虹边缘流体跟随鼠标
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：GSAP / Okey Studio (@greensock / @StudioOkey)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/greensock/status/2126671392661717144
- 素材 ID：2126671392661717144
- 版本：1.0.0

## 复刻说明

自包含单文件，零外链、零依赖。基于原生 WebGL fragment shader 实现多点轨迹 metaball 液态场、缎面褶皱法线高光与薄膜干涉彩虹色散边缘（暖金琥珀 / 青蓝 / 紫粉）；WebGL 不可用时自动降级为 Canvas 2D，保证不黑屏。

默认文案已去品牌并替换为 `DADA` / `*REALM*`、`DADA STUDIO · GAMEWEB`、`EST. MMXXVI / PLAYFIRST`、`▪ DADA Realm`、`Powered by the Dada Engine`，无第三方个人品牌残留。

## 嵌入契约

- 通过 `window.EFFECT_CONFIG` 或 `window.mountEffect(container, config)` 配置：
  - `titleLines` / `eyebrow` / `subtitle`
  - `bgColor` / `textColor` / `blobCoreColor`
  - `blobRadius`（24–220）、`chromaticStrength`（0–2）、`hueShift`（-360–360）
  - `viscosity`（0.02–0.6）、`idleMotion`（0–2）、`flowSpeed`（0–3）
- `window.mountEffect(container, config)` 返回 `{ destroy(), update(nextConfig), getConfig() }`；单独打开 HTML 时自动挂载到 `.effect-stage`。
- `.effect-stage` 使用 `touch-action: pan-y`，不锁移动端页面纵向滚动，不劫持滚轮。
- `prefers-reduced-motion: reduce` 呈现静止构图且无 rAF 循环，支持运行期偏好变化切换。
- `document.hidden` 与离屏（`IntersectionObserver`）时暂停 rAF 循环。
