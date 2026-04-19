# インストール

## 前提

- MoonBit ツールチェーン (`moon`)
- Node.js 18+

## テンプレートから開始（推奨）

```bash
git clone https://github.com/zvmsbackend/reisen_template
cd reisen_template
npm install
moon build --release
npm run dev
```

## 既存プロジェクトに導入

`sennenki/reisen` を依存に追加し、必要なサブパッケージを import します。

主なエントリポイント:

- `ScriptBuilder` / `script(...)`
- `reisen_parse_sexp_script`
- `run_browser_game` / `run_native_game`（Facade 優先の起動）
- `create_app_controller`（`ports + config` によるカスタム統合）
- `AppController::new` / `start_game`（高度制御向けの低レベル API）

次へ: [最初のスクリプト](/ja/getting-started/first-script)
