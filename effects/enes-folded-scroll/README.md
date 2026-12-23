# DADA 游戏道具 / 表情包选择器（折边 3D 滚动）
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->

- 作者：@enesozturkdev
- 分类：3D 与空间
- 状态：ai_recreated
- 原文：https://x.com/enesozturkdev/status/2115816197266477213
- 素材 ID：2115816197266477213
- 版本：1.1.0

## 复刻说明

- 保留原帖的 3:4 深色圆角面板、顶部搜索、9 列网格、分类标题，以及列表滚动时边缘行绕 X 轴折起、透视压缩与明暗遮罩的折边滚动技法；自动往返滚动演示、手动滚动与按名称/关键词搜索均保留。
- 外壳与条目已整体替换为 DADA 熊猫游戏官网语境的「游戏道具 / 表情包选择器」：面板标题「DADA 道具与表情包」、副标题、搜索 placeholder/aria-label、5 个分类、135 个道具/熊猫表情条目、空结果文案、底部提示与 `aria-live` 选中反馈均为中文 DADA 文案；所有图标都是内置枚举对应的自绘内联 SVG，不依赖外部图片、字体或网络请求。不再残留 Emoji Picker / Search emoji / Frequently used / Smileys & People / No emoji found 等旧壳文案。
- 自包含单文件，无外链、无 Canvas/WebGL；面板按可用视口缩放，360×640、390×844、430×932 窄屏无横向溢出、无控件重叠，列表 `touch-action: pan-y` 自然触摸滚动，不拦截 wheel/touchmove，不劫持宿主自然纵滚。
- 折边更新用 passive scroll + `requestAnimationFrame` 合并，自动滚动与折叠计算都走 rAF；行变暗使用覆盖层 opacity 而不是 CSS `filter`/`shadowBlur`。实测单帧 JS 处理 avg≈0.17ms / p95≈0.30ms / max≈0.80ms（多次运行 max 均 <1.2ms，详见 `qa-20-pr/verification.md`）。
- 尊重 `prefers-reduced-motion`：初始静态、运行期 `matchMedia` change 双向同步（reduce 停自动滚动、折边复位为平坦可读，切回恢复自动滚动与折边），`destroy()` 时移除监听。

## CONFIG 与默认值

所有可见文案、分类条目、样式主参数都集中在默认 CONFIG 中，可用 `window.EFFECT_CONFIG` 或 `mountEffect(el, opts)` 覆盖；`update(next)` 同步校验并重渲染，`getConfig()` 返回深拷贝。

| 字段 | 默认值 | 说明 |
|---|---|---|
| `pageTitle` | `DADA 游戏道具 / 表情包选择器` | 独立页标题 |
| `panelTitle` | `DADA 道具与表情包` | 面板标题 |
| `tagline` | `熊猫世界 · 今日出场装备与表情` | 副标题 |
| `searchPlaceholder` / `searchAriaLabel` / `clearAriaLabel` | 中文默认文案 | 搜索框 placeholder、搜索与清空按钮 aria-label |
| `listAriaLabel` | `游戏道具与表情包列表` | 列表 aria-label |
| `emptyText` | `没有找到匹配的道具或表情，换个关键词试试` | 空结果文案 |
| `hintText` | `滚动浏览 · 点击道具或表情即可选中` | 底部提示 |
| `statusReadyText` / `selectedTemplate` | `未选择道具或表情` / `已选中：{name}` | 选中反馈（`role=status`、`aria-live=polite`） |
| `categories` | 5 类 × 27 条 = 135 条 | `[{name, items:[{name, icon, keywords}]}]`，`icon` 仅接受内置枚举，未知回退 `star` |
| `columns` | `9` | 整数 5–12 |
| `foldEdgePx` / `foldMaxAngleDeg` | `48` / `34` | 折边边缘距离（12–160px）与最大折角（0–55°） |
| `foldLiftFactor` / `foldDimMax` | `0.45` / `0.2` | `translateZ` 抬起系数（0–2）与边缘最大压暗（0–0.8） |
| `foldShadowStrength` | `0.84` | 上下折边渐变遮罩强度（0–1） |
| `autoScroll` / `autoScrollSpeed` | `true` / `0.55` | 自动往返滚动开关与 60fps 基准每帧像素（0–4） |
| `radiusPx` / `panelShadowStrength` | `17` / `0.48` | 面板圆角（0–36）与阴影强度（0–1） |
| `colors` | `bg #111112`, `panel #242426`, `text #f2f2f3`, `muted #96969c`, `accent #f2c14e`, `highlight #2f2f33`, `border #26262a` | 仅接受 `#rgb/#rrggbb/#rrggbbaa` 十六进制颜色 |

校验：所有字符串 trim、非空、限制最大长度，拒绝控制字符与 `<`/`>`；数值严格类型与范围校验；非 plain 对象 opts / `window.EFFECT_CONFIG` 忽略；原型污染键（`__proto__` / `constructor` 等）不会被读取或写入；非法值逐字段回退默认。DOM 全程 `createElement` + `textContent` / `setAttribute`，不使用 `innerHTML`/`outerHTML`/`insertAdjacentHTML`，配置值不会进入 HTML 解析或 URL。

## 嵌入与 mountEffect 用法

```js
// 独立页由 <html data-efe-standalone> 标记自动挂载；嵌入宿主没有该标记时不会自动挂载。
const handle = window.mountEffect(document.querySelector('#slot'), {
  panelTitle: '我的道具栏',
  columns: 9,
  autoScroll: true
});

handle.update({ panelTitle: '新的道具栏', autoScroll: false });
const cfg = handle.getConfig(); // 深拷贝，修改不影响实例
handle.destroy();              // 幂等，清理 rAF / scroll / resize / matchMedia / ResizeObserver / timer / DOM
```

- 返回 handle 至少含 `{ destroy(), getConfig(), update(next) }`，另附 `getMetrics()` 返回最近折边计算耗时（`avgMs`/`p95Ms`/`maxMs`/`frames`）。
- 无效容器或无效选择器抛 `TypeError`；同一容器重复挂载会先销毁旧实例；旧 handle 的 `destroy()` 不影响新实例；多容器互不干扰。
- 嵌入时不改动宿主 `#app`、`body` className、`document.title`，不创建全局 id，不添加全局键盘监听（仅效果内条目响应方向键/Home/End，宿主控件按键不被拦截）；组件 CSS 全部以 `.efe-*` 根前缀限定，独立页样式仅作用于 `html[data-efe-standalone]`。
- 20 轮 mount/destroy 后 DOM、resize/matchMedia 监听、ResizeObserver 与 rAF 均回到基线（见 `qa-20-pr/verification.md` 与 `qa-20-pr/verification-results.json`）。

## 快照来源

`snapshot.webp` 为在 1280×720 视口直接打开 `code/index.html` 独立页、等待页面加载稳定后的截图，完整显示新的 DADA 游戏道具/表情包选择器面板（无旧 Emoji Picker 画面），再以 webp q82 压缩生成；原始截图与复跑脚本保存在 `qa-20-pr/shots/snapshot-1280x720.png` 与 `qa-20-pr/scripts/generate_snapshot.mjs`。原帖 `preview.mp4` 全 240 帧的折边/滚动分析、全画幅与 3× 局部对比图保存在 `qa-20-pr/compare/`（含 `analysis.json`）。
