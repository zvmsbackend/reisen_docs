# Commands

Common commands:

- Flow: `label`, `jump`, `jump-if`, `wait`, `wait-click`
- Dialog: `say`, `narrate`, `intro`, `choice`, `menu`, `input-text`
- Scene: `scene`, `show-figure`, `hide-figure`
- Audio/video: `play-music`, `stop-music`, `play-sfx`, `play-video`
- Live2D: `play-live2d-motion`, `set-live2d-expression`
- Effects: `effect`, `animate`
- Events/hooks: `wait-custom-event`, `wait-custom-event-jump`, `run-code`

Example:

```lisp
(scene bg_temple)
(show-figure miko (left))
(say Miko "Hello")
(choice ("Go left" left_path) ("Go right" right_path))
```
