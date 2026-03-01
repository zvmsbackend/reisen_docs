# ホスト関数

`SexpScriptParser` ではホスト関数を登録して式評価を拡張できます。

- `SexpScriptParser::new()`
- `register_function(name, fn)`
- `reisen_parse_sexp_script(...)`

例:

```lisp
(jump-if good (= (int-var "answer") 42))
(jump-by (concat "route_" (text-var "route" "default")))
```
