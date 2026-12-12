# Release checklist

## Automated checks — latest main
- [x] Baseline CI passed on commit 1f1a8753a5d804ef3e5900e8c8728dad90210f31: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49010264787
- [x] Python 3.10, 3.11, 3.12 and 3.13 matrix jobs all passed on the baseline.
- [x] pytest, Ruff, package build, wheel installation, installed-wheel smoke test and Node.js tests passed in all baseline matrix jobs.
- [x] GitHub Pages deployment passed on the baseline: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49010264803
- [x] Browser phrase-scanner implementation CI passed on run 49014764405 across Python 3.10–3.13 and Node.js.
- [x] Browser phrase-scanner Pages deployment passed on run 49014764407.
- [x] Chromium smoke workflow added after Pages deployment; first execution pending.
- [ ] Confirm latest main CI and the new post-deploy Chromium smoke job pass on the current commit.

## Manual validation — maintainer-attested
- [x] Native Nepali-speaker review performed (maintainer confirmation, 2026-12-12).
- [x] Optional desktop GUI manually tested on a real desktop (maintainer confirmation, 2026-12-12).
- [x] Attestation and evidence boundaries recorded in [MANUAL_QA_ATTESTATION.md](MANUAL_QA_ATTESTATION.md).
- [ ] Verify deployed live demo visually in a real browser, including mobile layout and console/network errors. Automated Chromium smoke now covers core behavior; manual visual review is still unverified.
- [ ] Optional metadata such as reviewer attribution/date/scope and desktop OS/Python/dependency versions may be added if the maintainer wants a more detailed audit trail. This does not require repeating the completed work.

## Linguistic scope
- [x] Documented the supported behavior and limitation for context-sensitive `ma`: known dictionary-backed locatives fuse; sentence-initial pronoun remains `म`; unknown host combinations are not guessed.
- [x] Added Python/JavaScript regression tests for known locatives, pronoun cases and conservative unknown-host behavior.
- [ ] Expand case-by-case native-speaker evidence before stable v1.0; do not change corpus verification markers without exact reviewed cases.

## Earlier verified baseline
- [x] Python tests passed on Python 3.10, 3.11, 3.12 and 3.13 (18 tests per version in the recorded baseline).
- [x] Ruff reported no issues.
- [x] Wheel and source distribution built successfully.
- [x] Built wheel installed and bundled mapping/dictionary data loaded correctly.
- [x] JavaScript regression tests passed (15 tests per matrix job in the recorded baseline).
- [x] README, changelog, citation and version metadata agreed on 0.1.0.
- [x] Preview release notes prepared.

## Remaining gates before stable v1.0
- [x] Scope context-sensitive `ma` conservatively; do not claim full grammatical disambiguation.
- [x] Enable GitHub Pages in repository Settings → Pages → Build and deployment → Source → GitHub Actions (maintainer confirmed).
- [x] Obtain a successful Pages deployment (run 49010264803; later deployments also succeeded).
- [ ] Verify the live demo visually in a real browser, including mobile layout and console/network errors.
- [ ] Re-check the v0.1.0 tag and GitHub prerelease state; publish only through the configured release process.
- [ ] Confirm PyPI trusted publishing configuration and credentials without storing secrets in the repository.
- [ ] Run full validation on the exact stable release candidate.
- [ ] Verify public release/package artifacts after publication.

## Current evidence and blockers
- Latest fully verified browser phrase-scanner CI: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49014764405.
- Phrase-scanner Pages deployment: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49014764407.
- A post-deploy Chromium smoke test now runs in the Pages workflow; its first run must finish before this gate is marked verified.
- The live site is configured at https://khemraj73-coder.github.io/nepali-translit/. Browser-level manual visual verification remains outstanding.
- The Releases API audit returned no published GitHub release, and the `v0.1.0` tag lookup previously returned 404.
- PyPI publication has not been performed; trusted publishing/credentials need confirmation.

## Release policy
Version 0.1.0 is a provisional preview. Do not label v1.0 stable until the remaining gates above are complete and verified. Never commit publishing tokens or claim publication without checking the public artifacts.
