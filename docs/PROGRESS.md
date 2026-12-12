# Project progress

Last updated: 2026-12-12

## Current release state
- Version: 0.1.0 preview; stable v1.0 is not ready.
- Preview notes: docs/releases/v0.1.0.md.
- GitHub release automation is configured for tag v0.1.0.
- No GitHub release or v0.1.0 tag was found in the latest API audit.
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
The maintainer confirmed on 2026-12-12 that native Nepali-speaker review and real-desktop GUI testing have already been completed. Both activities are recorded as complete in docs/MANUAL_QA_ATTESTATION.md. Do not ask for these tests to be repeated merely to fill in missing metadata. Reviewer identity, detailed case-by-case variants, desktop OS and dependency versions have not been supplied and are not invented.

## Latest automated validation
Main commit: 1f1a8753a5d804ef3e5900e8c8728dad90210f31.
- CI run 49010264787 completed successfully.
- All four Python matrix jobs (3.10–3.13) passed.
- pytest, Ruff, package build, wheel install, installed-wheel smoke test and Node.js tests passed in all matrix jobs.
- Pages deployment run 49010264803 completed successfully after the maintainer enabled GitHub Pages with GitHub Actions as the source. Configure Pages, site artifact upload and deploy-pages steps all passed.
- Public URL: https://khemraj73-coder.github.io/nepali-translit/
- Live browser verification is still pending; the available browser inspection returned an access error, which is not evidence that the deployed site is broken. Verify the site manually in a browser, including mobile layout and console/network errors.

## Latest linguistic accuracy update
- Imported 1,652 first-choice spellings from NepType's MIT-licensed authored preference data into the shared dictionary used by Python and browser JavaScript.
- Added local corrections for `hajurko`, `sampurna` and `sampoorna`; regression cases also cover `Tapaiko` and `xa`.
- Upstream attribution and MIT license are included with package data. Third-party NepType corpora/indexes were not copied.
- CI validation for this update is pending the resulting commit.

## Remaining Phase 7 gates
1. Record a defensible decision for the context-sensitive token `ma`; do not globally map it to `मा` because that breaks the pronoun `म`.
2. Verify the deployed Pages site in a real browser, including mobile layout and console/network errors.
3. Re-check the v0.1.0 tag/release and publish the preview through the configured workflow if appropriate.
4. Confirm PyPI trusted publishing/credentials without placing secrets in Git.
5. Run the full release-candidate checks on the exact v1.0 commit and verify the published artifacts.

## Open linguistic questions
- Canonical Roman spellings for aspirated consonants.
- Retroflex consonant notation.
- General versus dictionary-driven schwa deletion.
- Context-aware postpositions and ambiguous short tokens.
- Regional and colloquial variants.
