# ローカライズ

Reisen は 1 つの保存済み言語選択を使い、エンジン UI とスクリプトテキストの両方に適用します。

## 全体モデル

- `languages` が空でない場合、初回起動時に言語選択を行います。
- 選択したコードは保存キー `locale` に永続化されます。
- その後は設定画面から言語変更できます。
- UI 文字列とスクリプト文字列は同じロケールに追従します。

## Facade オプション（推奨）

`run_browser_game(...)` と `AppContentConfig::new(...)` でローカライズ設定を行います:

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

- `languages`: 表示名とロケールコードの組。
- `ui_locale_path`: UI ロケール表（単一 JSON）のパス。
- `script_locale_dir`: スクリプトテキストのロケールディレクトリ（`<code>.json`）。
- `vocal_locale_dir`: ボイス資産ローカライズのベースディレクトリ。
- `credits`: 任意のクレジット本文。`@key` ローカライズ対応。

`AppController::new(...)` を直接使う場合は、`ui_locale_path` ではなく `ui_locales_json`、`script_locale_json`、`script_default_locale_json` で事前ロード済みローカライズを渡します。

`languages` が空の場合、ロケール解決は無効です。

## ファイル形式

### UI ロケール（単一ファイル）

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

### スクリプトテキストロケール（分割ファイル）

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

### スクリプトボイス資産（ディレクトリ）

- ベースディレクトリは `vocal_locale_dir`。
- ローカライズ有効時、ボイスは `<vocal_locale_dir>/<locale>/...` で解決。

例:

```text
assets/voice/en/demo/narrator/welcome.ogg
assets/voice/ja/demo/narrator/welcome.ogg
```

## スクリプトキーの使い方

スクリプトローカライズは `@` プレフィックスのキーを使います。

- `@key.path` はローカライズキーとして扱われます。
- `@` なし文字列はリテラル表示されます。

例:

```lisp
(say Narrator "@demo.narrator.welcome")
(say Narrator "@demo/narrator/welcome.ogg" :voice "@demo/narrator/welcome.ogg")
```

## フォールバック動作

### UI 文字列

- 選択ロケール値
- 既定ロケール値（`languages[0]`）
- ビルトイン既定値 `UiStrings::default()`

### スクリプト文字列（`@key`）

- 選択ロケールファイル値
- 既定ロケールファイル値
- `@` を外したキー文字列（例: `demo.narrator.welcome`）

### クレジット本文（`credits="@key"`）

- 選択ロケールファイル値
- 既定ロケールファイル値
- `@` を外したキー文字列

### スクリプトボイス URL（`:voice "@relative/path"`）

- 選択ロケールがある場合: `vocal_locale_dir/<selected_locale>/<relative/path>`
- 選択ロケールが空の場合: `vocal_locale_dir/<default_locale>/<relative/path>`
- `vocal_locale_dir` が空の場合: `@` を外した `relative/path`

キー欠落時は `console.warn` を出力します。

## 実行時フロー補足

- `locale` が未保存のときのみ言語選択 UI を表示。
- 設定画面で言語変更すると UI ラベルとゲーム内テキストが即時更新。
- セーブ進行はロケール選択と独立して保持されます。
