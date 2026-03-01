# Built-in Functions

`SexpScriptParser::new()` registers the following built-in functions.

## Logical and comparison

- `(= a b)` strict equality
- `(!= a b)` strict inequality
- `(not x)` boolean negation
- `(and x1 x2 ...)` true if all args are truthy
- `(or x1 x2 ...)` true if any arg is truthy
- `(> a b)`
- `(>= a b)`
- `(< a b)`
- `(<= a b)`

**Attention: `and` and `or` eagerly evaluates their arguments.**

## Numeric and string

- `(+ x1 x2 ...)` numeric sum (double)
- `(- x)` unary negate
- `(- x1 x2 ...)` left fold subtraction
- `(* x1 x2 ...)` multiplication
- `(/ a b)` division (`undefined` when divisor is `0`)
- `(% a b)` integer remainder (`undefined` when divisor is `0`)
- `(concat x1 x2 ...)` string concatenation

## State access

- `(int-var name)`
- `(int-var name default)`
- `(flag name)`
- `(text-var name)`
- `(text-var name default)`

## State mutation

- `(set-int name value)`
- `(set-flag name value)`
- `(set-text name value)`

These return `true` on success.

## Conversion behavior

Built-ins internally convert values using parser rules:

- to bool: `false`, `0`, `0.0`, `""`, `"false"`, `"0"` => false
- to int/double: parses numbers from number/string/bool forms
- to string: string form of primitive values

## Arity behavior

- Wrong arity for fixed-arity functions typically returns `undefined`.
- Variadic forms (`and`, `or`, `+`, `concat`) accept zero or more args.
- `(*)` with zero args returns `undefined`.
- `(-)` with zero args returns `undefined`.

## Examples

```lisp
(jump-if ok (and (> (int-var "score") 10) (flag "chapter_done")))

(run-code (set-int "score" (+ (int-var "score") 1)))

(say Guide (concat "Hello, " (text-var "name" "Guest")))
```
