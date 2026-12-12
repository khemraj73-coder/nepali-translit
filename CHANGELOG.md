# Changelog

## Unreleased
- Added a manual QA attestation record for the maintainer-confirmed native Nepali-speaker review and real desktop GUI testing.
- Recorded latest main CI success across Python 3.10–3.13, pytest, Ruff, package build, installed-wheel smoke test and Node.js tests.
- Updated release documentation to distinguish completed manual validation from Pages, linguistic edge-case, and publication blockers.
- Kept context-sensitive ma behavior unchanged pending a defensible specification and Python/JavaScript parity tests.

## 0.1.0 — 2026-12-12 (preview)
- Added Python 3.10+ transliteration API, JSON mappings and lexical dictionary.
- Added user dictionary overrides, strict/lenient modes and CLI.
- Added optional CustomTkinter GUI and browser JavaScript demo.
- Added anusvara/chandrabindu handling and mapped punctuation.
- Preserved protected spans, URLs, numbers, whitespace and emoji.
- Added Python/JavaScript regression tests, installed-wheel verification and CI matrix for Python 3.10–3.13.
- Added reusable master project prompt at prompts/MASTER_PROJECT_PROMPT.md.
- Added preview release notes and tag-triggered GitHub release automation.
- Expanded the provisional Nepali linguistic review corpus and documented context-sensitive ambiguity around ma.
