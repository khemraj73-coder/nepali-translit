# Release checklist

## Automated checks — latest main
- [x] CI passed on commit dd75eae5594fdcf5b4853ae40efa2b73b037d1f8: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49015198756
- [x] Python 3.10, 3.11, 3.12 and 3.13 matrix jobs all passed.
- [x] pytest, Ruff, package build, wheel installation, installed-wheel smoke test and Node.js tests passed in all matrix jobs.
- [x] Chromium smoke test passed on deployed Pages app (run 49015099907, browser-smoke job).
- [x] Pages deployment passed on run 49015122903; its browser-smoke job also completed successfully.
- [ ] Confirm final Pages run 49015198725 completes successfully on commit dd75eae5594fdcf5b4853ae40efa2b73b037d1f8.

## Manual validation — maintainer-attested
- [x] Native Nepali-speaker review performed (maintainer confirmation, 2026-12-12).
- [x] Optional desktop GUI manually tested on a real desktop (maintainer confirmation, 2026-12-12).
- [x] Attestation and evidence boundaries recorded in [MANUAL_QA_ATTESTATION.md](MANUAL_QA_ATTESTATION.md).
- [ ] Optional human visual review of the deployed page on a real browser/device. Automated Chromium functional/layout smoke passed; manual aesthetic review is not established.
- [ ] Optional metadata such as reviewer attribution/date/scope and desktop OS/Python/dependency versions may be added if the maintainer wants a more detailed audit trail. This does not require repeating the completed work.

## Linguistic scope
- [x] Documented the supported behavior and limitation for context-sensitive `ma`: known dictionary-backed locatives fuse; sentence-initial pronoun remains `म`; unknown host combinations are not guessed.
- [x] Added Python/JavaScript regression tests for known locatives, pronoun cases and conservative unknown-host behavior.
- [ ] Expand case-by-case native-speaker evidence before stable v1.0; do not change corpus verification markers without exact reviewed cases.

## Earlier verified baseline
- [x] Python tests passed on Python 3.10, 3.11, 3.12 and 3.13.
- [x] Ruff reported no issues.
- [x] Wheel and source distribution built successfully.
- [x] Built wheel installed and bundled mapping/dictionary data loaded correctly.
- [x] JavaScript regression tests passed.
- [x] README, changelog, citation and version metadata agreed on 0.1.0.
- [x] Preview release notes prepared.

## Remaining gates before stable v1.0
- [x] Scope context-sensitive `ma` conservatively; do not claim full grammatical disambiguation.
- [x] Enable GitHub Pages in repository Settings → Pages → Build and deployment → Source → GitHub Actions (maintainer confirmed).
- [x] Obtain successful Pages deployment and Chromium smoke test.
- [ ] Human visual review of the live demo on a real browser/device.
- [ ] Re-check the v0.1.0 tag and GitHub prerelease state; publish only through the configured preview process.
- [x] Prepare PyPI Trusted Publishing workflow using GitHub OIDC; no token stored.
- [ ] Configure PyPI Trusted Publisher externally and confirm package-name ownership/availability.
- [ ] Run full validation on the exact stable release candidate.
- [ ] Publish stable release and verify public release/package artifacts after all gates are satisfied.

## Current evidence and blockers
- Latest full CI run passed on dd75eae5594fdcf5b4853ae40efa2b73b037d1f8: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49015198756.
- Browser smoke passed on run 49015099907; the log confirms phrase conversion, suggestions, mobile layout, desktop layout, and clean console/network.
- Pages deployment and browser smoke passed on run 49015122903.
- A newer Pages run 49015198725 is still completing for the latest main commit.
- Live site: https://khemraj73-coder.github.io/nepali-translit/.
- No GitHub releases were found and the tag refs lookup returned 404; no v0.1.0 tag/release is currently confirmed.
- Stable PyPI publish workflow is prepared at `.github/workflows/publish.yml`; external PyPI Trusted Publisher setup and project ownership are not verified.
- PyPI publication has not been performed.

## Release policy
Version 0.1.0 is a provisional preview. Do not label v1.0 stable until the remaining gates above are complete and verified. Never commit publishing tokens or claim publication without checking the public artifacts.
