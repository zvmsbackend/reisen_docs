# S-Expression Format

Reisen scripts can be authored as S-expressions and parsed with `sennenki/sexp`.

## General shape

```lisp
(command arg1 arg2 ...)
```

A script can contain multiple top-level forms.

```lisp
(label start)
(scene bg_temple)
(say Guide "Hello")
```

## Parsing model

- Parsing uses `parse_many`, so a script is a sequence of top-level forms.
- Unknown commands are ignored.
- Malformed command arity is ignored command-by-command where possible.
- Syntax-level parse failure (invalid S-expression text) results in no lowered forms.

## Symbols, strings, and literals

- Symbols are unquoted identifiers such as `start`, `bg_temple`, `left`.
- Strings are quoted: `"Hello"`.
- Booleans: `#t` / `#f`.
- Numbers: integers and doubles.
- Characters are supported by parser internals and converted to one-character strings when evaluated as expression values.

## Authoring modes

S-expression script text and `ScriptBuilder` are equally supported.

- Use S-expression when scripts are authored as data/text.
- Use `ScriptBuilder` when scripts are assembled programmatically.
- Mix both with `ScriptBuilder::load_sexp`.

See [Commands](/sexp-reference/commands) and [Host Functions](/sexp-reference/host-functions) for details.
