# AppController 設定

`AppController::new(...)` はメニュー遷移、設定、ギャラリー、ゲーム実行切り替えの低レベル統合入口です。

## コンストラクタ構成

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

## 必須パラメータ

- `script_factory`: スクリプトローダ/ファクトリ。js ターゲットは `async () -> Script[T]`、native ターゲットは `() -> Script[T]`。
- `new_state`: 新規ゲーム/リプレイ用の初期 `GameState[T]` を生成。
- `ui_port_factory`: ランタイム UI ポートを生成。
- `assets`: スクリプト資産検証に使う `AssetStore`。
- `menu_factory`: スタート/設定/ギャラリー/クレジット/ロードメニューを生成。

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
- `ui_locales_json`: 事前ロード済み UI ロケール JSON ペイロード。
- `script_locale_json`: 選択ロケールのスクリプト JSON ペイロード。
- `script_default_locale_json`: 既定ロケールのスクリプト JSON ペイロード。
- `script_locale_dir`: スクリプトテキストロケールディレクトリ（`<code>.json`）。
- `vocal_locale_dir`: ボイスローカライズのベースディレクトリ。
- `credits` は `@key` をサポートし、スクリプトテキストと同じ順でフォールバック（選択言語 -> 既定言語 -> `@` なしキー）。
- クレジット入口ラベルは共通 UI キー `menu_credits` を使用。
- 既定ロケールは `languages` の先頭要素。
- `languages` が空ならローカライズ解決は無効。
- 保存済みロケールがない場合、起動時に言語選択へ入る。
- `ui_locale_path` は `AppController::new` の引数ではなく、アプリループ/facade 起動側（`run_browser_app_loop`、`run_native_app_loop`、facade 設定）で指定します。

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
- `run_browser_app_loop(app, ui_locale_path="...", script_locale_dir="...")` が標準ブラウザループ統合 API。

## App Facade（最新版）

新規統合では、`AppController::new(...)` を直接配線するより App Facade 層の利用を推奨します。

- `run_browser_game(...)`（`app_web_facade`）: Web アセット、DOM UI、DOM メニュー、Pixi レンダーフック、アプリループを一括で起動。
- `run_native_game(...)`（`app_native_facade`）: Selene のアセット/音声/UI/メニュー、presenter レンダーフック、ネイティブループ設定を一括で起動。
- `AppRuntimePorts::new(...)`（`app`）: ランタイムポート（`ui_port_factory`、`menu_factory`、`assets`、`audio`、render hooks、idle render）を集約。
- `AppContentConfig::new(...)`（`app`）: コンテンツ/プロダクト設定（セーブ名前空間、メニュー/媒体、ローカライズ、ロゴ、credits）を集中管理。
- `create_app_controller(...)`（`app`）: `ports + config` から `AppController` を構築しつつ、拡張ポイント（`save_store`、リプレイファクトリ）を維持。

推奨レイヤ分割:

- アプリ起動は `run_browser_game` / `run_native_game` を優先。
- ホスト統合をカスタムしつつ安定した構成面を保ちたい場合は `create_app_controller` + `AppRuntimePorts` を使用。
- 低レベル調整や移行中のみ `AppController::new(...)` を直接利用。

## Selene backend（experimental）

Selene backend 経路は現在 **experimental** です。

- 想定用途: ネイティブ/バックエンド統合および非 DOM ランタイム経路の反復開発。
- 現在のアニメーション範囲: scene/presenter アニメーションは利用可能、UI オーバーレイはパネルと選択肢のフェード遷移に対応。
- 現在の制限: 実験段階では video と Live2D のネイティブ backend サポートは対象外。
- 安定性メモ: Selene backend を強化中のため、API 形状や挙動は今後調整される可能性があります。

## 最小構成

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

## 実運用プリセット

- **小規模プロトタイプ**: セーブ/メニュー媒体は既定値を使い、必須引数と `render_sync` のみ指定。
- **本番 VN**: `save_namespace`、背景、メニュー音楽、ロゴ列、`event_hook` を明示設定。
- **リプレイ重視ゲーム**: `gallery_replay_state_factories` を渡して項目ごとの初期状態を定義。
