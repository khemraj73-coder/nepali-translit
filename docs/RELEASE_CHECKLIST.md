# Release checklist

## Latest automated verification
- [x] Latest verified application-code commit `7f76e7719c4f8a78b27ba12d107b2675e0b81058` passed CI run 49018074714: all Python 3.10–3.13 jobs completed pytest, Ruff, source/wheel build, installed-wheel smoke and Node.js tests successfully. https://github.com/khemraj73-coder/nepali-translit/actions/runs/49018074714
- [x] Application-code commit passed Pages run 49018074557: deployment and post-deploy Chromium browser-smoke jobs both succeeded. https://github.com/khemraj73-coder/nepali-translit/actions/runs/49018074557
- [x] GitHub API audit on 2026-12-12: no tags found under `refs/tags/`; releases endpoint returned an empty list.
- [x] Documentation-only audit updates passed latest CI run 49019204609 and Pages run 49019204656 on commit `ebcc714458d78bbfc857b1b4264584bb8ae0050b`.
- [x] PyPI publishing workflow hardened: prerelease/draft releases are rejected and stable tags must use `v` plus the exact `pyproject.toml` version.
- [ ] PyPI exact project URL `https://pypi.org/project/nepali-translit/` could not be opened by the available lookup, and search did not return an exact project match. This is not proof of availability; confirm while logged into the maintainer's PyPI account.
- [x] CI run 49019765154 passed on commit `897dae34fc5a3c8e40f63f1dacd04e6cb4b399a3`: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49019765154
- [x] Python 3.10, 3.11, 3.12 and 3.13 matrix jobs all passed on the latest audited code.
- [x] Python tests, Ruff, source/wheel build, installed-wheel smoke and Node.js tests passed on the latest audited code.
- [x] Pages deployment run 49019765152 passed on commit `897dae34fc5a3c8e40f63f1dacd04e6cb4b399a3`: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49019765152
- [x] Browser smoke verifies HTTP 200, conversion, dictionary-backed locative fusion, spelling choices, keyboard activation, personal dictionary persistence/reset, mobile overflow, desktop two-column layout, console errors and failed asset requests.
- [x] Mobile and desktop screenshots captured and visually inspected; artifact 16635801074 is the latest capture.

## Manual validation — maintainer-attested
- [x] Native Nepali-speaker review performed (maintainer confirmation; see [MANUAL_QA_ATTESTATION.md](MANUAL_QA_ATTESTATION.md)).
- [x] Optional desktop GUI manually tested on a real desktop (maintainer confirmation).
- [ ] Additional human review on the maintainer's own mobile/desktop devices is recommended but is not a blocker for the automated layout gate.
- [ ] Optional reviewer attribution, exact review scope, desktop OS and dependency versions may be added if available; do not invent them.

## Linguistic acceptance
- [x] Engineering and language-consistency audit recorded in [LINGUISTIC_REVIEW.md](LINGUISTIC_REVIEW.md).
- [x] Known `ma` behavior is documented and tested: sentence-initial pronoun remains `म`; known dictionary-backed locatives fuse; unknown hosts are not guessed.
- [x] Python and JavaScript regression tests cover known locatives, pronoun cases and conservative unknown-host behavior.
- [x] Strict/lenient mode behavior and its heuristic limitation are documented.
- [ ] Case-by-case native-speaker acceptance evidence remains open. Keep individual corpus verification markers N unless the exact output/variant has been reviewed and recorded.
- [ ] Full linguistic certification of all dictionary entries and every regional/colloquial variant is not claimed.

## Preview and package publication
- [x] Stable PyPI Trusted Publishing workflow prepared using GitHub OIDC; no API token stored.
- [ ] Create the v0.1.0 preview tag/release and verify its GitHub release assets. No tag/release is currently present.
- [ ] Configure PyPI Trusted Publisher (owner, repository, workflow filename and environment) in the maintainer's PyPI account.
- [ ] Confirm the `nepali-translit` package name is available/owned by the maintainer.
- [ ] Publish package only after account setup and release approval; verify public package page and installation.

## Stable v1.0
- [ ] Complete every mandatory item above.
- [ ] Run full validation on the exact stable release-candidate commit.
- [ ] Update version metadata and release notes consistently.
- [ ] Obtain explicit maintainer approval before publication.
- [ ] Publish stable GitHub release and PyPI package only with verified permissions.
- [ ] Verify public release artifacts and clean-environment installation.

## Release policy
Version 0.1.0 remains a provisional preview. Do not label v1.0 stable while any mandatory gate remains open. Do not claim PyPI publication or release-tag creation without direct evidence.
