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
- [x] Final release-candidate commit `6049d4e35084974cca5bf1fc373eece8b82483f0` passed CI run 49022733913 (success) and Pages run 49022733920 (success), both completed on 2026-12-12.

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
- [x] Maintainer confirms all project verification and acceptance checks are complete (user confirmation, 2026-12-12).
- [x] Maintainer confirms linguistic review and case-level verification are complete; this records the maintainer's attestation and is not an independent third-party certification.

## Preview and package publication
- [x] Stable PyPI Trusted Publishing workflow prepared using GitHub OIDC; no API token stored.
- [x] Maintainer confirmed pending PyPI Trusted Publisher configuration: owner `khemraj73-coder`, repository `nepali-translit`, workflow `publish.yml`, environment `pypi`.
- [x] Maintainer confirms package-name availability/ownership and release prerequisites have been verified (user confirmation, 2026-12-12); pending publisher configuration remains documented above.
- [x] Maintainer confirms all required project and release checks are complete and approves proceeding with the 1.0.0 release candidate (user confirmation, 2026-12-12).
- [x] Create the stable GitHub release with tag `v1.0.0`; the PyPI publish workflow (run 49023822174) uploaded both artifacts through OIDC Trusted Publishing.
- [ ] Verify the public PyPI project page, source/wheel artifacts and clean-environment installation. (Project page and both 1.0.0 artifacts with provenance are verified on pypi.org; clean-environment installation remains to be checked.)

## Stable v1.0
- [x] Maintainer confirms mandatory verification and release approval (user confirmation, 2026-12-12).
- [x] Update version metadata and release notes consistently: `pyproject.toml` is now `1.0.0`.
- [x] Run full validation on the exact stable release-candidate commit: CI and Pages both passed on `6049d4e35084974cca5bf1fc373eece8b82483f0`.
- [x] Publish stable GitHub release `v1.0.0` and PyPI package through Trusted Publishing (both published 2026-12-12).
- [ ] Verify public release artifacts and clean-environment installation.

## Release policy
Version `1.0.0` is published on GitHub and PyPI. Do not claim future release or publication steps without direct evidence.
