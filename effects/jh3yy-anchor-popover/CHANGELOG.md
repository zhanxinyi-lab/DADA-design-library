# 更新记录

## 2.1.0 — 2026-12-23

- issue #391 DADA 契约改造:默认菜单换成 DADA 熊猫家园游戏官网语境(7 项 + 2 分隔线:复制官网链接/分享给好友|预约上线提醒/领取新手礼包/查看角色图鉴|切换服务器/隐藏悬浮球,新增 gift/paw 线条图标)。
- 彻底移除 innerHTML/outerHTML/insertAdjacentHTML:网格/dots/SVG 图标全部 createElement/createElementNS 结构化构建,菜单文案只走 textContent。
- 全部组件样式收口到 JS 内 STYLE_CSS 字符串,每实例创建 `<style>` 注入 root 内部,所有选择器严格 `.ap-root` 前缀,Hover 等颜色走 CSS 变量;删除 head 页面级样式,不污染宿主。
- 所有默认值/文案/播报收口到 `CONFIG` 并暴露 `window.DEFAULT_CONFIG`;安全合并配置(防原型污染、颜色/数值白名单、items 清洗、icon 回退),update 走同一合并并支持菜单重建与热更新;新增 getConfig 返回深拷贝。
- mountEffect 支持选择器并校验无效容器抛 TypeError;WeakMap 记录容器实例,重复挂载先销毁旧实例,旧句柄 destroy 幂等;destroy 清零 rAF/timer/监听/RO/DOM。
- 独立页仅在 html/body/#ap-stage 三者都带 `data-ap-standalone` 时自动挂载并加 `ap-standalone` 撑满视口;嵌入页不自动挂载、不改宿主任何节点与样式。
- 定位保留 beside → top-right → top-center 硬切链,top-right 仅在左右缘都放得下时保持,最终菜单矩形夹紧容器内;菜单宽高随容器自适应,窄屏与任意容器不溢出、不裁切。
- 键盘监听只绑 root 且仅在组件内响应;light dismiss 仅打开期间临时挂 document pointerdown(不 preventDefault);不监听 document keydown/keyup/wheel/touch*;保留 touch-action: pan-y 纵向滚动。
- reduced-motion 初始与运行时双向切换:切到 reduce 正在动画立即吸附终态并停 rAF,切回恢复;render 缓存内容高度不读 layout。
- 一审修复:打开中快速关闭时清空 springs/pressSpring 使 springs/timed 互斥,消除关闭后幽灵回弹;嵌入容器测量统一改用 root 坐标系,修复 padding/border 宿主下菜单错位;短容器 render 按自然 contentH 等比挤压,底部不再裁切;fabColor 通过 `--ap-fab` 在闭合 FAB 生效(打开切换 `--ap-menu`),热更新同步;触摸纵向滑动判定 vertical 不误拖 FAB、不误触打开;展开位置弹簧加速(positionSpringBoost)、收回中心缓动(closeCenterEasePow)、内容淡入时机(contentFadeStart 0.18)更贴合原帖中段轨迹。

## 2.0.0 — 2026-12-10

- 按原帖逐帧重做(issue #290 / PR #301):去掉英文 Popover 演示壳(六菜单自动巡演/hero 文案/导航按钮),改为单 FAB 本体弹簧 morph:47px 圆形三点可拖拽按压变形,点击后圆→竖胶囊→259×304 菜单,垂直中心锁定、内容随形体非等比挤压、宽度过冲回摆,light dismiss/Esc 逆收回。菜单改游戏官网语境中文分组(复制邀请链接/分享给好友|预约提醒/通知设置/切换服务器|隐藏悬浮球),EFFECT_CONFIG 暴露菜单项/颜色/弹簧/fallback 链;接统一 gameweb 契约(mountEffect→{destroy,update}、键盘导航、触屏、reduced-motion、容器化、0 外链)。

## 1.0.2 — 2026-11-28

- 补上打开复刻页后自己录的预览。1280×720、实测 14.04 秒，时长按整秒记为 14。没有改效果代码，也没有重编码原片。

## 1.0.1 — 2026-11-28

- 窄屏或触发点离开视口边缘时，四个命名 fallback 都放不下整张菜单，会退到视口外。现在会把菜单拉回视口内，仍从靠近触发点的那一角长出。放得下的桌面宽度仍走原来的 CSS 锚点 fallback。

## 1.0.0 — 2026-11-07

- 首次收录（AI 复刻）。纯 CSS anchor + `@container anchored()` 变形 Popover；不支持该查询时按按钮位置回退原点。
