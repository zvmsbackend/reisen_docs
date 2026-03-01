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
  render_sync~,
)
```

- `languages`：显示名 + 语言代码。
- `ui_locale_path`：UI 本地化单文件。
- `script_locale_dir`：脚本文本按语言拆分文件目录。

## 文件格式

### UI（单文件）

`locales/ui.json`

```json
{
  "en": { "start_menu_new_game": "New Game" },
  "ja": { "start_menu_new_game": "ニューゲーム" },
  "zh": { "start_menu_new_game": "新游戏" }
}
```

### Script（分文件）

`locales/en.json`

```json
{
  "demo.narrator.welcome": "Welcome to Reisen"
}
```

`locales/zh.json`

```json
{
  "demo.narrator.welcome": "欢迎来到 Reisen"
}
```

### Script 语音（分文件）

`locales/en-vocal.json`

```json
{
  "demo.narrator.welcome": "assets/voice/en/welcome.ogg"
}
```

`locales/zh-vocal.json`

```json
{
  "demo.narrator.welcome": "assets/voice/zh/welcome.ogg"
}
```

## 脚本键约定

- `@key.path`：按本地化键查找。
- 非 `@` 字符串：按字面文本显示。

示例：

```lisp
(say Narrator "@demo.narrator.welcome")
(say Narrator "@demo.narrator.welcome" :voice "@demo.narrator.welcome")
```

## 回退策略

- UI：选中语言 -> 默认语言（`languages[0]`）-> `UiStrings::default()`
- Script：选中语言文件 -> 默认语言文件 -> 去掉 `@` 的 key 文本
- Script 语音：选中 `-vocal` 文件 -> 默认 `-vocal` 文件 -> 去掉 `@` 的 key 文本

缺失键会输出 `console.warn`。
