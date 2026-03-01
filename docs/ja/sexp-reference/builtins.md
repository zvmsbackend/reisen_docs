# 組み込み関数

`SexpScriptParser::new()` は以下の関数を登録します。

- 比較: `(= a b)` `(!= a b)` `(> a b)` `(>= a b)` `(< a b)` `(<= a b)`
- 論理: `(not x)` `(and x1 x2 ...)` `(or x1 x2 ...)`
- 演算: `(+ ...)` `(- ...)` `(* ...)` `(/ ...)` `(% ...)`
- 文字列: `(concat ... )`
- 状態: `(int-var ...)` `(flag ...)` `(text-var ...)`
- 更新: `(set-int ...)` `(set-flag ...)` `(set-text ...)`
