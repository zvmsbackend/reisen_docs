# AppController 配置

`AppController::new(...)` 是菜单流转、设置、画廊与游戏内运行时切换的低层集成入口。

## 构造参数形态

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

## 必填参数

- `script_factory`：脚本工厂。js 目标为 `async () -> Script[T]`；native 目标为 `() -> Script[T]`。
- `new_state`：用于新游戏/回放上下文的初始 `GameState[T]` 构造器。
- `ui_port_factory`：用于创建运行时 UI 端口。
- `assets`：用于脚本资源校验的 `AssetStore`。
- `menu_factory`：用于创建开始/设置/画廊/Credits/加载菜单。

## 存档与自动存档

- `save_namespace`：存档/设置持久化命名空间；建议每个游戏独立命名空间。
- `autosave_slot`：自动存档槽前缀；设为 `""` 可关闭自动存档写入。
- `autosave_title`：写入自动存档时使用的可选标题。

## 菜单与视觉配置

- `menu_background`：开始菜单背景资源 id。
- `settings_background`：设置页面背景资源 id。
- `gallery_background`：画廊页面背景资源 id。
- `credits_background`：Credits 页面背景资源 id。
- `start_logo_urls`：进入菜单前的 logo 序列；空数组表示跳过。
- `start_logo_duration_ms`：每张 logo 显示时长（毫秒）。
- `credits`：可选 Credits 文本（`String?`）。

## 本地化配置

- `languages`：`(显示名, 语言代码)` 列表。
- `ui_locales_json`：预加载的 UI 多语言 JSON 载荷。
- `script_locale_json`：当前语言脚本文本 JSON 载荷。
- `script_default_locale_json`：默认语言脚本文本 JSON 载荷。
- `script_locale_dir`：脚本文本多语言目录（`<code>.json`）。
- `vocal_locale_dir`：语音本地化根目录。
- `credits` 支持 `@key`，并按脚本文本同样顺序回退（当前语言 -> 默认语言 -> 去掉 `@` 的 key）。
- Credits 入口文案使用统一 UI key：`menu_credits`。
- 默认语言为 `languages` 第一项。
- 当 `languages` 为空时，关闭本地化查找。
- 当未持久化语言时，启动会先进入语言选择。
- `ui_locale_path` 不是 `AppController::new` 的参数，它属于应用循环/Facade 启动参数（`run_browser_app_loop`、`run_native_app_loop` 或 facade 配置）。

## 音频配置

- `menu_music`：菜单阶段可选 `Music` 资源。
- `ui_click_sfx_url`：菜单/设置/画廊/游戏内按钮使用的可选 UI 点击音效 URL。
- `menu_music_loop`：菜单音乐是否循环。

## Hook

- `render_sync`：用于运行时表现层同步的渲染桥接 Hook。
- `event_hook`：接收运行时事件（`MusicPlayed`、`SfxPlayed`、`Said` 等）。

## 回放配置

- `gallery_replay_state_factories`：可选的回放状态工厂映射。
- 若回放 key 找不到对应工厂，则回退到 `new_state`。

## 运行时生命周期

- 初始阶段为 `StartGate`。
- `tick(elapsed_ms)` 驱动阶段切换与活动运行时。
- `submit_custom_event(name, payload)` 仅在 `InGame` 阶段转发事件。
- `run_browser_app_loop(app, ui_locale_path="...", script_locale_dir="...")` 是标准浏览器主循环集成入口。

## App Facade（最新）

对于新的集成场景，建议优先使用 App Facade 层，而不是直接手工拼装 `AppController::new(...)`。

- `run_browser_game(...)`（`app_web_facade`）：一站式浏览器启动，内置 Web 资源、DOM UI、DOM 菜单、Pixi 渲染 Hook 与主循环。
- `run_native_game(...)`（`app_native_facade`）：一站式原生启动，内置 Selene 资源/音频/UI/菜单、presenter 渲染 Hook 与原生循环配置。
- `AppRuntimePorts::new(...)`（`app`）：封装运行时端口（`ui_port_factory`、`menu_factory`、`assets`、`audio`、渲染 hooks、idle render）。
- `AppContentConfig::new(...)`（`app`）：集中配置内容与产品层参数（存档命名空间、菜单/媒体、本地化、logo、credits）。
- `create_app_controller(...)`（`app`）：用 `ports + config` 构建 `AppController`，同时保留高级扩展点（`save_store`、回放工厂）。

推荐分层：

- 应用启动优先用 `run_browser_game` / `run_native_game`。
- 需要自定义宿主集成但又希望保留稳定组装面时，使用 `create_app_controller` + `AppRuntimePorts`。
- 仅在底层调试或迁移阶段，再直接使用 `AppController::new(...)`。

## Selene backend（experimental）

Selene backend 路径当前处于 **experimental** 阶段。

- 目标场景：用于原生/后端集成与非 DOM 运行路径迭代。
- 当前动画范围：scene/presenter 动画可用；UI 覆盖层支持面板与选项的淡入淡出过渡。
- 当前限制：实验阶段暂不包含 video 与 Live2D 的原生后端支持。
- 稳定性说明：在 Selene backend 能力持续加固期间，相关 API 形态与行为仍可能调整。

## 最小配置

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

## 实用预设

- **轻量原型**：保留存档/菜单媒体默认值，仅填写必填参数与 `render_sync`。
- **正式 VN**：显式配置 `save_namespace`、菜单背景、菜单音乐、logo 序列与 `event_hook` 监测。
- **回放驱动型游戏**：提供 `gallery_replay_state_factories`，按画廊条目定制回放初始状态。
