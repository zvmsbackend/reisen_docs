# AppController 設定

`AppController::new(...)` はメニュー遷移、設定、ギャラリー、ゲーム実行の中心です。

## コンストラクタ例

```moonbit
let controller = AppController::new(
  script_factory,
  new_state,
  "ui-root",
  assets,
  save_namespace="mygame",
  menu_background="bg_title",
  settings_background="bg_settings",
  gallery_background="bg_gallery",
  ui_click_sfx_url="assets/ui/click.ogg",
  languages=[("English", "en"), ("日本語", "ja"), ("中文", "zh")],
  ui_locale_path="locales/ui.json",
  script_locale_dir="locales",
  vocal_locale_dir="assets/voice",
  render_sync~,
)
```

## ローカライズ関連

- `languages`: 表示名とロケールコード
- `ui_locale_path`: UI ロケール単一ファイル
- `script_locale_dir`: スクリプトテキストロケールディレクトリ（`<code>.json`）
- `vocal_locale_dir`: ローカライズ済みボイスのベースディレクトリ
- `ui_click_sfx_url`: UI クリック音の URL（メニュー/設定/ギャラリー/ゲーム内ボタン）。
