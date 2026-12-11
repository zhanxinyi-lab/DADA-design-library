# 下单状态反馈
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：stacked (@stackedlol)
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/stackedlol/status/2119144080403783692
- 素材 ID：2119144080403783692
- 版本：1.0.2

## 复刻说明

自包含单文件，无外链。对照原帖 5.9 秒视频里能读到的状态，不补失败态、支付流程或片尾整站。

浅色画布中央是一张圆角卡片。初态选中 No：Yes 32% / No 68%，金额步进从 $50 起，主按钮写成 `Buy NO · $50`，和步进控件是同一个数字。按下后按钮进入 Placing 并转圈。大约 0.7 秒后转圈停止，按钮改为 Bought，不再处于进行中；确认条上移，写视频里读到的 `Bought 71.2 NO shares at 70¢`。读屏播报同一句。

改金额时，按钮上的美元数跟着变。再看一次会回到 $50 的 No 侧。没有第二套成交价。

原帖只有一句 “messing around with order placing animations...”，没有代码，也没有许可证声明。站点目录这条没有 license 字段。页面不嵌原视频、截图或商标。

系统开启减少动态效果时，转圈不旋转，确认条直接出现。步进、主按钮和「再看一次」都能用键盘与触控。

`preview.webm` 是打开 `code/index.html` 后按页面自己的步进、下单和再看一次操作录的屏（1280×720、vp9、25fps、226 帧、实测 9.04 秒），不是原片 `preview.mp4` 的重编码，`duration_s` 四舍五入记为 9。
