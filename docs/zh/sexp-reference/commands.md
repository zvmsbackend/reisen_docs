# 命令参考

## 流程控制

```lisp
(label <name>)
(jump <label>)
(jump-if <label> <predicate-expr>)
(jump-by <selector-expr>)
(wait <milliseconds>)
(wait-click [can-skip-bool])
```

## 对话与交互

```lisp
(say <speaker> <text> [:typewriter bool] [:append bool] [:voice string])
(narrate <text>)
(intro <text>)
(choice (<text> <jump-label> [:id <id>]) ...)
(menu <speaker> <prompt> (<text> <jump-label> [:id <id>]) ...)
(input-text <var-name> <prompt>)
```

## 演出与媒体

```lisp
(scene <background-id>)
(show-figure <figure-id> (left|center|right|custom <x> <y>))
(hide-figure <figure-id>)

(play-music <id> [loop-bool])
(stop-music)
(play-sfx <id> [blocking-bool])
(play-video <url> [can-skip-bool])
```

## 事件与钩子

```lisp
(run-code <expr>)
(wait-custom-event <event-name> <predicate-expr>)
(wait-custom-event-jump <event-name> <selector-expr>)
```

`payload` 在 custom-event 表达式中是保留符号。

语音本地化说明：

- `:voice "@relative/path"` 会解析为 `vocal_locale_dir/<locale>/relative/path`。
- `vocal_locale_dir` 为空时，回退为去掉 `@` 的相对路径文本。
