# First Script

You can author your first script in either mode.

## S-expression

```lisp
(label start)
(scene bg_temple)
(say Guide "@demo.narrator.welcome")
(jump-if good (= (int-var "answer") 42))
(say Guide "Try again")
(label good)
(say Guide "Correct")
```

`@...` strings are treated as localization keys when script locale files are configured.

Load with `ScriptBuilder::load_sexp` or parse via `reisen_parse_sexp_script`.

## ScriptBuilder

```moonbit
let builder : ScriptBuilder[Unit] = ScriptBuilder::new()
..scene(bg_temple)
..label(label(name="start"))
.say("Guide", "Welcome to Reisen")
let script = builder.build()
```
