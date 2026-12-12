# Project progress

Last updated: 2026-12-12

## Current release state
- Version: 0.1.0 preview; stable v1.0 is not ready.
- Preview notes: docs/releases/v0.1.0.md.
- GitHub release automation is configured for tag v0.1.0.
- PyPI publication has not been performed; trusted publishing/credentials still require confirmation.

## Phase status
- [x] Step 0 — project foundation and governance files
- [x] Phase 1 — core mapping engine and tests
- [x] Phase 2 — dictionary, user corrections and strict/lenient modes
- [x] Phase 3 — CLI and packaging
- [x] Phase 4 — optional CustomTkinter GUI implementation
- [x] Phase 5 — JavaScript engine and cross-runtime regression tests
- [x] Phase 6 — community issue templates, contribution docs, preview release notes and automation
- [ ] Phase 7 — stable v1.0 release validation

## Manual validation
The maintainer confirmed on 2026-12-12 that native Nepali-speaker review and real-desktop GUI testing have already been completed. Do not ask for these activities to be repeated. Case-by-case variants and environment metadata remain unrecorded.

## Latest linguistic accuracy updates
- Imported 1,652 first-choice Roman spellings from NepType's MIT-licensed authored preference data.
- Added local mappings for `hajurko`, `sampurna` and `sampoorna`; regression cases cover `Tapaiko` and `xa`.
- Added 38 exact whole-word orthography corrections adapted from Varnavinyas Section 4, with MIT attribution and license.
- Python and browser JavaScript share the same orthography correction JSON. User-dictionary overrides are preserved.
- CI and Pages deployment for the latest changes are pending.

## Remaining Phase 7 gates
1. Resolve context-sensitive Roman spellings such as `ma` without breaking pronoun/postposition use.
2. Verify the deployed Pages site in a real browser, including mobile layout and console/network errors.
3. Confirm preview tag/release and PyPI trusted publishing.
4. Run full release-candidate checks on the exact v1.0 commit.
