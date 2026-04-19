# API 概览

建议优先关注这些入口：

- `ScriptBuilder::load_sexp`
- `reisen_parse_sexp_script`
- `reisen_parse_sexp_script_with_parser`
- `SexpScriptParser::new`
- `SexpScriptParser::register_function`

后续可按需要补充自动生成的接口签名文档。

## API 变更记录

### 2026-04-18

- 文档新增 Selene backend 运行时说明，并将该后端集成标记为 **experimental**。
- Selene UI 覆盖层通过平台 Hook 暴露 UI 动画活跃状态（`has_active_ui_animations`）。
- Selene UI 动画时间线已接入 UI 定时推进路径（`advance_ui_animation_timer`）。
- 当前范围聚焦于覆盖层过渡（面板与选项淡入淡出）；实验阶段不包含 video/Live2D 原生后端支持。
