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
Stable v1.0 is a separate Phase 7 with an evidence-based checklist. Documentation and green CI alone cannot close it. Manual tests and human review must be recorded accurately; repository administration and publication configuration must be verified. If a gate requires external configuration or credentials, record the blocker rather than fabricating completion.

## 2026-12-12 — Maintainer confirmation of manual review and GUI testing
The maintainer explicitly confirmed in the project conversation that native Nepali-speaker review and interactive testing of the GUI on a real desktop have already been completed. This confirmation supersedes the earlier assumption that those activities had not been performed. The repository must still capture the durable evidence details (reviewer attribution as consented, date, scope, per-case approvals/variants, desktop OS, Python/dependency versions and test results) before individual corpus rows or the formal release checklist can be fully audited. Do not ask the maintainer to repeat the work merely to compensate for missing documentation.

## 2026-12-12 — Latest CI and Pages status
CI run 49009487508 passed on main commit e2dcd7f796995edd35cf23b4426bffce49f5caa4, including all four Python versions, pytest, Ruff, package build, installed-wheel smoke test and Node.js tests. Pages run 49009487558 failed at actions/configure-pages@v5; repository metadata reports has_pages=false. An administrator must enable Pages and select GitHub Actions as the build source.

## 2026-12-12 — Context-sensitive ma behavior
Do not globally map ma to मा, because this breaks pronoun म. Keep the current limitation explicit until a reviewed sentence-level specification and matching Python/JavaScript regression tests support a context-aware implementation.
