# API Overview

Core entry points to document:

- `ScriptBuilder::load_sexp`
- `reisen_parse_sexp_script`
- `reisen_parse_sexp_script_with_parser`
- `SexpScriptParser::new`
- `SexpScriptParser::register_function`

Expand this section with generated signatures from package interfaces as docs mature.

## API Changes

### 2026-04-18

- Added Selene backend runtime notes to the docs and marked the backend integration as **experimental**.
- Selene UI overlay now exposes active UI animation state via platform hooks (`has_active_ui_animations`).
- Selene UI animation timeline progression is now wired through the UI timer advancement path (`advance_ui_animation_timer`).
- Current scope is focused on overlay transitions (panel and choice fade). Video/Live2D support is not included in this experimental backend slice.
