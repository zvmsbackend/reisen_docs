# 安装

## 前置条件

- MoonBit 工具链（`moon`）
- Node.js 18+

## 从模板开始（推荐）

```bash
git clone https://github.com/zvmsbackend/reisen_template
cd reisen_template
npm install
moon build --release
npm run dev
```

## 在现有项目中接入

将 `sennenki/reisen` 加入依赖，并按需导入子包（例如 `core`、`state`、`assets`、`app`）。

常用入口：

- `ScriptBuilder` / `script(...)`
- `reisen_parse_sexp_script`
- `run_browser_game` / `run_native_game`（Facade 优先启动）
- `create_app_controller`（`ports + config` 组装，用于自定义宿主集成）
- `AppController::new` / `start_game`（低层 API，适用于高级控制）

下一步： [第一个脚本](/zh/getting-started/first-script)
