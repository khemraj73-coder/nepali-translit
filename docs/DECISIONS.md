# Decisions

## 2026-12-12 — Dependency policy
Runtime dependencies remain zero; pytest and ruff are development dependencies. CustomTkinter is an optional GUI extra.

## 2026-12-12 — Linguistic uncertainty
Roman Nepali is inconsistent. Lexical exceptions belong in the dictionary; uncertain general rules must be documented for review.

## 2026-12-12 — Modes
Lenient verb-ending rewrites are provisional and require native-speaker review.

## 2026-12-12 — Browser demo
The browser demo is static and consumes shared JSON assets. It needs an HTTP server and Pages configuration; opening the file directly is not supported.
