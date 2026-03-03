# Script Builder

`ScriptBuilder` は Reisen の主要なスクリプト作成モードの 1 つです（もう一方は S式スクリプトテキスト）。

フロー制御、会話、演出、音声/映像、ランタイムフックのための型付き API を提供します。

## コアエントリ

- `script(builder => { ... })`: 簡潔な DSL 形式で構築。
- `ScriptBuilder::new()` + 明示的メソッド呼び出し: プログラム的合成に向く。
- `builder.load_sexp(...)`: テキスト作成した S式断片を Builder スクリプトへ混在。

## 最小例

```moonbit
let builder : ScriptBuilder[Unit] = ScriptBuilder::new()
builder
..label(label(name="start"))
..scene(bg_temple)
..say("Guide", "Welcome")
..jump_if(label(name="good"), state => state.int_var("answer") == 42)
..say("Guide", "Try again")
..label(label(name="good"))
.say("Guide", "Correct")
let script = builder.build()
```

## API リファレンス

### フロー制御

- `label(label)`
- `jump(label)`
- `jump_if(label, predicate)`
- `jump_by(selector)`
- `branch(then_label, else_label, predicate)`
- `wait(ms)`
- `wait_click(can_skip? = true)`
- `wait_custom_event(name, predicate)`
- `wait_custom_event_jump(name, selector)`

### 会話とインタラクション

- `intro(text)`
- `say(speaker, text, typewriter? = true, append? = false, voice? = "", proceed_on_done? = false)`
- `narrate(text, typewriter? = true, append? = false, voice? = "", proceed_on_done? = false)`
- `say_many(speaker, texts, ...)`
- `menu(speaker, prompt, options)`
- `choice(options)`
- `input_text(variable_name, prompt)`
- `show_text_box()` / `hide_text_box()`
- `show_avatar(url)` / `hide_avatar()`

関連ヘルパー:

- `option(text, jump, id?)`

### シーン/立ち絵演出

- `scene(background, scalars?)`
- `show_figure(figure, placement, interactive? = false)`
- `show_figure_at(figure, pos, layer? = 0, scalars? = ScalarState::default(), interactive? = false)`
- `hide_figure(figure)`
- `set_figure_interactive(dom_figure, interactive)`

配置ヘルパー:

- `place_left(layer?, scalars?)`
- `place_center(layer?, scalars?)`
- `place_right(layer?, scalars?)`
- `place_custom(x, y, layer?, scalars?)`

### 音声/映像/Live2D

- `play_music(music, should_loop)`
- `stop_music()`
- `play_sfx(sfx, blocking? = false)`
- `play_video(url, can_skip? = false)`
- `play_live2d_motion(figure, group, index?)`
- `set_live2d_expression(figure, id?)`

### エフェクトとアニメーション

- `effect(target, effect_spec)`
- `effect_with(target, effect, params, phase?, duration_ms?, easing?, blocking?)`
- `animate(target, spec)`
- `animate_opacity(...)`
- `animate_position(...)`
- `animate_scale(...)`
- `animate_rotation(...)`
- `animate_blur(...)`
- `animate_brightness(...)`
- `animate_contrast(...)`
- `animate_saturation(...)`
- `animate_gamma(...)`
- `animate_color_red(...)`
- `animate_color_green(...)`
- `animate_color_blue(...)`

アニメーション仕様ヘルパー:

- `anim_opacity(...)`
- `anim_position(...)`
- `anim_scale(...)`
- `anim_rotation(...)`
- `anim_blur(...)`
- `anim_brightness(...)`
- `anim_contrast(...)`
- `anim_saturation(...)`
- `anim_gamma(...)`
- `anim_color_red(...)`
- `anim_color_green(...)`
- `anim_color_blue(...)`

### フックと合成

- `run_code(hook)`
- `apply(f)`: 再利用可能な Builder 断片を適用
- `load_sexp(text)`: S式スクリプト断片を解析して追記
- `build()`: `Script[T]` を生成

## 混在オーサリング

```moonbit
let script : Script[Unit] = script(builder => {
  builder
  ..label(label(name="start"))
  ..say("Guide", "This part is built programmatically.")
  ..load_sexp("(say Guide \"This part is parsed from sexp text.\")")
  .wait_click()
})
```

## 計算されたジャンプ先

`jump_by` は実行時状態に応じて遷移先ラベルを選択します。

```moonbit
let script : Script[Unit] = script(builder => {
  builder
  ..jump_by(state => {
    if state.int_var("route") == 1 {
      label(name="left")
    } else {
      label(name="right")
    }
  })
  ..label(label(name="left"))
  ..say("Guide", "Left path")
  ..label(label(name="right"))
  .say("Guide", "Right path")
})
```

## ガイダンスとパターン

- スクリプト構造をゲームロジック/ジェネレータで組む場合は `ScriptBuilder` を使う。
- スクリプト本文をコンテンツとして管理する場合は S式を使う。
- 共有断片は `ScriptBuilder[T]` を受ける関数へ切り出し、`builder.apply(...)` で再利用する。
- 保守性と将来互換のため、`instructions` 直接操作より Builder メソッドを優先する。
