# Decisions

## 2026-12-12 — Dependency policy
Runtime dependencies remain zero; pytest and ruff are development dependencies. CustomTkinter is an optional GUI extra.

## 2026-12-12 — Linguistic uncertainty
Roman Nepali is inconsistent. Lexical exceptions belong in the dictionary; uncertain general rules must be documented for review.

## 2026-12-12 — Modes
Lenient verb-ending rewrites are provisional and require native-speaker review.

## 2026-12-12 — Browser demo
The browser demo is static and consumes shared JSON assets. It needs an HTTP server and Pages configuration; opening the file directly is not supported.

## 2026-12-12 — Preview release policy
Version 0.1.0 is an explicitly provisional preview because native-speaker review, interactive GUI verification and Pages deployment are pending. Stable v1.0 is blocked until those release gates are complete. The repository contains a reusable full project prompt at prompts/MASTER_PROJECT_PROMPT.md.

## 2026-12-12 — Stable release validation gate
Stable v1.0 is a separate Phase 7 with an explicit evidence-based checklist. Documentation and green CI alone cannot close it: native-speaker corpus/dictionary review, a documented decision for context-sensitive ma, real desktop GUI testing, successful Pages deployment plus browser verification, and approved/verified publication steps are required. If a gate depends on human review, repository administration, or external credentials, leave Phase 7 open and record the blocker rather than fabricating completion.
