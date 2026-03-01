# First Script

You can author your first script in either mode.

## S-expression

```lisp
(label start)
(scene bg_temple)
(say Guide "Welcome to Reisen")
(jump-if good (eq (int-var "answer") 42))
(say Guide "Try again")
(label good)
(say Guide "Correct")
```

Load with `ScriptBuilder::load_sexp` or parse via `reisen_parse_sexp_script`.

## ScriptBuilder

```moonbit
let builder : ScriptBuilder[Unit] = ScriptBuilder::new()
..scene(bg_temple)
..label(label(name="start"))
.say("Guide", "Welcome to Reisen")
let script = builder.build()
```
