# Script Builder

`ScriptBuilder` is one of the two primary script authoring modes in Reisen (the other is S-expression script text).

It provides typed APIs for flow control, dialog, presentation, audio/video, and runtime hooks.

## Core entry points

- `script(builder => { ... })` for concise DSL-style construction.
- `ScriptBuilder::new()` + explicit method calls for programmatic composition.
- `builder.load_sexp(...)` to mix text-authored S-expression fragments into builder-authored scripts.

## Minimal example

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

## API reference

### Flow control

- `label(label)`
- `jump(label)`
- `jump_if(label, predicate)`
- `jump_by(selector)`
- `branch(then_label, else_label, predicate)`
- `wait(ms)`
- `wait_click(can_skip? = true)`
- `wait_custom_event(name, predicate)`
- `wait_custom_event_jump(name, selector)`

### Dialog and interaction

- `intro(text)`
- `say(speaker, text, typewriter? = true, append? = false, voice? = "", proceed_on_done? = false)`
- `narrate(text, typewriter? = true, append? = false, voice? = "", proceed_on_done? = false)`
- `say_many(speaker, texts, ...)`
- `menu(speaker, prompt, options)`
- `choice(options)`
- `input_text(variable_name, prompt)`
- `show_text_box()` / `hide_text_box()`
- `show_avatar(url)` / `hide_avatar()`

Related helpers:

- `option(text, jump, id?)`

### Scene and figure presentation

- `scene(background, scalars?)`
- `show_figure(figure, placement, interactive? = false)`
- `show_figure_at(figure, pos, layer? = 0, scalars? = ScalarState::default(), interactive? = false)`
- `hide_figure(figure)`
- `set_figure_interactive(dom_figure, interactive)`

Placement helpers:

- `place_left(layer?, scalars?)`
- `place_center(layer?, scalars?)`
- `place_right(layer?, scalars?)`
- `place_custom(x, y, layer?, scalars?)`

### Audio, video, Live2D

- `play_music(music, should_loop)`
- `stop_music()`
- `play_sfx(sfx, blocking? = false)`
- `play_video(url, can_skip? = false)`
- `play_live2d_motion(figure, group, index?)`
- `set_live2d_expression(figure, id?)`

### Effects and animation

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

Animation spec helpers:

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

### Hooks and composition

- `run_code(hook)`
- `apply(f)` for reusable builder fragments
- `load_sexp(text)` to parse and append S-expression script forms
- `build()` to produce `Script[T]`

## Mixed-mode authoring

```moonbit
let script : Script[Unit] = script(builder => {
  builder
  ..label(label(name="start"))
  ..say("Guide", "This part is built programmatically.")
  ..load_sexp("(say Guide \"This part is parsed from sexp text.\")")
  .wait_click()
})
```

## Computed jump targets

`jump_by` selects the destination label from runtime state.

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

## Guidance and patterns

- Use `ScriptBuilder` when script structure is assembled from game logic or generators.
- Use S-expression scripts when script text is managed as authored content.
- Keep shared fragments in functions that accept a `ScriptBuilder[T]` and call `builder.apply(...)`.
- Prefer builder methods over direct `instructions` mutation for maintainability and future compatibility.
