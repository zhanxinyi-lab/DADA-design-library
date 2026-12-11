# 霓虹机柜展厅
<!-- SNAPSHOT:BEGIN -->

![效果快照](snapshot.webp)

<!-- SNAPSHOT:END -->


- 作者：@kloss_xyz
- 分类：品牌 · 网页交互
- 状态：ai_recreated
- 原文：https://x.com/kloss_xyz/status/2118145838568661278
- 素材 ID：2118145838568661278
- 版本：1.0.1

## 复刻说明

自包含单文件，无外链。对照站点海报和 8 秒 preview：竖版发售页、顶部两行大字、深色反光地面上的机柜、Arcade / Claw / Vending 三种外形可切换、镜头自动环绕，底部按钮点选，拖动改角度。

原帖没有公开源码。站点没有完整长视频（台账里的 `video.mp4` 未发布），所以范围停在这份预览能核对的展厅骨架。机柜用原创几何体，不使用原品牌字标、海报插画或产品贴图。

改脚本顶部 `const BRAND`：`kicker` / `line1` / `line2` 换文案，`accent` / `cyan` / `violet` 换霓虹色。`?mode=arcade|claw|vending` 指定机型，`?freeze=1` 停住自动切换和环绕。

`preview.webm` 是打开 `code/index.html` 后按页面自己的操作录下的：1280×720、vp9、25fps、299 帧、实测 11.96 秒。画面先是 Arcade 机柜和自动环绕，拖动改角度，再点 Claw 看到爪子和奖品，点 Vending 看到售货机柜，最后拖回角度并点回 Arcade。不是把原片 `preview.mp4` 重编码。`duration_s` 按这段时长四舍五入记为 12。
