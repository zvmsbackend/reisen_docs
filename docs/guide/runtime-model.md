# Runtime Model

Scripts compile to instruction lists. The runtime consumes instructions and emits events.

Typical instruction categories:

- Flow control (`label`, `jump`, `jump-if`)
- Dialog (`say`, `intro`, `choice`, `input-text`)
- Presentation (`scene`, `show-figure`, `animate`, `effect`)
- Audio/video (`play-music`, `play-sfx`, `play-video`)
- Hooks (`run-code`, custom-event waits)

State is carried by `GameState[T]` and read/written by instructions and host functions.
