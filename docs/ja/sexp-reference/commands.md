# コマンド

## フロー制御

```lisp
(label <name>)
(jump <label>)
(jump-if <label> <predicate-expr>)
(branch <then-label> <else-label> <predicate-expr>)
(jump-by <selector-expr>)
(wait <milliseconds>)
(wait-click [can-skip-bool])
```

ボイスローカライズ:

- `:voice "@relative/path"` は `vocal_locale_dir/<locale>/relative/path` に解決されます。
- `vocal_locale_dir` が空の場合は `@` を外した相対パスへフォールバックします。

## 会話と選択

```lisp
(say <speaker> <text> [:typewriter bool] [:append bool] [:voice string])
(say-many <speaker> (<text> ...) [:typewriter bool] [:append bool] [:voice string])
(narrate <text>)
(intro <text>)
(choice (<text> <jump-label> [:id <id>]) ...)
(menu <speaker> <prompt> (<text> <jump-label> [:id <id>]) ...)
(input-text <var-name> <prompt>)
```

## 演出とメディア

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

メモ:

- `animate` / `animate-group` の対応プロパティ:
  `opacity`, `position`, `scale`, `rotation`, `blur`, `brightness`, `contrast`, `saturation`, `gamma`, `color-red`, `color-green`, `color-blue`。
- `from` は省略可能。省略時は現在値からアニメーションします。
- `:anchor` は `scale` にのみ適用され、未指定/不正時は中央アンカーになります。
- `:kind` を省略した場合は `pixi` になります。
- `animate-group` はアニメーションのみ、`mixed-group` はアニメーションと effect を混在できます。

## イベントとフック

```lisp
(run-code <expr>)
(wait-custom-event <event-name> <predicate-expr>)
(wait-custom-event-jump <event-name> <selector-expr>)
```
