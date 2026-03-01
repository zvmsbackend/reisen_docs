# 内置函数

`SexpScriptParser::new()` 默认注册一组内置函数。

## 逻辑与比较

- `(= a b)`
- `(!= a b)`
- `(not x)`
- `(and x1 x2 ...)`
- `(or x1 x2 ...)`
- `(> a b)` / `(>= a b)` / `(< a b)` / `(<= a b)`

## 数值与字符串

- `(+ x1 x2 ...)`
- `(- x)` 或 `(- x1 x2 ...)`
- `(* x1 x2 ...)`
- `(/ a b)`
- `(% a b)`
- `(concat x1 x2 ...)`

## 状态读取/写入

- `(int-var name)` / `(int-var name default)`
- `(flag name)`
- `(text-var name)` / `(text-var name default)`
- `(set-int name value)`
- `(set-flag name value)`
- `(set-text name value)`
