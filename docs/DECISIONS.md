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
The maintainer confirmed that native Nepali-speaker review and real desktop GUI testing have been completed. These are treated as completed activities. The project records the attestation without inventing reviewer identity, exact review date, desktop OS, dependency versions or case-by-case accepted variants. See docs/MANUAL_QA_ATTESTATION.md. Keep per-case corpus markers unverified until case-specific evidence is available.

## 2026-12-12 — CI, Pages and browser QA
The prior verified commit 2b6a09dc21df4c43045bab79bd7bb56268af5352 passed CI on Python 3.10–3.13 and the Pages deployment plus Chromium browser smoke. Later changes require their own green checks before being marked verified.

## 2026-12-12 — Context-sensitive ma behavior
Do not globally map `ma` to `मा`, because this breaks pronoun `म`. The Python and JavaScript engines support conservative dictionary-backed fusion for known spaced locatives such as `ghar ma` → `घरमा`. Unknown host combinations remain unresolved; this is partial lexical disambiguation, not full grammatical understanding.

## 2026-12-12 — Testable browser phrase detection
The known-locative phrase scanner is a pure exported helper in `web/translit.js`. The browser UI consumes this helper, and Node.js tests cover dictionary-backed matches, unknown hosts, pronoun cases, whitespace and invalid separators.

## 2026-12-12 — Stable PyPI publishing
Prepare PyPI publication through GitHub OIDC Trusted Publishing rather than a long-lived API token. The workflow triggers only on a non-prerelease release, checks the release tag against `pyproject.toml`, and builds the package before publishing. The maintainer must configure the PyPI Trusted Publisher externally. See `docs/PYPI_PUBLISHING.md`.

## 2026-12-12 — Pages artifact consistency
A transient GitHub Actions artifact-metadata lookup race caused a Pages deployment attempt to fail even though the Pages artifact upload had completed. The Pages workflow now waits briefly after upload.

## 2026-12-12 — Device-local browser personal dictionary
User-selected browser spellings persist in a versioned, app-specific localStorage entry. This prevents losing corrections on each input edit or reload while keeping the data on the user's device. Entries are validated, storage failures are non-fatal, and an explicit reset clears only this app's dictionary. No account sync or server storage is implied. The mixed-language mode preserves a small common-English allowlist, not automatic language detection.
