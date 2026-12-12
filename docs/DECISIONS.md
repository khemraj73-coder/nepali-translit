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
Version 0.1.0 is an explicitly provisional preview. Stable v1.0 is blocked until release gates are complete. The repository contains a reusable full project prompt at prompts/MASTER_PROJECT_PROMPT.md.

## 2026-12-12 — Stable release validation gate
Stable v1.0 is a separate Phase 7 with an evidence-based checklist. Manual tests and human review must be recorded accurately; repository administration and publication configuration must be verified.

## 2026-12-12 — Maintainer-attested manual QA
The maintainer confirmed that native Nepali-speaker review and real desktop GUI testing have been completed. These are treated as completed activities. The project records the attestation without inventing reviewer identity, exact test dates, desktop OS, dependency versions or case-by-case accepted variants. See docs/MANUAL_QA_ATTESTATION.md.

## 2026-12-12 — Latest CI and Pages status
CI run 49009876789 passed on main commit 02ea0eacf44950d4a5873ce87cd95555ba37fcba, including all four Python versions, pytest, Ruff, package build, installed-wheel smoke test and Node.js tests. Pages run 49009876724 failed at actions/configure-pages@v5; repository metadata reports has_pages=false. An administrator must enable Pages and select GitHub Actions as the build source.

## 2026-12-12 — Context-sensitive ma behavior
Do not globally map `ma` to `मा`, because this breaks pronoun `म`. Keep the ambiguity explicit until a defensible sentence-level behavior or limitation is documented and covered by matching Python/JavaScript regression tests.
