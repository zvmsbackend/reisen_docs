# S-表达式格式

Reisen 支持用 S-表达式文本编写脚本，并通过 `sennenki/sexp` 解析。

## 基本形式

```lisp
(command arg1 arg2 ...)
```

一个脚本可以包含多个顶层 form。

```lisp
(label start)
(scene bg_temple)
(say Guide "Hello")
```

更多细节见：[命令](/zh/sexp-reference/commands) 与 [宿主函数](/zh/sexp-reference/host-functions)。
