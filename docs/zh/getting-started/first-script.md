# 第一个脚本

你可以用两种方式编写脚本：S-表达式和 ScriptBuilder。

## S-表达式

```lisp
(label start)
(scene bg_temple)
(say Guide "@demo.narrator.welcome")
(jump-if good (= (int-var "answer") 42))
(say Guide "Try again")
(label good)
(say Guide "Correct")
```

`@...` 前缀会被当作本地化键（启用脚本本地化时）。

## ScriptBuilder

```moonbit
let builder : ScriptBuilder[Unit] = ScriptBuilder::new()
builder
..scene(bg_temple)
..label(label(name="start"))
.say("Guide", "Welcome to Reisen")
let script = builder.build()
```
