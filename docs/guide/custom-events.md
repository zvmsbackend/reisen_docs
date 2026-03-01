# Custom Events

Custom events pause script progression until external input arrives.

```lisp
(wait-custom-event route (eq payload "open"))
(wait-custom-event-jump route payload)
```

`payload` is a reserved symbol in custom-event predicate/selector evaluation.

- In `wait-custom-event`, expression result is treated as a boolean.
- In `wait-custom-event-jump`, expression result is converted to label text.
