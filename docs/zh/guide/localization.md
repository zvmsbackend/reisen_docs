# 本地化

Reisen 使用同一个持久化语言选择，同时驱动引擎 UI 与脚本文本。

## 高层模型

- 当 `languages` 非空时，玩家首次启动会先选择语言。
- 选中的语言代码会持久化到存储键 `locale`。
- 玩家后续可在设置中切换语言。
- UI 文案与脚本文本都会跟随当前语言。

## Facade 选项（推荐）

通过 `run_browser_game(...)` 与 `AppContentConfig::new(...)` 配置本地化：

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

- `languages`：语言显示名与语言代码。
- `ui_locale_path`：UI 多语言表单文件路径。
- `script_locale_dir`：脚本文本按语言拆分目录（`<code>.json`）。
- `vocal_locale_dir`：语音资源本地化根目录。
- `credits`：可选 Credits 正文，支持 `@key` 本地化。

若直接使用 `AppController::new(...)`，请使用 `ui_locales_json`、`script_locale_json`、`script_default_locale_json`（而不是 `ui_locale_path`）来传递预加载本地化数据。

当 `languages` 为空时，语言查找被禁用。

## 文件格式

### UI 本地化（单文件）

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

### 脚本文本本地化（分文件）

`locales/en.json`

```json
{
  "demo.narrator.welcome": "Welcome to Reisen",
  "ui.credits.body": "[制作人员]{font-size: 24px;}\n导演：Alice\n程序：Bob"
}
```

`locales/ja.json`

```json
{
  "demo.narrator.welcome": "Reisen へようこそ"
}
```

### 脚本语音资源（目录）

- 根目录由 `vocal_locale_dir` 指定。
- 启用本地化时，语音路径解析为 `<vocal_locale_dir>/<locale>/...`。

示例目录：

```text
assets/voice/en/demo/narrator/welcome.ogg
assets/voice/ja/demo/narrator/welcome.ogg
```

## 脚本键使用方式

脚本本地化使用带 `@` 前缀的键。

- `@key.path` 按本地化键解析。
- 不带 `@` 的字符串按字面值显示。

示例：

```lisp
(say Narrator "@demo.narrator.welcome")
(say Narrator "@demo/narrator/welcome.ogg" :voice "@demo/narrator/welcome.ogg")
```

## 回退策略

### UI 文案

- 当前语言值
- 默认语言值（`languages[0]`）
- 内置默认值 `UiStrings::default()`

### 脚本文本（`@key`）

- 当前语言文件值
- 默认语言文件值
- 去掉 `@` 的 key 文本（例如 `demo.narrator.welcome`）

### Credits 文本（`credits="@key"`）

- 当前语言文件值
- 默认语言文件值
- 去掉 `@` 的 key 文本

### 脚本语音 URL（`:voice "@relative/path"`）

- 当存在当前语言时：`vocal_locale_dir/<selected_locale>/<relative/path>`
- 当前语言为空时：`vocal_locale_dir/<default_locale>/<relative/path>`
- 当 `vocal_locale_dir` 为空时：去掉 `@` 的 `relative/path`

缺失键会输出 `console.warn`。

## 运行时流程说明

- 只有在未持久化 `locale` 时才显示语言选择页。
- 在设置中切换语言会立即更新 UI 标签与游戏内文本渲染。
- 存档进度不受语言选择影响。
