# Localization

Reisen supports localization with one persisted language choice used for both engine UI and script text.

## High-level model

- Player selects language once on first launch when `languages` is non-empty.
- Selected code is persisted in storage key `locale`.
- Player can change language later from Settings.
- UI strings and script strings both follow the selected locale.

## Facade options (recommended)

Configure localization from `run_browser_game(...)` and `AppContentConfig::new(...)`:

```moonbit
run_browser_game(
  script_factory_builder,
  new_state,
  config=AppContentConfig::new(
    languages=[("English", "en"), ("日本語", "ja"), ("中文", "zh")],
    ui_locale_path="locales/ui.json",
    script_locale_dir="locales",
    vocal_locale_dir="assets/voice",
    credits="@ui.credits.body",
  ),
)
```

- `languages`: language display names and locale codes.
- `ui_locale_path`: single JSON file for UI locale tables.
- `script_locale_dir`: directory containing per-locale script JSON files (`<code>.json`).
- `vocal_locale_dir`: base directory containing localized voice assets.
- `credits`: optional credits body string; supports localized `@key`.

When using `AppController::new(...)` directly, use `ui_locales_json`, `script_locale_json`, and `script_default_locale_json` (not `ui_locale_path`) for preloaded localization payloads.

When `languages` is empty, locale lookup is disabled.

## File formats

### UI locales (single file)

`locales/ui.json`

```json
{
  "en": {
    "start_menu_new_game": "New Game",
    "menu_credits": "Credits"
  },
  "ja": {
    "start_menu_new_game": "ニューゲーム",
    "menu_credits": "クレジット"
  },
  "zh": {
    "start_menu_new_game": "新游戏",
    "menu_credits": "制作人员"
  }
}
```

### Script text locales (separate files)

`locales/en.json`

```json
{
  "demo.narrator.welcome": "Welcome to Reisen",
  "ui.credits.body": "[Credits]{font-size: 24px;}\nDirector: Alice\nProgramming: Bob"
}
```

`locales/ja.json`

```json
{
  "demo.narrator.welcome": "Reisen へようこそ"
}
```

### Script vocal assets (directory)

- Base directory comes from `vocal_locale_dir`.
- If localization is enabled, voices resolve under `<vocal_locale_dir>/<locale>/...`.

Example layout:

```text
assets/voice/en/demo/narrator/welcome.ogg
assets/voice/ja/demo/narrator/welcome.ogg
```

## Script key usage

Script localization is key-based with an `@` prefix.

- `@key.path` is treated as a localization key.
- Strings without `@` are treated as literal text.

Example:

```lisp
(say Narrator "@demo.narrator.welcome")
(say Narrator "@demo/narrator/welcome.ogg" :voice "@demo/narrator/welcome.ogg")
```

## Fallback behavior

### UI strings

- selected locale value
- default locale value (`languages[0]`)
- built-in `UiStrings::default()` value

### Script strings (`@key`)

- selected locale file value
- default locale file value
- key text without `@` (for example `demo.narrator.welcome`)

### Credits text (`credits="@key"`)

- selected locale file value
- default locale file value
- key text without `@`

### Script vocal URLs (`:voice "@relative/path"`)

- `vocal_locale_dir/<selected_locale>/<relative/path>` when selected locale exists
- `vocal_locale_dir/<default_locale>/<relative/path>` when selected locale is empty
- relative path without `@` when `vocal_locale_dir` is empty

Missing entries emit console warnings.

## Runtime flow notes

- Locale picker is shown only when no persisted `locale` exists.
- Changing language in Settings updates UI labels and in-game text rendering.
- Existing save progression is preserved; locale choice is independent from save slots.
