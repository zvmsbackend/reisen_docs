# ローカライズ

Reisen は言語選択を1つ保持し、UI とスクリプトテキストの両方に適用します。

## 設定例

```moonbit
let controller = AppController::new(
  script_factory,
  new_state,
  "ui-root",
  assets,
  languages=[("English", "en"), ("日本語", "ja"), ("中文", "zh")],
  ui_locale_path="locales/ui.json",
  script_locale_dir="locales",
  vocal_locale_dir="assets/voice",
  credits="@ui.credits.body",
  render_sync~,
)
```

## ファイル構成

- UI: `locales/ui.json`（単一ファイル）
- Script テキスト: `locales/<code>.json`（言語ごとに分割）
- Script ボイス: `vocal_locale_dir/<code>/...`（言語ごとのディレクトリ）
- クレジット本文: `credits="@key"` で Script テキストロケールから解決

## キー規約

- `@key.path` はローカライズキーとして解決されます。
- `@` なし文字列はそのまま表示されます。

例:

```lisp
(say Narrator "@demo.narrator.welcome")
(say Narrator "@demo/narrator/welcome.ogg" :voice "@demo/narrator/welcome.ogg")
```

## フォールバック

- UI: 選択言語 -> 既定言語 -> `UiStrings::default()`
- Script: 選択言語ファイル -> 既定言語ファイル -> `@` を外したキー
- Script ボイス: `vocal_locale_dir/<選択言語>/<相対パス>` -> `vocal_locale_dir/<既定言語>/<相対パス>` -> `@` を外した相対パス
- クレジット本文: 選択言語ファイル -> 既定言語ファイル -> `@` を外したキー

UI でのクレジットボタンは `menu_credits` キーでローカライズします。

キー欠落時は `console.warn` を出力します。
