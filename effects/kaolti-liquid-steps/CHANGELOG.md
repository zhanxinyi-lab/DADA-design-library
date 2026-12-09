# 更新记录

## 1.1.0 — 2026-12-09

- 液体层重做：Canvas 2D metaball 场渲染（核心凝胶、rim-light、连续 sheen 三层），灌注前沿带白色流纹，撤退拉丝断颈并可留下游离液珠。
- 被液体覆盖的文字与对勾一律转深色（含当前 hover 枚）；默认文案换成游戏向「立即预约 / 下载游戏 / 创建角色」，steps 2–5 与每步色相见 `window.EFFECT_CONFIG` / `mountEffect` 配置。
- 接入 GAMEWEB-CONTRACT：`window.mountEffect(container, config) -> { destroy, update }`，自适应父容器与 DPR，destroy 释放全部帧循环与监听。

## 1.0.1 — 2026-11-19

- 触控松手后液体缩回 Payment，与鼠标离开一致。键盘焦点仍停在当前步。

## 1.0.0 — 2026-11-19

- 按原帖视频复刻液态步骤：三枚玻璃胶囊，液体粘向指针所在的一步，离开后缩回 Payment。
