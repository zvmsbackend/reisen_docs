# Built-in Functions

`SexpScriptParser::new()` registers the following built-in functions.

## Logical and comparison

- `(eq a b)` strict equality
- `(neq a b)` strict inequality
- `(not x)` boolean negation
- `(and x1 x2 ...)` true if all args are truthy
- `(or x1 x2 ...)` true if any arg is truthy
- `(gt a b)`
- `(gte a b)`
- `(lt a b)`
- `(lte a b)`

**Attention: `and` and `or` eagerly evaluates their arguments.**

## Numeric and string

- `(add x1 x2 ...)` numeric sum (double)
- `(sub x)` unary negate
- `(sub x1 x2 ...)` left fold subtraction
- `(mul x1 x2 ...)` multiplication
- `(div a b)` division (`undefined` when divisor is `0`)
- `(mod a b)` integer remainder (`undefined` when divisor is `0`)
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
- Variadic forms (`and`, `or`, `add`, `concat`) accept zero or more args.
- `mul()` with zero args returns `undefined`.
- `sub()` with zero args returns `undefined`.

## Examples

```lisp
(jump-if ok (and (gt (int-var "score") 10) (flag "chapter_done")))

(run-code (set-int "score" (add (int-var "score") 1)))

(say Guide (concat "Hello, " (text-var "name" "Guest")))
```
