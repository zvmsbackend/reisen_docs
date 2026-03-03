# Script Builder

`ScriptBuilder` 是 Reisen 的两种主要脚本编写方式之一（另一种是 S-表达式脚本文本）。

它提供了面向流程控制、对话、演出、音视频与运行时钩子的类型化 API。

## 核心入口

- `script(builder => { ... })`：简洁 DSL 风格构建。
- `ScriptBuilder::new()` + 显式方法调用：适合程序化拼装。
- `builder.load_sexp(...)`：把文本编写的 S-表达式片段混入 Builder 脚本。

## 最小示例

```moonbit
let builder : ScriptBuilder[Unit] = ScriptBuilder::new()
builder
..label(label(name="start"))
..scene(bg_temple)
..say("Guide", "Welcome")
..jump_if(label(name="good"), state => state.int_var("answer") == 42)
..say("Guide", "Try again")
..label(label(name="good"))
.say("Guide", "Correct")
let script = builder.build()
```

## API 参考

### 流程控制

- `label(label)`
- `jump(label)`
- `jump_if(label, predicate)`
- `jump_by(selector)`
- `branch(then_label, else_label, predicate)`
- `wait(ms)`
- `wait_click(can_skip? = true)`
- `wait_custom_event(name, predicate)`
- `wait_custom_event_jump(name, selector)`

### 对话与交互

- `intro(text)`
- `say(speaker, text, typewriter? = true, append? = false, voice? = "", proceed_on_done? = false)`
- `narrate(text, typewriter? = true, append? = false, voice? = "", proceed_on_done? = false)`
- `say_many(speaker, texts, ...)`
- `menu(speaker, prompt, options)`
- `choice(options)`
- `input_text(variable_name, prompt)`
- `show_text_box()` / `hide_text_box()`
- `show_avatar(url)` / `hide_avatar()`

相关辅助：

- `option(text, jump, id?)`

### 场景与角色演出

- `scene(background, scalars?)`
- `show_figure(figure, placement, interactive? = false)`
- `show_figure_at(figure, pos, layer? = 0, scalars? = ScalarState::default(), interactive? = false)`
- `hide_figure(figure)`
- `set_figure_interactive(dom_figure, interactive)`

位置辅助：

- `place_left(layer?, scalars?)`
- `place_center(layer?, scalars?)`
- `place_right(layer?, scalars?)`
- `place_custom(x, y, layer?, scalars?)`

### 音频、视频、Live2D

- `play_music(music, should_loop)`
- `stop_music()`
- `play_sfx(sfx, blocking? = false)`
- `play_video(url, can_skip? = false)`
- `play_live2d_motion(figure, group, index?)`
- `set_live2d_expression(figure, id?)`

### 特效与动画

- `effect(target, effect_spec)`
- `effect_with(target, effect, params, phase?, duration_ms?, easing?, blocking?)`
- `animate(target, spec)`
- `animate_opacity(...)`
- `animate_position(...)`
- `animate_scale(...)`
- `animate_rotation(...)`
- `animate_blur(...)`
- `animate_brightness(...)`
- `animate_contrast(...)`
- `animate_saturation(...)`
- `animate_gamma(...)`
- `animate_color_red(...)`
- `animate_color_green(...)`
- `animate_color_blue(...)`

动画规格辅助：

- `anim_opacity(...)`
- `anim_position(...)`
- `anim_scale(...)`
- `anim_rotation(...)`
- `anim_blur(...)`
- `anim_brightness(...)`
- `anim_contrast(...)`
- `anim_saturation(...)`
- `anim_gamma(...)`
- `anim_color_red(...)`
- `anim_color_green(...)`
- `anim_color_blue(...)`

### 钩子与组合

- `run_code(hook)`
- `apply(f)`：复用 Builder 片段
- `load_sexp(text)`：解析并追加 S-表达式脚本片段
- `build()`：产出 `Script[T]`

## 混合编写模式

```moonbit
let script : Script[Unit] = script(builder => {
  builder
  ..label(label(name="start"))
  ..say("Guide", "This part is built programmatically.")
  ..load_sexp("(say Guide \"This part is parsed from sexp text.\")")
  .wait_click()
})
```

## 计算跳转目标

`jump_by` 可以根据运行时状态选择目标标签。

```moonbit
let script : Script[Unit] = script(builder => {
  builder
  ..jump_by(state => {
    if state.int_var("route") == 1 {
      label(name="left")
    } else {
      label(name="right")
    }
  })
  ..label(label(name="left"))
  ..say("Guide", "Left path")
  ..label(label(name="right"))
  .say("Guide", "Right path")
})
```

## 建议与模式

- 当脚本结构来自游戏逻辑/生成器时，优先使用 `ScriptBuilder`。
- 当脚本文本由内容作者直接维护时，优先使用 S-表达式。
- 把公共片段抽成接受 `ScriptBuilder[T]` 的函数，并通过 `builder.apply(...)` 复用。
- 为了可维护性与未来兼容性，优先使用 Builder 方法而非直接操作 `instructions`。
