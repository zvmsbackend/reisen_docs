# AppController Configuration

`AppController::new(...)` is the low-level integration point for menu flow, settings, gallery, and in-game runtime switching.

## Constructor shape

```moonbit
let controller = AppController::new(
  script_factory,
  new_state,
  ui_port_factory,
  assets,
  menu_factory,
  save_namespace="mygame",
  autosave_slot="autosave",
  autosave_title="Autosave",
  menu_background="bg_title",
  settings_background="bg_settings",
  gallery_background="bg_gallery",
  credits_background="bg_credits",
  menu_music=Some(menu_bgm),
  ui_click_sfx_url="assets/ui/click.ogg",
  menu_music_loop=true,
  languages=[("English", "en"), ("日本語", "ja"), ("中文", "zh")],
  ui_locales_json=ui_locales_json,
  script_locale_json=script_locale_json,
  script_default_locale_json=script_default_locale_json,
  script_locale_dir="locales",
  vocal_locale_dir="assets/voice",
  credits="@ui.credits.body",
  start_logo_urls=["assets/logo1.png", "assets/logo2.png"],
  start_logo_duration_ms=2000,
  core_render_sync~,
  render_extension?,
  event_hook~,
)
```

## Required parameters

- `script_factory`: script loader/factory. On js target: `async () -> Script[T]`; on native target: `() -> Script[T]`.
- `new_state`: creates fresh `GameState[T]` for new game/replay contexts.
- `ui_port_factory`: creates runtime UI ports.
- `assets`: `AssetStore` used for script asset validation.
- `menu_factory`: creates start/settings/gallery/credits/loading menus.

## Save and autosave

- `save_namespace`: key-space for save/settings persistence; use one namespace per game.
- `autosave_slot`: autosave slot prefix; set `""` to disable autosave writes.
- `autosave_title`: optional title used when writing autosaves.

## Menu and visual configuration

- `menu_background`: start menu background asset id.
- `settings_background`: settings screen background asset id.
- `gallery_background`: gallery screen background asset id.
- `credits_background`: credits screen background asset id.
- `start_logo_urls`: optional pre-menu logo sequence; empty array skips logo phase.
- `start_logo_duration_ms`: per-logo display time in milliseconds.
- `credits`: optional credits text (`String?`).

## Localization configuration

- `languages`: list of `(display_name, locale_code)` tuples.
- `ui_locales_json`: preloaded UI locales JSON payload.
- `script_locale_json`: preloaded script locale JSON payload for selected locale.
- `script_default_locale_json`: preloaded script locale JSON payload for default locale.
- `script_locale_dir`: path to script text locale directory (`<code>.json`).
- `vocal_locale_dir`: base directory for localized voice files.
- `credits` supports `@key` and uses script locale fallback (selected -> default -> key without `@`).
- Credits button label uses shared UI key `menu_credits`.
- Default locale is the first item in `languages`.
- If `languages` is empty, localization lookup is disabled.
- If no persisted locale exists, startup enters locale selection first.
- `ui_locale_path` is not an `AppController::new` parameter. It belongs to app loop/facade startup (`run_browser_app_loop`, `run_native_app_loop`, or facade config).

## Audio configuration

- `menu_music`: optional `Music` asset for menu phase.
- `ui_click_sfx_url`: optional UI click SFX URL used for menu/settings/gallery/game UI actions.
- `menu_music_loop`: whether menu music loops.

## Hooks

- `render_sync`: renderer bridge hook for runtime presentation updates.
- `event_hook`: receives runtime events (`MusicPlayed`, `SfxPlayed`, `Said`, and others).

## Replay configuration

- `gallery_replay_state_factories`: optional map for replay-specific state factories.
- If no factory is found for a replay key, controller falls back to `new_state`.

## Runtime lifecycle

- Initial phase is `StartGate`.
- `tick(elapsed_ms)` advances phase transitions and active runtime.
- `submit_custom_event(name, payload)` forwards events only in `InGame` phase.
- `run_browser_app_loop(app, ui_locale_path="...", script_locale_dir="...")` is the standard browser loop integration.

## App Facade (latest)

For new integrations, prefer the App Facade layer over wiring `AppController::new(...)` manually.

- `run_browser_game(...)` (`app_web_facade`): one-shot browser bootstrap with Web assets, DOM UI, DOM menu, Pixi render hook, and app loop.
- `run_native_game(...)` (`app_native_facade`): one-shot native bootstrap with Selene assets/audio/UI/menu, presenter render hooks, and native loop config.
- `AppRuntimePorts::new(...)` (`app`): bundle runtime ports (`ui_port_factory`, `menu_factory`, `assets`, `audio`, render hooks, idle render).
- `AppContentConfig::new(...)` (`app`): centralize content and product-level options (save namespace, menu/media, locales, logos, credits).
- `create_app_controller(...)` (`app`): build an `AppController` from `ports + config` while preserving advanced override points (`save_store`, replay factories).

Recommended split:

- Use `run_browser_game` / `run_native_game` for app-level startup.
- Use `create_app_controller` + `AppRuntimePorts` when you need custom host integration but still want a stable composition surface.
- Fall back to direct `AppController::new(...)` only for low-level or transitional wiring.

## Selene backend (experimental)

The Selene backend path is currently **experimental**.

- Intended use: native/backend integration and iteration on non-DOM runtime paths.
- Current animation scope: scene/presenter animations are available; UI overlay fade transitions are available for panel and choices.
- Current limitations: native backend media support for video and Live2D is not part of this experimental slice.
- Stability note: API shape and behavior may still change while Selene backend support is being hardened.

## Minimal setup

```moonbit
let controller = AppController::new(
  script_factory,
  new_state,
  ui_port_factory,
  assets,
  menu_factory,
)

run_browser_app_loop(
  controller,
  ui_locale_path="locales/ui.json",
  script_locale_dir="locales",
)
```

## Practical presets

- **Small prototype**: use defaults for save/autosave/menu media; set only required args and `render_sync`.
- **Production VN**: set explicit `save_namespace`, menu backgrounds, menu music, start logos, and `event_hook` telemetry.
- **Replay-heavy game**: supply `gallery_replay_state_factories` to shape replay entry state by gallery item.
