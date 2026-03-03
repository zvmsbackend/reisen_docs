# 本地化

Reisen 支持一套统一语言选择：同一个 `locale` 同时作用于引擎 UI 与脚本文本。

## 配置入口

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

- `languages`：显示名 + 语言代码。
- `ui_locale_path`：UI 本地化单文件。
- `script_locale_dir`：脚本文本按语言拆分文件目录。
- `vocal_locale_dir`：语音本地化目录根路径。
- `credits`：可选 Credits 文本，支持 `@key`。

## 文件格式

### UI（单文件）

`locales/ui.json`

```json
{
  "en": { "start_menu_new_game": "New Game", "menu_credits": "Credits" },
  "ja": { "start_menu_new_game": "ニューゲーム", "menu_credits": "クレジット" },
  "zh": { "start_menu_new_game": "新游戏", "menu_credits": "制作人员" }
}
```

### Script（分文件）

`locales/en.json`

```json
{
  "demo.narrator.welcome": "Welcome to Reisen",
  "ui.credits.body": "[制作人员]{font-size: 24px;}\n导演：Alice\n程序：Bob"
}
```

`locales/zh.json`

```json
{
  "demo.narrator.welcome": "欢迎来到 Reisen"
}
```

### Script 语音（目录）

- 根目录来自 `vocal_locale_dir`。
- 启用本地化时，语音路径按 `<vocal_locale_dir>/<locale>/...` 解析。

示例目录：

```text
assets/voice/en/demo/narrator/welcome.ogg
assets/voice/zh/demo/narrator/welcome.ogg
```

## 脚本键约定

- `@key.path`：按本地化键查找。
- 非 `@` 字符串：按字面文本显示。

示例：

```lisp
(say Narrator "@demo.narrator.welcome")
(say Narrator "@demo/narrator/welcome.ogg" :voice "@demo/narrator/welcome.ogg")
```

## 回退策略

- UI：选中语言 -> 默认语言（`languages[0]`）-> `UiStrings::default()`
- Script：选中语言文件 -> 默认语言文件 -> 去掉 `@` 的 key 文本
- Script 语音：`vocal_locale_dir/<当前语言>/<相对路径>` -> `vocal_locale_dir/<默认语言>/<相对路径>` -> 去掉 `@` 的相对路径
- Credits 文本：选中语言文件 -> 默认语言文件 -> 去掉 `@` 的 key 文本

缺失键会输出 `console.warn`。
