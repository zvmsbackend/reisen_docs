# Script Builder

`ScriptBuilder` 与 S-表达式是 Reisen 的两种主要脚本方式。

它提供了流程控制、对话、演出、音视频和运行时钩子的类型化 API。

## 核心入口

- `script(builder => { ... })`
- `ScriptBuilder::new()`
- `builder.load_sexp(...)`

## 示例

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

## 常用 API

- 流程：`label`、`jump`、`jump_if`、`jump_by`、`wait`、`wait_click`
- 对话：`say`、`narrate`、`choice`、`menu`、`input_text`
- 演出：`scene`、`show_figure`、`hide_figure`、`effect`、`animate`
- 钩子：`run_code`、`wait_custom_event`、`wait_custom_event_jump`

## 何时使用

- 脚本由程序动态拼装时，优先用 `ScriptBuilder`。
- 文本内容由策划/脚本作者直接维护时，优先用 S-表达式。
- 可混用：通过 `load_sexp` 把文本片段插入 builder 流程。
