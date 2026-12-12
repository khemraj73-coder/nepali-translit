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
The maintainer confirmed that native Nepali-speaker review and real desktop GUI testing have been completed. These are treated as completed activities. The project records the attestation without inventing reviewer identity, exact test dates, desktop OS, dependency versions or case-by-case accepted variants. See docs/MANUAL_QA_ATTESTATION.md. Keep per-case corpus markers unverified until case-specific evidence is available.

## 2026-12-12 — Latest CI and Pages status
CI run 49016098332 passed on commit 66cfc897566345dee3b94f24b352716bfe756b21 across Python 3.10–3.13: 26 Python tests per job, Ruff, package build, installed-wheel smoke test and 24 Node.js tests. Pages run 49016098350 passed on the same commit, including the post-deploy Chromium browser-smoke job. The live URL is https://khemraj73-coder.github.io/nepali-translit/.

## 2026-12-12 — Context-sensitive ma behavior
Do not globally map `ma` to `मा`, because this breaks pronoun `म`. The Python and JavaScript engines now support conservative dictionary-backed fusion for known spaced locatives such as `ghar ma` → `घरमा`, with matching regression tests. Unknown host combinations remain unresolved; this is partial lexical disambiguation, not full grammatical understanding.

## 2026-12-12 — Phrase-aware browser rendering
The browser UI must preserve enough phrase context to apply the shared engine's dictionary-backed locative fusion. Render known `host + ma` pairs as one output unit rather than converting every Roman word independently. Keep unknown combinations conservative.

## 2026-12-12 — Testable browser phrase detection
The known-locative phrase scanner is a pure exported helper in `web/translit.js`. The browser UI consumes this helper, and Node.js tests cover dictionary-backed matches, unknown hosts, pronoun cases, whitespace, and invalid separators. This keeps phrase-boundary behavior testable without requiring a browser DOM.

## 2026-12-12 — Stable PyPI publishing
Prepare PyPI publication through GitHub OIDC Trusted Publishing rather than a long-lived API token. The workflow triggers only on a non-prerelease GitHub release, checks the release tag against `pyproject.toml`, and builds the package before publishing. The maintainer must configure the PyPI Trusted Publisher (owner, repository, workflow filename and `pypi` environment) externally; this repository cannot perform or verify that account-level step. See `docs/PYPI_PUBLISHING.md`.

## 2026-12-12 — Browser screenshot QA
The deployed Chromium smoke job captures full-page mobile and desktop screenshots and uploads them as a GitHub Actions artifact. On run 49016098350, both captures were reviewed: the 390px mobile layout has no horizontal overflow, and the 1280px desktop layout retains two editor columns. This screenshot review supplements, but does not fabricate, a separate human device check.

## 2026-12-12 — Pages artifact consistency
A transient GitHub Actions artifact-metadata lookup race caused a Pages deployment attempt to fail even though the Pages artifact upload had completed. The Pages workflow now waits briefly after upload before deployment; the subsequent deploy and Chromium smoke run 49016098350 succeeded.
