# Release checklist

## Automated checks — latest main
- [x] CI passed on commit 02ea0eacf44950d4a5873ce87cd95555ba37fcba: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009876789
- [x] Python 3.10, 3.11, 3.12 and 3.13 matrix jobs all passed.
- [x] pytest, Ruff, package build, wheel installation, installed-wheel smoke test and Node.js tests passed in all matrix jobs.

## Manual validation — maintainer-attested
- [x] Native Nepali-speaker review performed (maintainer confirmation, 2026-12-12).
- [x] Optional desktop GUI manually tested on a real desktop (maintainer confirmation, 2026-12-12).
- [x] Attestation and evidence boundaries recorded in [MANUAL_QA_ATTESTATION.md](MANUAL_QA_ATTESTATION.md).
- [ ] Optional metadata such as reviewer attribution/date/scope and desktop OS/Python/dependency versions may be added if the maintainer wants a more detailed audit trail. This does not require repeating the completed work.

## Earlier verified baseline
- [x] Python tests passed on Python 3.10, 3.11, 3.12 and 3.13 (18 tests per version in the recorded baseline).
- [x] Ruff reported no issues.
- [x] Wheel and source distribution built successfully.
- [x] Built wheel installed and bundled mapping/dictionary data loaded correctly.
- [x] JavaScript regression tests passed (15 tests per matrix job in the recorded baseline).
- [x] README, changelog, citation and version metadata agreed on 0.1.0.
- [x] Preview release notes prepared.

## Remaining gates before stable v1.0
- [ ] Decide and document the accepted behavior/limitation for context-sensitive `ma`; if behavior changes, add Python/JavaScript parity tests.
- [ ] Enable GitHub Pages in repository Settings → Pages → Build and deployment → Source → GitHub Actions.
- [ ] Obtain a successful Pages deployment and verify the live demo in a real browser, including mobile layout and console/network errors.
- [ ] Re-check the v0.1.0 tag and GitHub prerelease state; publish only through the configured release process.
- [ ] Confirm PyPI trusted publishing configuration and credentials without storing secrets in the repository.
- [ ] Run full validation on the exact stable release candidate.
- [ ] Verify public release/package artifacts after publication.

## Current evidence and blockers
- Latest CI passed on 02ea0eacf44950d4a5873ce87cd95555ba37fcba: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009876789.
- Pages run failed at `actions/configure-pages@v5`: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009876724. Repository metadata reports `has_pages=false`; the repository administrator must enable Pages and choose GitHub Actions as the source.
- The Releases API audit returned no published GitHub release, and the `v0.1.0` tag lookup returned 404.
- PyPI publication has not been performed; trusted publishing/credentials need confirmation.

## Release policy
Version 0.1.0 is a provisional preview. Do not label v1.0 stable until the remaining gates above are complete and verified. Never commit publishing tokens or claim publication without checking the public artifacts.
