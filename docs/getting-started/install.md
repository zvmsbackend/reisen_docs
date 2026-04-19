# Install

## Prerequisites

- MoonBit toolchain (`moon`)
- Node.js 18+ (for browser builds/tooling)

## Start from template (recommended)

```bash
git clone https://github.com/zvmsbackend/reisen_template
cd reisen_template
npm install
moon build --release
npm run dev
```

## Add to an existing MoonBit project

Add `sennenki/reisen` to your project dependencies and import the subpackages you need (for example `core`, `state`, `assets`, `app`).

Common entry points:

- `ScriptBuilder` / `script(...)` for programmatic authoring
- `reisen_parse_sexp_script` for S-expression script authoring
- `run_browser_game` / `run_native_game` for facade-first runtime startup
- `create_app_controller` (`ports + config`) for custom host integration
- `AppController::new` / `start_game` as low-level APIs for advanced control

Continue with [First Script](/getting-started/first-script).
