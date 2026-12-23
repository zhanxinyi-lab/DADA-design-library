# 更新记录

## 2.0.0 — 2026-12-23

- DADA 场景化：默认四场景改为白昼 / 霓虹 / 暮色 / 夜巡（保留 80 / 12 / 46 / 4 节奏与 `% 光感` 单位），清除原主题文案。
- 视觉补齐：每张卡左侧新增内联 SVG 场景图标；玻璃材质、选中彩虹描边与绿点微调；光氛围过渡从 880ms 校准为 560ms。
- 交互与窄屏：触摸/指针点击去重，键盘方向键 / Home / End 与 roving tabindex；新增 360–430px 窄屏适配。
- 生命周期契约：`GAMEWEB-CONTRACT` 注释、`window.EFFECT_CONFIG` 深合并、`window.mountEffect(container, opts)` 返回 `{ destroy(), update(), replay() }`，容器隔离、多实例互不干扰、`prefers-reduced-motion` / `prefers-reduced-transparency` 实时响应。

## 1.0.0 — 2026-11-20

- 首次收录（按预览视频复刻）。四张玻璃胶囊切换四个预置场景，选中项亮彩虹描边，背景色温跟着变。
