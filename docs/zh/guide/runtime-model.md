# 运行时模型

脚本会被编译为指令序列，运行时逐条消费并产出事件。

常见指令类别：

- 流程控制：`label`、`jump`、`jump-if`、`jump-by`
- 对话交互：`say`、`intro`、`choice`、`input-text`
- 画面演出：`scene`、`show-figure`、`animate`、`effect`
- 音视频：`play-music`、`play-sfx`、`play-video`
- 钩子：`run-code`、`wait-custom-event`

`GameState[T]` 承载状态，运行时和宿主函数都可访问它。
