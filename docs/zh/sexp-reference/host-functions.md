# 宿主函数

`SexpScriptParser` 支持注册宿主函数，用于在表达式中接入游戏状态和业务逻辑。

## 相关 API

- `SexpScriptParser::new()`
- `parser.register_function(name, fn)`
- `reisen_parse_sexp_script(text)`
- `reisen_parse_sexp_script_with_parser(text, parser)`

## 使用示例

```lisp
(jump-if good (= (int-var "answer") 42))
(jump-by (concat "route_" (text-var "route" "default")))
(run-code (set-int "score" (+ (int-var "score") 1)))
```

`payload` 可直接用于自定义事件表达式：

```lisp
(wait-custom-event route (= payload "open"))
```
