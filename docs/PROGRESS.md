# Project progress

Last updated: 2026-12-12

## Phase status
- [x] Step 0 — project foundation and governance files
- [x] Phase 1 — core mapping engine and tests
- [x] Phase 2 — dictionary, user corrections and strict/lenient modes
- [x] Phase 3 — CLI and packaging metadata
- [x] Phase 4 — optional CustomTkinter GUI implementation
- [ ] Phase 5 — JavaScript/Python parity and GitHub Pages activation
- [ ] Phase 6 — native-speaker review and v1.0 release validation

## Verified
- GitHub Actions CI passed on Python 3.10, 3.11, 3.12 and 3.13 for commit 4865688.
- pytest passed on all four versions.
- ruff check passed on all four versions.
- python -m build completed on all four versions.
- Regression tests cover dictionary overrides, protected English braces, URLs, numbers, emoji, strict/lenient endings, anusvara and chandrabindu.

## Implemented but not yet release-verified
- Optional GUI source exists; a desktop environment and GUI extra are needed to test it interactively.
- Browser demo source and Pages workflow exist. Pages deployment is blocked until GitHub Pages is enabled in repository settings with GitHub Actions as the source.
- Python/JavaScript parity tests have not yet been added.

## Community
- Wrong-transliteration issue template and pull-request template added.
- Issue #1 requests native-speaker review of the test corpus.
- Issue #2 requests verified dictionary contributions and is labelled good first issue.

## Next
1. Enable Pages in Settings → Pages → Build and deployment → GitHub Actions.
2. Add and run Python/JavaScript parity fixtures.
3. Obtain native-speaker review and mark only reviewed cases as verified.
4. Verify GUI behavior and installed-wheel data access.
5. Publish v1.0 only after every release checklist item is complete.

## Open linguistic questions
- Canonical Roman spellings for aspirated consonants.
- Retroflex consonant notation.
- General versus dictionary-driven schwa deletion.
- Regional and colloquial variants.
