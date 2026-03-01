# Script Builder

`ScriptBuilder` は Reisen の主要なスクリプト作成手段です（もう一方は S式）。

## 主なエントリ

- `script(builder => { ... })`
- `ScriptBuilder::new()`
- `builder.load_sexp(...)`

## 例

```moonbit
let builder : ScriptBuilder[Unit] = ScriptBuilder::new()
builder
..label(label(name="start"))
..say("Guide", "Welcome")
..jump_if(label(name="good"), state => state.int_var("answer") == 42)
..say("Guide", "Try again")
..label(label(name="good"))
.say("Guide", "Correct")
let script = builder.build()
```

## よく使う API

- フロー: `label` `jump` `jump_if` `jump_by` `wait` `wait_click`
- 会話: `say` `narrate` `choice` `menu` `input_text`
- 演出: `scene` `show_figure` `hide_figure` `effect` `animate`
- フック: `run_code` `wait_custom_event` `wait_custom_event_jump`
