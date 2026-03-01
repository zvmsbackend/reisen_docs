# 自定义事件

自定义事件用于暂停脚本推进，等待外部输入后再恢复。

```lisp
(wait-custom-event route (= payload "open"))
(wait-custom-event-jump route payload)
```

- `payload` 是自定义事件上下文中的保留符号。
- `wait-custom-event` 期望表达式返回布尔值。
- `wait-custom-event-jump` 期望表达式返回标签名字符串。
