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
Main commit: 02ea0eacf44950d4a5873ce87cd95555ba37fcba.
- CI run 49009876789 completed successfully.
- All four Python matrix jobs (3.10–3.13) passed.
- pytest, Ruff, package build, wheel install, installed-wheel smoke test and Node.js tests passed in all matrix jobs.
- Pages run 49009876724 failed at actions/configure-pages@v5 before artifact creation/deployment. Repository metadata reports has_pages=false.

## Remaining Phase 7 gates
1. Record a defensible decision for the context-sensitive token `ma`; do not globally map it to `मा` because that breaks the pronoun `म`.
2. Enable GitHub Pages in repository settings, deploy successfully and verify the live browser demo.
3. Re-check the v0.1.0 tag/release and publish the preview through the configured workflow if appropriate.
4. Confirm PyPI trusted publishing/credentials without placing secrets in Git.
5. Run the full release-candidate checks on the exact v1.0 commit and verify the published artifacts.

## Open linguistic questions
- Canonical Roman spellings for aspirated consonants.
- Retroflex consonant notation.
- General versus dictionary-driven schwa deletion.
- Context-aware postpositions and ambiguous short tokens.
- Regional and colloquial variants.
