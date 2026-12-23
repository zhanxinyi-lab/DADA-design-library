# 更新记录

## 1.1.0 — 2026-12-23
- DADA 游戏官网语境改造：旧 Emoji Picker 外壳、英文分类与 238 条 emoji 全部替换为「DADA 游戏道具 / 表情包选择器」中文界面，5 类 135 条 DADA 道具/熊猫表情，条目使用内置枚举自绘内联 SVG，无外部图片/字体/请求。
- 新增完整 CONFIG（文案、分类条目、列数、折边角度/边缘距离/抬起/压暗/阴影、颜色、圆角、自动滚动开关与速度）与严格校验：trim/长度/控制字符/尖括号/颜色/数值范围、非 plain 对象忽略、原型污染防护；`update(next)` 同步校验渲染、`getConfig()` 深拷贝。
- 新增 `window.mountEffect(el, opts)` 契约：`destroy()` 幂等清理 rAF/监听/timer/ResizeObserver/DOM，支持同容器重挂载、旧 handle 不影响新实例、多容器隔离；仅 `<html data-efe-standalone>` 独立页自动挂载，嵌入不污染宿主标题/body/#app、不创建全局 id、不劫持宿主键盘。
- 折边更新改为 passive scroll + rAF 合并，取消 CSS `filter`/`backdrop-filter` 改用覆盖层压暗；触摸 `touch-action: pan-y` 与 360/390/430 窄屏实测通过；`prefers-reduced-motion` 支持初始与运行期双向切换。
- 重新生成 `snapshot.webp`（1280×720 独立页稳定后截图）；补充原帖 240 帧 cv2 折边/滚动分析、3× 局部对比与 `qa-20-pr/` 证据。

## 1.0.2 — 2026-11-29
- 补上自录复刻页 `preview.webm`（1280×720，vp9，25fps，289 帧，实测 11.56 秒）。开头是满幅画面，末尾仍在滚动，停住的尾段已裁掉。目录 `duration_s` 按这段时长四舍五入为 12。效果代码未改。

## 1.0.1 — 2026-11-06
- 根据原帖 poster 与录屏，将单列时装演示改为 3:4 竖向、9 列 emoji picker；自动滚动避让键盘焦点，并补上搜索焦点提示。

## 1.0.0 — 2026-11-02
- 首次收录（AI 复刻）。
