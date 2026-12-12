# Project progress

Last updated: 2026-12-12

## Current release state
- Version: 0.1.0 preview; stable v1.0 is not ready.
- Preview notes: docs/releases/v0.1.0.md.
- GitHub release automation is configured for tag v0.1.0 in .github/workflows/release.yml.
- The v0.1.0 tag/release has not been published according to the last recorded repository audit; re-check GitHub tags/releases before any release action.
- PyPI publication has not been performed; publishing workflow/credentials still require confirmation.

## Phase status
- [x] Step 0 — project foundation and governance files
- [x] Phase 1 — core mapping engine and tests
- [x] Phase 2 — dictionary, user corrections and strict/lenient modes
- [x] Phase 3 — CLI and packaging
- [x] Phase 4 — optional CustomTkinter GUI implementation
- [x] Phase 5 — JavaScript engine and cross-runtime regression tests
- [x] Phase 6 — community issue templates, contribution docs, preview release notes and automation
- [ ] Phase 7 — stable v1.0 release validation (blocked by human review, desktop/browser verification and publication configuration)

Phase 7 instructions: prompts/phase-7-stable-release-validation.md. The phase is intentionally open; documentation preparation does not equal release validation.

## Latest linguistic corpus audit
- Expanded docs/TEST_CASES.md from 9 to 16 provisional basic cases, plus mode-specific cases and a context-sensitive review queue.
- All expected outputs remain marked as not native-speaker verified.
- Documented the ma ambiguity: ma ghar jaanchu means म घर जान्छु, while ghar ma is expected as घरमा; the current token-by-token dictionary mapping can produce घर म.
- No engine behavior was changed in the documentation-only audit. A context-aware fix requires a clearly specified rule and matching Python/JavaScript regression coverage.

## Verified CI
Latest successful validation commit: 3e14a6e8c7d55c9a6f7f4d010a60de604fd992d0.
- Latest CI run: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009389620 — completed successfully on 3e14a6e8c7d55c9a6f7f4d010a60de604fd992d0.
- All four matrix jobs passed: Python 3.10, 3.11, 3.12 and 3.13. Job-level status was checked directly; no test counts are claimed because the available job summary did not expose detailed test output.
- Earlier detailed baseline: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49007619392 on ddbabe61f187351bc5c02e61e8ea4b9e7c14fc74; 18 pytest tests per Python version, Ruff passed, wheel/sdist build and installed-wheel smoke test passed, and 15 JavaScript tests passed.
- Latest Pages run: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009389551 — failed at `actions/configure-pages@v5` on 3e14a6e8c7d55c9a6f7f4d010a60de604fd992d0. Pages configuration/permission must be corrected before deployment can be verified.
- GitHub Releases API returned an empty release list at the time of this audit; v0.1.0 preview release is not published.
- A green CI run does not satisfy linguistic, GUI, browser, or publication gates.

## Phase 7 release gates still open
1. Native Nepali speaker reviews every corpus case and shipped dictionary entry; record actual approvals and accepted variants.
2. Decide context-sensitive postposition handling for ma; implement only with a defensible specification and Python/JavaScript parity tests.
3. Test the optional GUI interactively on a real desktop and record environment/results.
4. Enable/configure GitHub Pages, obtain a successful deployment, and verify the site in a real browser.
5. Re-check and publish the v0.1.0 preview tag/release if still absent and approved by the maintainer.
6. Confirm PyPI publishing workflow and trusted-publishing credentials; publish only with explicit approval.
7. Run full release-candidate validation on the exact commit intended for v1.0, then publish and verify stable artifacts.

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
