# Project progress

Last updated: 2026-12-12

## Current release state
- Version: 0.1.0 preview.
- Preview notes: docs/releases/v0.1.0.md.
- GitHub release automation is configured for tag v0.1.0 in .github/workflows/release.yml.
- The tag/release itself is not yet published: the connected GitHub actions do not expose tag or release creation. Use GitHub's Releases page to create tag v0.1.0; the workflow will then publish the preview release.
- PyPI publication has not been performed.

## Phase status
- [x] Step 0 — project foundation and governance files
- [x] Phase 1 — core mapping engine and tests
- [x] Phase 2 — dictionary, user corrections and strict/lenient modes
- [x] Phase 3 — CLI and packaging
- [x] Phase 4 — optional CustomTkinter GUI implementation
- [x] Phase 5 — JavaScript engine and cross-runtime regression tests
- [x] Phase 6 — community issue templates, contribution docs, preview release notes and automation
- [ ] Stable v1.0 release validation

## Latest linguistic corpus audit
- Expanded docs/TEST_CASES.md from 9 to 16 provisional basic cases, plus mode-specific cases and a context-sensitive review queue.
- All expected outputs remain marked as not native-speaker verified.
- Documented the ma ambiguity: ma ghar jaanchu means म घर जान्छु, while ghar ma is expected as घरमा; the current token-by-token dictionary mapping can produce घर म.
- No engine behavior was changed in this documentation-only audit. A context-aware fix requires a clearly specified rule and matching Python/JavaScript regression coverage.

## Verified CI
Commit: ddbabe61f187351bc5c02e61e8ea4b9e7c14fc74
Workflow: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49007619392
- Python 3.10, 3.11, 3.12 and 3.13: all jobs passed.
- pytest: 18 passed per Python version.
- Ruff: passed.
- Source distribution and wheel: built successfully.
- Wheel installation: passed; installed package successfully loaded bundled mapping/dictionary JSON.
- Node.js: 15 tests passed per matrix job.
- Additional coverage: punctuation mapping, Unicode anusvara, chandrabindu, decimal/grouped numbers, protected brace text, URLs, emoji, user dictionary precedence, strict/lenient behavior, CLI text/file/about.
- The above CI evidence predates this documentation-only audit; no new test run is claimed for these documentation edits.

## Remaining before stable v1.0
1. Native Nepali speakers review the test corpus and dictionary. Existing expected outputs remain marked unverified.
2. Specify and implement context-sensitive postposition handling for ma, with Python/JavaScript parity tests.
3. Test the optional GUI interactively on a desktop.
4. Enable GitHub Pages in Settings → Pages → Build and deployment → GitHub Actions, then verify the deployed site.
5. Publish the 0.1.0 preview tag/release through GitHub Releases.
6. Configure PyPI publishing credentials and publish only when explicitly approved.

## Community
- Wrong-transliteration issue template and PR template exist.
- Issue #1 requests native-speaker review.
- Issue #2 requests verified dictionary contributions.

## Open linguistic questions
- Canonical Roman spellings for aspirated consonants.
- Retroflex consonant notation.
- General versus dictionary-driven schwa deletion.
- Context-aware postpositions and ambiguous short tokens.
- Regional and colloquial variants.
