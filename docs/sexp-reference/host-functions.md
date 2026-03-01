# Host Functions

`SexpScriptParser` supports function registration so scripts can evaluate custom logic.

## Register

```moonbit
let parser = SexpScriptParser::new()
parser.register_function("int-var", host_int_var)
parser.register_function("eq", host_eq)
```

## Use in script

```lisp
(jump-if good (eq (int-var "answer") 42))
(run-code (set-int "score" 7))
```

## Notes

- No dedicated payload helpers are required.
- `payload` is a reserved symbol used directly where payload is available.
- Built-in functions can be overridden by `register_function` with the same name.
