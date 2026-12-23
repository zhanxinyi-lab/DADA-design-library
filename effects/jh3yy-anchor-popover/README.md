# 锚点变形 Popover 菜单
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：jhey ʕ•ᴥ•ʔ (@jh3yy)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/jh3yy/status/2118488118257172710
- 素材 ID：2118488118257172710
- 版本：2.1.0

## 复刻说明

自包含单文件。按原帖逐帧重做(2026-12,issue #290):纯黑底+淡网格,单个可拖拽圆形悬浮钮(47px、#373737、三个白点)。按压横向拉宽、略变亮;点击后钮本体弹簧 morph——圆→竖胶囊→竖排菜单,垂直中心锁定,菜单内容随形体一起非等比挤压,宽度过冲后回摆,打开期间原位置不再有圆钮。点外部或 Esc 逆向收回,圆钮原位重现。拖到容器边缘附近时,菜单位置按 fallback 链(beside → top-right → top-center)一帧硬切、无补间;top-right 仅在左右缘都放得下时保持,否则翻 top-center,最终菜单矩形夹紧在容器内(2px 边距),桌面与窄屏均不溢出、不裁切,菜单宽高随容器自适应。

默认菜单为 DADA 熊猫家园游戏官网语境:复制官网链接 / 分享给好友 | 预约上线提醒 / 领取新手礼包 / 查看角色图鉴 | 切换服务器 / 隐藏悬浮球(7 项 + 2 分隔线,视觉高度约 306px),分隔线通栏分组,填充 #363636、圆角约 13px、无投影、白字;图标为 17px 线条 SVG(含 gift/paw)。

全部默认值收口在脚本内 `CONFIG` 并暴露 `window.DEFAULT_CONFIG`(深拷贝),`window.EFFECT_CONFIG` 与 `mountEffect(container, config)` 第二参依次安全覆盖(忽略原型污染键、颜色 #hex/rgb/rgba 白名单、数值范围校验、items 数组清洗、未知 icon 回退 copy)。`mountEffect` 支持元素或 CSS 选择器,无效容器抛 TypeError,返回 `{destroy, update, getConfig}`;同容器重复挂载先清理旧实例,旧句柄 destroy 幂等不影响新实例;destroy 后 rAF/timer/监听/ResizeObserver/DOM 清零。

组件样式全部在 JS 内 `STYLE_CSS`,每个实例创建 `<style>` 注入 root 内部,所有选择器严格以 `.ap-root` 前缀开头,CSS 中 hover 等颜色走变量;不使用 innerHTML/outerHTML/insertAdjacentHTML,图标用 createElementNS 结构化定义,菜单文案仅 textContent 渲染。独立页仅在 html/body/#ap-stage 三者都带 `data-ap-standalone` 时自动挂载并撑满视口;只注入脚本的嵌入页不自动挂载、不修改宿主 html/body/#app/title/attrs/styles。

键盘监听只绑在 root,仅在焦点/事件位于组件内时响应(closed 下 Enter/Space 开,open 下方向键/Home/End/Esc 导航);light dismiss 仅在打开期间临时挂 document pointerdown 捕获监听(不 preventDefault),关闭/销毁移除;不监听 document 的 keydown/keyup/wheel/touch*。触屏保留 `touch-action: pan-y`,组件上纵向滑动正常滚动宿主页面。闭合 FAB 与打开菜单分别通过 `fabColor`/`menuColor` 控制(`--ap-fab`/`--ap-menu`),布局统一按 root 内容盒坐标系测量(宿主容器带 padding/border 不错位),短容器按自然内容高等比挤压不裁切,触摸纵向滑动不误拖 FAB。`prefers-reduced-motion` 初始与运行时双向切换:reduce 时开合瞬时到位、停 rAF,切回恢复动效;静止态 rAF 为 0;render 不读 layout,零外链。

依据是原帖视频逐帧测量(连通域量取的菜单/FAB 几何、过冲幅度、攻击段节奏)。看不清因此没有照搬的部分:原帖菜单英文文案(按任务要求换成 DADA 熊猫家园中文语境)、图标具体形状(手绘 SVG 近似)。
