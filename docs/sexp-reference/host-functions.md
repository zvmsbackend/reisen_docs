# Host Functions

`SexpScriptParser` supports function registration so scripts can evaluate custom logic.

## Parser APIs

- `SexpScriptParser::new()` creates parser with built-in functions pre-registered.
- `parser.register_function(name, fn)` adds or overrides a function.
- `reisen_parse_sexp_script(text)` parses with default parser.
- `reisen_parse_sexp_script_with_parser(text, parser)` parses with custom parser setup.

## Register custom functions

```moonbit
let parser = SexpScriptParser::new()
parser.register_function("my-check", (state, args) => {
  // return @js.Value
  @js.Cast::from(true)
})
```

Function signature:

```moonbit
type SexpHostFunction[T] = (@state.GameState[T], ArrayView[@js.Value]) -> @js.Value
```

## Use in script expressions

```lisp
(jump-if good (eq (int-var "answer") 42))
(jump-by (concat "route_" (text-var "route" "default")))
(run-code (set-int "score" 7))
```

Expressions are evaluated recursively.

- Literal S-expressions become JS values.
- List forms are treated as function calls.
- Unknown function names evaluate to `undefined`.

## Built-in functions

Built-ins are available by default and can be overridden with `register_function`.

- Logical/comparison: `eq`, `neq`, `not`, `and`, `or`, `gt`, `gte`, `lt`, `lte`
- Numeric/string helpers: `add`, `sub`, `mul`, `div`, `mod`, `concat`
- State reads: `int-var`, `flag`, `text-var`
- State writes: `set-int`, `set-flag`, `set-text`

See [Built-ins](/sexp-reference/builtins) for details and examples.

## Payload keyword

- No dedicated payload helper functions are required.
- `payload` is a reserved symbol used directly where payload is available.
- Payload is available in:
  - `wait-custom-event` predicate expression
  - `wait-custom-event-jump` selector expression
- Outside those contexts, `payload` is treated as a regular symbol value.

Example:

```lisp
(wait-custom-event route (eq payload "open"))
(wait-custom-event-jump route payload)
```

## Override behavior

`register_function` writes into the parser function map by name. Registering an existing built-in name replaces the previous implementation for that parser instance.
