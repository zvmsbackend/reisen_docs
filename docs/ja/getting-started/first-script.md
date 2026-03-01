# 最初のスクリプト

Reisen では S式と ScriptBuilder の2つの方式が使えます。

## S式

```lisp
(label start)
(scene bg_temple)
(say Guide "@demo.narrator.welcome")
(jump-if good (= (int-var "answer") 42))
(say Guide "Try again")
(label good)
(say Guide "Correct")
```

`@...` はローカライズキーとして扱われます。

## ScriptBuilder

```moonbit
let builder : ScriptBuilder[Unit] = ScriptBuilder::new()
builder
..scene(bg_temple)
..label(label(name="start"))
.say("Guide", "Welcome to Reisen")
let script = builder.build()
```
