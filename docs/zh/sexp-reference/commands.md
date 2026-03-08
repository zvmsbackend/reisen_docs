# 命令参考

## 流程控制

```lisp
(label <name>)
(jump <label>)
(jump-if <label> <predicate-expr>)
(branch <then-label> <else-label> <predicate-expr>)
(jump-by <selector-expr>)
(wait <milliseconds>)
(wait-click [can-skip-bool])
```

## 对话与交互

```lisp
(say <speaker> <text> [:typewriter bool] [:append bool] [:voice string])
(say-many <speaker> (<text> ...) [:typewriter bool] [:append bool] [:voice string])
(narrate <text>)
(intro <text>)
(choice (<text> <jump-label> [:id <id>]) ...)
(menu <speaker> <prompt> (<text> <jump-label> [:id <id>]) ...)
(input-text <var-name> <prompt>)
```

## 演出与媒体

```lisp
(scene <background-id>)
(show-figure <figure-id> (left|center|right|custom <x> <y>)
  [:kind pixi|dom] [:layer <int>] [:interactive bool]
  [:opacity <double>] [:scale <double>] [:rotation <double>]
  [:blur <double>] [:brightness <double>] [:contrast <double>]
  [:saturation <double>] [:gamma <double>]
  [:color-r <double>|:color-red <double>]
  [:color-g <double>|:color-green <double>]
  [:color-b <double>|:color-blue <double>])
(hide-figure <figure-id>)
(set-figure-interactive <figure-id> <bool>)

(play-music <id> [loop-bool])
(stop-music)
(play-sfx <id> [blocking-bool])
(play-video <url> [can-skip-bool])

(effect <target-id> <effect-id>
  (<param-key> <value>) ...
  [:phase pre|post]
  [:duration <milliseconds>]
  [:easing linear|ease-in|ease-out|ease-in-out]
  [:blocking bool])

(animate <target-id> <prop> <duration-ms> [from] <to>
  [:kind pixi|dom]
  [:easing linear|ease-in|ease-out|ease-in-out]
  [:blocking bool]
  [:anchor (<x> <y>)])

(animate-group <target-id>
  [:kind pixi|dom]
  (<prop> <duration-ms> [from] <to> [:easing ...] [:blocking bool] [:anchor (<x> <y>)])
  ...)

(mixed-group <target-id>
  [:kind pixi|dom]
  (<prop> <duration-ms> [from] <to> [:easing ...] [:blocking bool] [:anchor (<x> <y>)])
  (effect <effect-id> (<param-key> <value>) ... [:phase ...] [:duration ...] [:easing ...] [:blocking bool])
  ...)
```

说明：

- `animate` / `animate-group` 支持属性：`opacity`、`position`、`scale`、`rotation`、`blur`、`brightness`、`contrast`、`saturation`、`gamma`、`color-red`、`color-green`、`color-blue`。
- `from` 可省略；省略时从当前值开始动画。
- `:anchor` 仅用于缩放（`scale`），缺省或非法时使用中心点。
- `:kind` 省略时默认为 `pixi`。
- `animate-group` 只支持动画步骤；`mixed-group` 支持动画与 effect 步骤混排。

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
