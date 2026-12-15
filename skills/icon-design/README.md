# Icon Design（收录）

给 AI 用的 SVG 图标设计规范技能：与现有图标库对齐描边与几何、按 16/24px 画板的几何与光学重心绘制、用透明挖空（而不是白色填充）防止深色底露白，覆盖「复用宿主图标集 → 匹配参考 1:1 → 定制补缺 → 家族建立」全流程。自带 Python 质检脚本（`icon_tool.py audit` 查结构缺陷）与浅深色 + 眯眼模糊对照画廊（`assets/gallery.html`），做图标审计、对齐修复、定制家族时按 SKILL.md 的引用表按需查阅细则。

- 上游、收录 commit、许可证与更新方式见 [SOURCE.md](SOURCE.md)（MIT，版权归上游作者）。
- 使用方式：把本目录整个放进 Agent 技能目录（如 `~/.agents/skills/icon-design/`），新建或重启会话后生效。收录不等于已安装。
- `references/` 是按需查阅的细则，`scripts/icon_tool.py` 是质检脚本（需要 Python 3，`audit` 等用法见 references/tooling.md），`examples/` 是基础示例 SVG 与对照画廊页面，`assets/gallery.html` 是浅深色 + 眯眼模糊对照画廊。

本仓库只收技能本体，不带上游插件清单、评测集（evals/）、CI 与演示素材。
