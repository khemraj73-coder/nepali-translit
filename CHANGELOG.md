# Changelog

## Unreleased
- Captured and reviewed full-page mobile and desktop screenshots in the post-deploy Chromium QA workflow; screenshots are retained as a GitHub Actions artifact for review.
- Prepared a stable-release-only PyPI publishing workflow using GitHub OIDC Trusted Publishing; it is gated on a non-prerelease release and checks that the tag matches the package version.
- Added `docs/PYPI_PUBLISHING.md` with the one-time external PyPI Trusted Publisher configuration and release safeguards.
- Added an automated Playwright/Chromium smoke test for the deployed Pages app, covering HTTP status, known locative phrase conversion, spelling suggestions, mobile overflow, desktop two-column layout, browser console errors and failed asset requests.
- Extended the GitHub Pages workflow to run the browser smoke test after successful deployment; Playwright is installed only in the workflow and does not add a runtime dependency to the package.
- Extracted the browser's known-locative phrase detection into a shared, independently testable helper.
- Added JavaScript regression coverage for known dictionary-backed hosts, unknown hosts, sentence-initial pronouns, and malformed separators.
- Updated the browser UI to use the tested phrase scanner while retaining conservative dictionary-only fusion.
- Fixed a browser UI context-loss bug: dictionary-backed phrases such as `ghar ma` are now rendered together so the known locative fusion can be applied.
- Updated the README and decision log to distinguish known dictionary-backed locatives from unresolved grammatical ambiguity.
- Redesigned the browser typing pad with a NepType-inspired two-pane workflow while retaining original Nepali Translit branding.
- Added Nepali + EN and All Nepali output modes, example and clear actions, copy feedback, local-processing notice, and clickable word-level spelling choices.
- Improved responsive layout for phone and desktop screens.
- Added an exact-word orthography correction layer adapted from 38 explicit Varnavinyas Section 4 shuddha/ashuddha pairs, with upstream MIT attribution and license.
- Python and browser JavaScript now apply the same correction map after lexical transliteration; custom user-dictionary outputs retain precedence.
- Expanded the shared Python/browser lexical dictionary with 1,652 first-choice entries from NepType's MIT-licensed authored spelling preferences, preserving upstream attribution and license notices.
- Added local corrections for `hajurko` → `हजुरको` and `sampurna` / `sampoorna` → `सम्पूर्ण`, plus regression tests for `Tapaiko`, `xa` and the full phrase.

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
