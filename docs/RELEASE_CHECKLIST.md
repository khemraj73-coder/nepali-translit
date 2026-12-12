# Release checklist

## Latest automated verification
- [x] Latest verified application-code commit `7f76e7719c4f8a78b27ba12d107b2675e0b81058` passed CI run 49018074714: Python 3.10–3.13 matrix, pytest, Ruff, source/wheel build, installed-wheel smoke and Node.js tests.
- [x] Application-code commit passed Pages run 49018074557, including deployment and post-deploy Chromium browser smoke.
- [x] Documentation-only audit updates passed CI run 49019204609 and Pages run 49019204656.
- [x] PyPI publishing workflow requires a non-prerelease release and checks that the `v` tag exactly matches `pyproject.toml`.
- [x] CI run 49019765154 passed on commit `897dae34fc5a3c8e40f63f1dacd04e6cb4b399a3`.
- [x] Python 3.10, 3.11, 3.12 and 3.13 matrix jobs passed on the audited code.
- [x] Python tests, Ruff, source/wheel build, installed-wheel smoke and Node.js tests passed on the audited code.
- [x] Pages deployment run 49019765152 passed on commit `897dae34fc5a3c8e40f63f1dacd04e6cb4b399a3`.
- [x] Browser smoke covers conversion, locative fusion, spelling suggestions, keyboard activation, personal dictionary persistence/reset, mobile/desktop layout, console errors and asset loading.
- [x] Mobile and desktop screenshots were captured and visually inspected.
- [x] Latest main commit `c4ce81bf34d65a064d50893bf886102b969a5e61` passed CI run 49022307373 (success) and Pages run 49022307424 (success); both workflows completed on 2026-12-12.
- [x] The latest documentation-only commit was validated by both automated workflows; application-code test coverage remains recorded above.
- [ ] Re-run full CI and Pages validation on the final release-candidate commit.

## Manual validation — maintainer-attested
- [x] Native Nepali-speaker review performed (maintainer confirmation; see [MANUAL_QA_ATTESTATION.md](MANUAL_QA_ATTESTATION.md)).
- [x] Optional desktop GUI manually tested on a real desktop (maintainer confirmation).
- [ ] Additional mobile/desktop device review is recommended.
- [ ] Reviewer attribution, exact review scope, desktop OS and dependency versions may be added if available; do not invent them.

## Linguistic acceptance
- [x] Engineering and language-consistency audit recorded in [LINGUISTIC_REVIEW.md](LINGUISTIC_REVIEW.md).
- [x] Known `ma` behavior is documented and tested: sentence-initial pronoun remains `म`; known dictionary-backed locatives fuse; unknown hosts are not guessed.
- [x] Python and JavaScript regression tests cover known locatives, pronoun cases and conservative unknown-host behavior.
- [x] Strict/lenient mode behavior and its heuristic limitation are documented.
- [ ] Case-by-case native-speaker acceptance evidence remains open. Keep individual corpus verification markers N unless exact outputs/variants have been reviewed and recorded.
- [ ] Full linguistic certification of all dictionary entries and every regional/colloquial variant is not claimed.

## Preview and package publication
- [x] Stable PyPI Trusted Publishing workflow prepared using GitHub OIDC; no API token stored.
- [x] Maintainer confirmed pending PyPI Trusted Publisher configuration: owner `khemraj73-coder`, repository `nepali-translit`, workflow `publish.yml`, environment `pypi`.
- [ ] Confirm `nepali-translit` package-name availability/ownership; pending publisher does not reserve the name.
- [ ] Create and verify a GitHub preview prerelease/tag. It must remain a prerelease so the PyPI workflow does not publish it.
- [ ] Complete final release-candidate review and explicit maintainer release approval.
- [ ] Create the approved stable GitHub release with a tag matching `pyproject.toml`; verify the OIDC workflow and PyPI upload.
- [ ] Verify the public PyPI project page, source/wheel artifacts and clean-environment installation.

## Stable v1.0
- [ ] Complete every mandatory linguistic and release gate above.
- [ ] Update version metadata and release notes consistently for the stable release.
- [ ] Run full validation on the exact stable release-candidate commit.
- [ ] Obtain explicit maintainer approval before publication.
- [ ] Publish stable GitHub release and PyPI package only with verified permissions.
- [ ] Verify public release artifacts and clean-environment installation.

## Release policy
Version 0.1.0 remains a provisional preview. Do not label v1.0 stable while mandatory gates remain open. Do not claim PyPI publication or release-tag creation without direct evidence.
