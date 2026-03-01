# Script Builder

`ScriptBuilder` is one of two primary ways to construct scripts.

It gives you typed operations for flow, dialog, presentation, and runtime hooks.

## Example

```moonbit
let builder : ScriptBuilder[Unit] = ScriptBuilder::new()
builder
..label(label(name="start"))
..scene(ShowBackground("bg_temple"))
..say("Guide", "Welcome")
..jump_if(label(name="good"), state => state.int_var("answer") == 42)
..say("Guide", "Try again")
..label(label(name="good"))
.say("Guide", "Correct")
let script = builder.build()
```

## Usage guidance

- Use `ScriptBuilder` when script logic is generated or assembled in code.
- Use S-expressions when script text is authored or edited as data.
- Mix both by using `builder.load_sexp(...)` for specific sections.
