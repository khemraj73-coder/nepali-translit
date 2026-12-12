# Release checklist

## Automated checks — latest main
- [x] CI passed on commit 1f1a8753a5d804ef3e5900e8c8728dad90210f31: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49010264787
- [x] Python 3.10, 3.11, 3.12 and 3.13 matrix jobs all passed.
- [x] pytest, Ruff, package build, wheel installation, installed-wheel smoke test and Node.js tests passed in all matrix jobs.
- [x] GitHub Pages deployment passed on the same commit: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49010264803
- [x] Pages configure, artifact upload and deploy-pages steps completed successfully.
- [ ] Latest browser phrase-scanner change: CI run 49014764405 pending at documentation update time; verify before marking complete.
- [ ] Latest browser phrase-scanner change: Pages run 49014764407 pending at documentation update time; verify before marking complete.

## Manual validation — maintainer-attested
- [x] Native Nepali-speaker review performed (maintainer confirmation, 2026-12-12).
- [x] Optional desktop GUI manually tested on a real desktop (maintainer confirmation, 2026-12-12).
- [x] Attestation and evidence boundaries recorded in [MANUAL_QA_ATTESTATION.md](MANUAL_QA_ATTESTATION.md).
- [ ] Verify deployed live demo in a real browser, including mobile layout and console/network errors. Automated deployment succeeded; browser verification has not yet been established.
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
- [x] Enable GitHub Pages in repository Settings → Pages → Build and deployment → Source → GitHub Actions (maintainer confirmed).
- [x] Obtain a successful Pages deployment (run 49010264803).
- [ ] Verify the live demo in a real browser, including mobile layout and console/network errors.
- [ ] Re-check the v0.1.0 tag and GitHub prerelease state; publish only through the configured release process.
- [ ] Confirm PyPI trusted publishing configuration and credentials without storing secrets in the repository.
- [ ] Run full validation on the exact stable release candidate.
- [ ] Verify public release/package artifacts after publication.

## Current evidence and blockers
- Latest fully verified baseline CI passed on 1f1a8753a5d804ef3e5900e8c8728dad90210f31: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49010264787.
- Pages deployment passed on the same commit: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49010264803.
- The latest phrase-scanner changes are covered by CI run 49014764405; that run must finish before their validation can be claimed.
- The live site is configured at https://khemraj73-coder.github.io/nepali-translit/. Automated deployment is verified; browser-level rendering has not yet been verified.
- The Releases API audit returned no published GitHub release, and the `v0.1.0` tag lookup previously returned 404.
- PyPI publication has not been performed; trusted publishing/credentials need confirmation.

## Release policy
Version 0.1.0 is a provisional preview. Do not label v1.0 stable until the remaining gates above are complete and verified. Never commit publishing tokens or claim publication without checking the public artifacts.
