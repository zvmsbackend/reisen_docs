# Commands

This page documents command forms lowered by the S-expression parser.

## Flow control

```lisp
(label <name>)
(jump <label>)
(jump-if <label> <predicate-expr>)
(jump-by <selector-expr>)
(wait <milliseconds>)
(wait-click [can-skip-bool])
```

Notes:

- `wait-click` defaults to `true` when omitted or invalid.
- `jump-if` predicate uses expression evaluation (host/builtin functions).
- `jump-by` selector evaluates to a label string.

## Dialog and choice

```lisp
(say <speaker> <text> [:typewriter bool] [:append bool] [:voice string])
(narrate <text>)
(intro <text>)
(choice (<text> <jump-label> [:id <id>]) ...)
(menu <speaker> <prompt> (<text> <jump-label> [:id <id>]) ...)
(input-text <var-name> <prompt>)
(show-text-box)
(hide-text-box)
(show-avatar <url>)
(hide-avatar)
```

`choice` and `menu` options use list items where `:id` is optional.

Voice localization note:

- `:voice "@relative/path"` resolves to `vocal_locale_dir/<locale>/relative/path`.
- If `vocal_locale_dir` is empty, it falls back to stripped `relative/path` text.

## Scene and figures

```lisp
(scene <background-id>)
(show-figure <figure-id> (left))
(show-figure <figure-id> (center))
(show-figure <figure-id> (right))
(show-figure <figure-id> (custom <x> <y>))
(hide-figure <figure-id>)
```

Position fallback behavior:

- Unknown position form defaults to `center`.
- `(custom ...)` with missing/invalid coordinates defaults coordinates to `0.0`.

## Audio, video, Live2D

```lisp
(play-music <id> [loop-bool])
(stop-music)
(play-sfx <id> [blocking-bool])
(play-video <url> [can-skip-bool])

(play-live2d-motion <figure-id> <group> [index-int])
(set-live2d-expression <figure-id> [expr-id])
```

Defaults:

- `play-music` default loop: `false`
- `play-sfx` default blocking: `false`
- `play-video` default can-skip: `false`

## Effects and animation

```lisp
(effect <target-id> <effect-id> (<param-key> <value>) ...)

(animate <target-id> <prop> <duration-ms> <from> <to>)
```

Current `animate` behavior:

- `prop` of `opacity` uses explicit from/to.
- Other `prop` values currently lower to opacity-style animation with `to` value.

## Events and hooks

```lisp
(run-code <expr>)

(wait-custom-event <event-name> <predicate-expr>)
(wait-custom-event-jump <event-name> <selector-expr>)
```

Custom event semantics:

- `wait-custom-event` resumes when predicate evaluates to `true`.
- `wait-custom-event-jump` evaluates selector to a string label.
- `payload` is a reserved symbol in these two command contexts.

## Miscellaneous

```lisp
(unlock-cg <gallery-image-id>)
```

## Complete quick example

```lisp
(label start)
(scene bg_temple)
(play-music bgm_theme #t)
(say Miko "Welcome")
(choice ("Go left" left_path :id left) ("Go right" right_path :id right))
(label left_path)
(say Miko "Left route")
(jump end)
(label right_path)
(say Miko "Right route")
(label end)
(wait-click)
```
