# 更新记录

## 1.1.0 — 2026-12-23

- 对照原帖 `preview.mp4` 逐帧核对并修正视觉：燃烧改为线性推进，保留焦痕/白热边/碳化烧穿节奏；火焰改为径向渐变花瓣状软火并在粒子层绘制、卡片从底边被吃掉并上托；碎块改为约 36–40px 主块加 18/9px 碎块、翻滚落地只弹一次；撕贴纸改为从一角带斜度的参差边撕走并翻卷。
- 旁卡热浪移除 SVG displacement filter，改为轻量 CSS transform / box-shadow；移除渲染循环中的 `shadowBlur`，渲染循环不使用 Canvas filter / shadowBlur / SVG filter。
- 文案改为 DADA · 熊猫家园抽卡 / 销毁反馈语境，同步页面标题、说明、aria-label 与 role=status 播报。
- 新增全局 `DEFAULT_CONFIG` 与 `window.EFFECT_CONFIG`，`cards` 等配置参数化；白名单校验 kind、拒绝非数组/空数组/非对象项、文本截断或回退，全部动态文本走 textContent / canvas fillText，防 XSS。
- 新增全局 `window.mountEffect(el, opts)` 返回 `{ destroy(), update(), replay(), getConfig(), getMetrics(), resetMetrics() }`；CSS 作用域化、无全局 id、嵌入式挂载不污染宿主 body/#app；destroy 彻底清理 rAF、监听、canvas、debris/motes/jobs 与自建 DOM。
- 360–430px 窄屏与触屏实测通过：无横向溢出、文字不重叠、触屏触发四种离场、不劫持纵向滚动。
- prefers-reduced-motion 初始与运行期切换均直接移除卡片并停掉粒子/热浪/动画；保留键盘与无障碍语义。
- 页内 `performance.now()` 连续 rAF 采样：1280×800 平均约 0.24–0.30ms、最大 ≤2.6ms（目标 ≤8ms）。
- 关联 #26 / #342。

## 1.0.1

- 离场播到一半才打开减少动态效果时，当前卡片立刻消失，粒子和热浪停掉，不再继续排动画帧。

## 1.0.0

- 同一页四张卡片，分别以燃烧、火焰、碎块、撕贴纸离场，离开后下面的卡片补上。
- 点按和键盘都能触发。系统开启减少动态效果时直接消失，不播粒子。
