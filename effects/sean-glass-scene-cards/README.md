# 玻璃场景卡片
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：Sean Galt (@seanaiux)
- 分类：品牌 · 网页交互
- 状态：video_recreated
- 原文：https://x.com/seanaiux/status/2123079833278423065
- 素材 ID：2123079833278423065
- 版本：2.0.0

## 复刻说明

自包含单文件，零外链、零网络请求。独立重绘的抽象色块世界，没有嵌入原片、截帧或照片。

四张玻璃胶囊叠在随场景变色的色块氛围上，每张卡左侧有一枚内联 SVG 场景图标（日 / 手柄 / 落日 / 月夜），选中卡更亮。点中的那张换成白底标题胶囊、彩虹 conic 描边缓慢旋转并带外发光，右侧亮起一颗绿点；其余卡片保持低对比半透明磨砂玻璃。背景色温、明暗、图标颜色与卡片状态按 560ms 同步过渡（可用 `transitionMs` 在 300–900ms 间调整）。

DADA 场景表（顺序与原片节奏一致）：

| 场景 id | 名称 | 说明 | 光感 |
|---|---|---|---|
| `day` | 白昼 | 熊猫官网 · 晴空主视觉 | 80% 光感 |
| `neon` | 霓虹 | DADA 档期 · 霓虹雨夜 | 12% 光感 |
| `dusk` | 暮色 | 熊猫剧场 · 落日余晖 | 46% 光感 |
| `night` | 夜巡 | 游戏世界 · 星月模式 | 4% 光感 |

### 游戏官网契约（GAMEWEB-CONTRACT）

- 挂载：`window.mountEffect(container, opts)`，把全部 DOM 与实例作用域样式创建在传入容器内，返回 `{ destroy(), update(nextOpts), replay() }`。`destroy()` 幂等，清理定时器、全部监听、`matchMedia` 监听、实例 DOM 与样式并恢复容器原状；同一容器可反复 mount → destroy → mount，同页多实例互不干扰。
- 配置：挂载前设置 `window.EFFECT_CONFIG` 或传入第二参数 `opts`，与默认配置深合并，缺字段或非法值回退默认：
  - `scenes: [{ id, name, sub, value, unit, icon, theme }]`（`theme` 含背景色温、光晕、雨丝、星点、图标色等字段）
  - `defaultScene`（默认 `'day'`）
  - `transitionMs`（默认 `560`，clamp 300–900）
  - `ariaLabel`（默认 `'场景光照切换'`）
- 布局：`stage` 为 `position: relative; height: 100%`，`world` 为 `position: absolute; inset: 0`，不写 `body`/`html` 全局样式，不固定占满视口；独立打开时自动挂载到 `#app` 根容器并保持全屏观感。
- 交互与无障碍：`radiogroup` / `aria-checked` / `roving tabindex` / `aria-live` 完整；支持方向键、Home/End、鼠标与触摸点击（`pointerup` 与 `click` 去重，同一手势只触发一次），`touch-action` 不劫持页面纵滚，不拦截纵向触摸滚动。
- 窄屏：360–430px 收紧字号、间距与卡片高度，四张卡完整可见且不重叠，页面允许自然纵向滚动。
- 降级：`prefers-reduced-motion: reduce` 时过渡立即切换、彩虹描边停止旋转；`prefers-reduced-transparency: reduce` 时玻璃改为实底；两者运行中变化实时响应。
