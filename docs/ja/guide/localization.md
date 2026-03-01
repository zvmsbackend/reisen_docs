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
  render_sync~,
)
```

## ファイル構成

- UI: `locales/ui.json`（単一ファイル）
- Script テキスト: `locales/<code>.json`（言語ごとに分割）
- Script ボイス: `locales/<code>-vocal.json`（言語ごとに分割）

## キー規約

- `@key.path` はローカライズキーとして解決されます。
- `@` なし文字列はそのまま表示されます。

例:

```lisp
(say Narrator "@demo.narrator.welcome")
(say Narrator "@demo.narrator.welcome" :voice "@demo.narrator.welcome")
```

## フォールバック

- UI: 選択言語 -> 既定言語 -> `UiStrings::default()`
- Script: 選択言語ファイル -> 既定言語ファイル -> `@` を外したキー
- Script ボイス: 選択言語 `-vocal` ファイル -> 既定言語 `-vocal` ファイル -> `@` を外したキー

キー欠落時は `console.warn` を出力します。
