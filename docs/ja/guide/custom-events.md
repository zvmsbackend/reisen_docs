# カスタムイベント

カスタムイベントは外部入力を待ってスクリプト進行を再開します。

```lisp
(wait-custom-event route (= payload "open"))
(wait-custom-event-jump route payload)
```

`payload` はカスタムイベント文脈で予約されたシンボルです。
