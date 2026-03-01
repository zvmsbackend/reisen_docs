# Localization

Reisen supports localization with one persisted language choice used for both engine UI and script text.

## High-level model

- Player selects language once on first launch when `languages` is non-empty.
- Selected code is persisted in storage key `locale`.
- Player can change language later from Settings.
- UI strings and script strings both follow the selected locale.

## AppController options

Configure localization from `AppController::new(...)`:

```moonbit
let controller = AppController::new(
  script_factory,
  new_state,
  "ui-root",
  assets,
  languages=[("English", "en"), ("日本語", "ja"), ("中文", "zh")],
  ui_locale_path="locales/ui.json",
  script_locale_dir="locales",
  render_sync~,
)
```

- `languages`: language display names and locale codes.
- `ui_locale_path`: single JSON file for UI locale tables.
- `script_locale_dir`: directory containing per-locale script JSON files (`<code>.json`).

When `languages` is empty, locale lookup is disabled.

## File formats

### UI locales (single file)

`locales/ui.json`

```json
{
  "en": { "start_menu_new_game": "New Game" },
  "ja": { "start_menu_new_game": "ニューゲーム" },
  "zh": { "start_menu_new_game": "新游戏" }
}
```

### Script text locales (separate files)

`locales/en.json`

```json
{
  "demo.narrator.welcome": "Welcome to Reisen"
}
```

`locales/ja.json`

```json
{
  "demo.narrator.welcome": "Reisen へようこそ"
}
```

### Script vocal locales (separate files)

`locales/en-vocal.json`

```json
{
  "demo.narrator.welcome": "assets/voice/en/welcome.ogg"
}
```

`locales/ja-vocal.json`

```json
{
  "demo.narrator.welcome": "assets/voice/ja/welcome.ogg"
}
```

## Script key usage

Script localization is key-based with an `@` prefix.

- `@key.path` is treated as a localization key.
- Strings without `@` are treated as literal text.

Example:

```lisp
(say Narrator "@demo.narrator.welcome")
(say Narrator "@demo.narrator.welcome" :voice "@demo.narrator.welcome")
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

### Script vocal URLs (`:voice "@key"`)

- selected vocal locale file value (`<code>-vocal.json`)
- default vocal locale file value (`<default>-vocal.json`)
- key text without `@` (for example `demo.narrator.welcome`)

Missing entries emit console warnings.

## Runtime flow notes

- Locale picker is shown only when no persisted `locale` exists.
- Changing language in Settings updates UI labels and in-game text rendering.
- Existing save progression is preserved; locale choice is independent from save slots.
