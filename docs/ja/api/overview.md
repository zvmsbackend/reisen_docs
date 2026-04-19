# API 概要

主要エントリポイント:

- `ScriptBuilder::load_sexp`
- `reisen_parse_sexp_script`
- `reisen_parse_sexp_script_with_parser`
- `SexpScriptParser::new`
- `SexpScriptParser::register_function`

## API 変更履歴

### 2026-04-18

- ドキュメントに Selene backend のランタイム情報を追加し、当該バックエンド統合を **experimental** として明示しました。
- Selene UI オーバーレイはプラットフォームフック経由で UI アニメーション稼働状態を公開します（`has_active_ui_animations`）。
- Selene UI アニメーションのタイムライン進行は UI タイマー更新経路に接続されました（`advance_ui_animation_timer`）。
- 現在の対象はオーバーレイ遷移（パネル/選択肢フェード）です。実験段階では video/Live2D のネイティブ backend 対応は含みません。
