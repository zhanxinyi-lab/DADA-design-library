# 预约礼信封贴纸
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->




- 作者：@milosboyk
- 分类：预约福利 · 网页动效
- 状态：ai_recreated
- 原文：https://x.com/milosboyk/status/2124822349568483743
- 素材 ID：2124822349568483743
- 版本：1.1.0

## 复刻说明

自包含单文件，无外链，也不嵌入原片。对照素材包里的预览（实测 8.00 秒、720×428、30 帧、30fps，共 240 帧）逐帧核对后重做。页面、文案、贴纸全部改为 DADA · 熊猫家园 游戏官网「预约奖励 / 福利信封」语境，图形均为自绘 SVG/CSS，没有沿用原品牌名与原创图样。

## 原帖逐帧对照结论

用 OpenCV 抽出全部 240 帧核对节奏：

- f000–f058（0.00–1.93s）：信封闭合，略斜，右侧槽口露出 3 张彩色贴纸边。
- f059–f090（1.97–3.00s）：右侧封口先掀开，贴纸从槽口分批飞出，不是齐射；先近右、后高后低散开。
- f090–f150（3.00–5.00s）：贴纸沿弧线飞向右上、右侧、右下与信封上方/下方，带旋转与缩放入场；f150 后外侧贴纸基本稳定。
- f171–f215（5.70–7.17s）：两张贴纸（蓝白方块、心形盾牌）从右侧飞回信封正面贴住，落定时有约一次轻微回弹与旋转回正。
- f216–f239（7.20–8.00s）：全部贴好，画面稳定。

现版本对照结果：闭合时有右侧槽口与 3 张贴纸边；封口 0.42s 掀开后 12 张贴纸按 0.18–3.70s 分批飞出（首张与末张 stagger 约 2.4s），每张贴纸沿二次贝塞尔弧线飞出并带落地回弹；两张正面贴纸在 4.86s / 5.10s 从外侧飞回信封正面（`tile` 预约达成、`heart` 限定头像框），贴住时有缩放与旋转回弹；牛皮纸为暖黄渐变 + 双层颗粒 + 内阴影，贴纸用静态 CSS drop-shadow 分层次，渲染循环内不做 filter/shadow 变更。

## DADA 配置说明

优先级：`DEFAULT_CONFIG` → `window.EFFECT_CONFIG` → `mountEffect(el, opts)`，浅合并；`window.DEFAULT_CONFIG` 可在挂载前读取默认值。

可配置字段：

- 页面与标题：`pageTitle`（仅独立打开时同步到 `document.title`）、`brand`、`title`、`description`、`stageLabel`
- 交互与 aria：`openLabel`、`openedLabel`、`playingLabel`、`resetLabel`
- 信封正面：`envelopeWord`（默认「预约礼」）、`envelopeMeta`（默认「DADA · 熊猫家园」）
- 提示与状态：`hint`、`hintPlaying`、`hintDone`、`hintReset`、`statusIdle`、`statusPlaying`、`statusDone`、`statusReduced`
- `stickers`：1–12 项数组，每项 `{ kind, text, delay?, dur?, stick? }`，落点/弧线/旋转有内置默认值，也可显式覆盖 `sx/sy/cx/cy/ex/ey/sr/er/spin`。
  - `kind` 白名单：`tile`、`heart`、`ticket`、`gift`、`pin`、`flag`、`chats`、`meal`、`tea`、`flex`、`bubble`、`hello`
  - 默认 12 项依次为：预约达成、限定头像框、抽卡券、周边礼包、首发提醒、里程+1、群聊应援、竹叶餐、能量茶、福利加倍、比心、欢迎回家

## 配置校验与安全

- 非 plain 对象的 `EFFECT_CONFIG` / `opts`（数组、字符串、数字、null）整体忽略。
- 文本字段：非字符串、空白、含控制字符、含 `<` / `>`、超过上限（如 `brand` 24、`title` 40、`description` 90、`envelopeWord` 12、贴纸文案 12）全部回退默认值。
- `stickers`：非数组、空数组、超过 12 项、非对象项、非法 `kind`、非字符串/危险文案、数值越界或非有限数，整组回退默认 12 项；未知危险字段（如 `html`、`innerHTML`）一律忽略。
- 所有动态文案只经 `textContent` 写入；所有 SVG 通过 `createElementNS` 构建，不存在 `innerHTML` 拼接。XSS payload 只会被拒绝回退为默认文案，或作为纯文本显示。

## 挂载契约与宿主隔离

- 独立打开：页面自带 `[data-dada-standalone]` 标记时自动挂载；嵌入宿主时该标记不存在，不自动挂载（可用 `window.EFFECT_DISABLE_AUTOMOUNT` 关闭）。
- 嵌入：`const h = window.mountEffect(el, opts)`，返回 `{ destroy(), update(next), replay(), getConfig(), getMetrics(), resetMetrics() }`。
  - `destroy()` 幂等：取消 rAF、`clearTimeout`、移除 `window resize/keydown`、`matchMedia change`、stage/button/pointer 全部事件监听，移除自建 DOM，不残留计时器或帧循环。
  - 同一容器重复挂载先销毁旧实例；不同容器互不影响；旧 handle 的 `destroy()` 不会误删新实例。
  - 只操作传入的 `el`：不写 `html/body` 样式、不占用全局 `id`、不查询或修改宿主 `#app`。所有 CSS 作用域在 `.oes-root` 下（独立页样式限定 `html.oes-standalone`）。
- 输入：`pointerdown/pointerup` 点击/触摸（位移 < 12px 才触发）、键盘 Enter / 空格 / R；`touch-action: pan-y`，不 `preventDefault` touchmove，不劫持纵向滚动。嵌入态下快捷键仅在事件目标或焦点位于效果根节点内时响应，宿主按钮/链接/summary 等控件保留原生 Enter/空格激活，宿主控件上的 R 不触发效果。
- 窄屏：360×640、390×844、430×932 实测无横向溢出、无文字与按钮重叠，信封完整可点；嵌入宿主自定义宽度（360px）正常。
- 减少动态效果：`prefers-reduced-motion: reduce` 初始直接显示贴好终态且不排 rAF；运行期切 reduce 立即停帧并显示终态；reduce 下 `update()` 应用新配置后仍保持贴好终态；destroy 后移除 `matchMedia` 监听。

## 性能实测

测试环境：Playwright 无头 Chromium，1280×800，`performance.now()` 采样连续 rAF 帧渲染耗时（帧内仅更新 12 个贴纸 transform/opacity 与封口 transform，无 Canvas filter / shadowBlur / SVG filter）。自动播放 + 4 次 replay 实测：frames 1492、avgMs 0.081、maxMs 2.4、p95Ms 0.2，平均帧间隔 16.666ms（目标单帧 ≤ 8ms）。动画结束自动停 rAF（idle rAF = 0）。完整证据见 QA 目录 `verification.md` 与 `automation_results.json`。

## 操作

点信封或「再开一次」，也可按 Enter、空格、R。系统开启减少动态效果时直接显示贴好的终态，不排动画帧；飞出结束后不再请求下一帧。
