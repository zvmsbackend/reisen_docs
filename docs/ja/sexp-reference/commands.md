# コマンド

## フロー制御

```lisp
(label <name>)
(jump <label>)
(jump-if <label> <predicate-expr>)
(jump-by <selector-expr>)
(wait <milliseconds>)
(wait-click [can-skip-bool])
```

ボイスローカライズ:

- `:voice "@key.path"` は `locales/<code>-vocal.json` から解決されます。
- 見つからない場合は既定の `-vocal` ファイル、その後 `@` を外したキーへフォールバックします。

## 会話と選択

```lisp
(say <speaker> <text> [:typewriter bool] [:append bool] [:voice string])
(narrate <text>)
(intro <text>)
(choice (<text> <jump-label> [:id <id>]) ...)
(menu <speaker> <prompt> (<text> <jump-label> [:id <id>]) ...)
(input-text <var-name> <prompt>)
```

## イベントとフック

```lisp
(run-code <expr>)
(wait-custom-event <event-name> <predicate-expr>)
(wait-custom-event-jump <event-name> <selector-expr>)
```
