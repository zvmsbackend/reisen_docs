# AppController 配置

`AppController::new(...)` 是菜单流转、设置、画廊与游戏内运行时切换的核心入口。

## 构造示例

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

## 常用参数

- `script_factory`：异步脚本工厂。
- `new_state`：新游戏状态构造器。
- `ui_root_id`：UI 根节点 DOM id。
- `assets`：资源仓库，启动时用于脚本资源校验。
- `ui_click_sfx_url`：可选 UI 点击音效 URL（菜单/设置/画廊/游戏内按钮）。
- `credits`：可选制作人员文本（`String`）。

## 本地化参数

- `languages`：语言列表（显示名 + 代码）。
- `ui_locale_path`：UI 多语言单文件路径。
- `script_locale_dir`：脚本文本多语言目录（`<code>.json`）。
- `vocal_locale_dir`：语音本地化目录根路径。
- `credits_background`：Credits 页面背景资源 id。
- `credits` 支持 `@key`，按脚本文本同样回退（当前语言 -> 默认语言 -> 去掉 `@` 的 key 文本）。
- Credits 按钮文案使用 UI 单键 `menu_credits`。
- 默认语言为 `languages` 的第一项。

## 生命周期要点

- 初始阶段默认 `StartGate`。
- 如 `languages` 非空且未保存语言，会先进入语言选择。
- `tick(elapsed_ms)` 驱动状态机与运行时。
- `submit_custom_event(name, payload)` 仅在 `InGame` 阶段有效。
