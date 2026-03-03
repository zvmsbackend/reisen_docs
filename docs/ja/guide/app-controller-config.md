# AppController 設定

`AppController::new(...)` はメニュー遷移、設定、ギャラリー、ゲーム実行切り替えの中核です。

## コンストラクタ構成

```moonbit
let controller = AppController::new(
  script_factory,
  new_state,
  "ui-root",
  assets,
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
  ui_locale_path="locales/ui.json",
  script_locale_dir="locales",
  vocal_locale_dir="assets/voice",
  credits="@ui.credits.body",
  start_logo_urls=["assets/logo1.png", "assets/logo2.png"],
  start_logo_duration_ms=2000,
  render_sync~,
  event_hook~,
)
```

## 必須パラメータ

- `script_factory`: 非同期スクリプトローダ/ファクトリ（`async () -> Script[T]`）。
- `new_state`: 新規ゲーム/リプレイ用の初期 `GameState[T]` を生成。
- `ui_root_id`: メニュー/ランタイム UI が使うルート DOM id。
- `assets`: スクリプト資産検証に使う `AssetStore`。

## セーブ/オートセーブ

- `save_namespace`: セーブ/設定保存の名前空間。ゲームごとに分けるのを推奨。
- `autosave_slot`: オートセーブスロット接頭辞。`""` でオートセーブ無効。
- `autosave_title`: オートセーブ保存時の任意タイトル。

## メニュー/表示設定

- `menu_background`: スタートメニュー背景アセット id。
- `settings_background`: 設定画面背景アセット id。
- `gallery_background`: ギャラリー画面背景アセット id。
- `credits_background`: クレジット画面背景アセット id。
- `start_logo_urls`: メニュー前ロゴシーケンス。空配列でロゴ段階をスキップ。
- `start_logo_duration_ms`: ロゴ1枚あたりの表示時間（ms）。
- `credits`: 任意のクレジット本文（`String?`）。

## ローカライズ設定

- `languages`: `(表示名, ロケールコード)` の配列。
- `ui_locale_path`: UI ロケール単一 JSON のパス。
- `script_locale_dir`: スクリプトテキストロケールディレクトリ（`<code>.json`）。
- `vocal_locale_dir`: ボイスローカライズのベースディレクトリ。
- `credits` は `@key` をサポートし、スクリプトテキストと同じ順でフォールバック（選択言語 -> 既定言語 -> `@` なしキー）。
- クレジット入口ラベルは共通 UI キー `menu_credits` を使用。
- 既定ロケールは `languages` の先頭要素。
- `languages` が空ならローカライズ解決は無効。
- 保存済みロケールがない場合、起動時に言語選択へ入る。

## オーディオ設定

- `menu_music`: メニュー段階で使う任意 `Music` アセット。
- `ui_click_sfx_url`: メニュー/設定/ギャラリー/ゲーム内 UI 操作で使う任意クリック音 URL。
- `menu_music_loop`: メニュー音楽のループ有無。

## フック

- `render_sync`: ランタイム表示更新を同期するレンダラ橋渡しフック。
- `event_hook`: ランタイムイベント（`MusicPlayed`、`SfxPlayed`、`Said` など）を受け取る。

## リプレイ設定

- `gallery_replay_state_factories`: リプレイ専用状態ファクトリの任意マップ。
- リプレイキーに対応ファクトリがない場合は `new_state` へフォールバック。

## ランタイムライフサイクル

- 初期フェーズは `StartGate`。
- `tick(elapsed_ms)` がフェーズ遷移と実行中ランタイムを進行。
- `submit_custom_event(name, payload)` は `InGame` フェーズでのみイベント転送。
- `run_browser_app_loop(app)` が標準ブラウザループ統合 API。

## 最小構成

```moonbit
let controller = AppController::new(
  script_factory,
  new_state,
  "ui-root",
  assets,
  render_sync~,
)

run_browser_app_loop(controller)
```

## 実運用プリセット

- **小規模プロトタイプ**: セーブ/メニュー媒体は既定値を使い、必須引数と `render_sync` のみ指定。
- **本番 VN**: `save_namespace`、背景、メニュー音楽、ロゴ列、`event_hook` を明示設定。
- **リプレイ重視ゲーム**: `gallery_replay_state_factories` を渡して項目ごとの初期状態を定義。
