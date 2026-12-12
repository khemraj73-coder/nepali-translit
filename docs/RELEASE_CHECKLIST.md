# Release checklist

## Automated checks — latest main
- [x] CI passed on current commit d6e7ea8396081b14a048e5e6d1943f72f5f945a6: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49015481069
- [x] Python 3.10, 3.11, 3.12 and 3.13 matrix jobs all passed.
- [x] pytest: 26 passed; Ruff: all checks passed; source and wheel distributions built; installed-wheel smoke test passed.
- [x] Node.js tests: 24 passed, 0 failed.
- [x] Pages deployment and post-deploy Chromium smoke passed on run 49015481105: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49015481105
- [x] Browser smoke verifies HTTP 200, phrase conversion, word suggestions, mobile overflow, desktop two-column layout, clean console and asset loading.
- [x] Mobile and desktop screenshots captured and visually reviewed; artifact 16634342165 (390×1413 mobile and 1280×923 desktop).

## Manual validation — maintainer-attested
- [x] Native Nepali-speaker review performed (maintainer confirmation, 2026-12-12).
- [x] Optional desktop GUI manually tested on a real desktop (maintainer confirmation, 2026-12-12).
- [x] Attestation and evidence boundaries recorded in [MANUAL_QA_ATTESTATION.md](MANUAL_QA_ATTESTATION.md).
- [ ] Additional human review on the maintainer's own mobile/desktop devices is recommended but not a blocker for the automated layout gate.
- [ ] Optional metadata such as reviewer attribution/date/scope and desktop OS/Python/dependency versions may be added if the maintainer wants a more detailed audit trail. This does not require repeating completed activities.

## Linguistic scope
- [x] Documented the supported behavior and limitation for context-sensitive `ma`: known dictionary-backed locatives fuse; sentence-initial pronoun remains `म`; unknown host combinations are not guessed.
- [x] Added Python/JavaScript regression tests for known locatives, pronoun cases and conservative unknown-host behavior.
- [ ] Expand case-by-case native-speaker evidence before stable v1.0; do not change corpus verification markers without exact reviewed cases.

## Release readiness
- [x] Stable PyPI Trusted Publishing workflow prepared using GitHub OIDC; no token stored.
- [ ] Re-check and publish the v0.1.0 preview release; no tag/release is currently present.
- [ ] Configure PyPI Trusted Publisher externally and confirm package-name ownership/availability.
- [ ] Run full validation on the exact stable release candidate.
- [ ] Publish stable release and verify public release/package artifacts after all gates are satisfied.

## Current evidence and blockers
- CI run 49015481069 passed on d6e7ea8396081b14a048e5e6d1943f72f5f945a6 across Python 3.10–3.13; exact test counts are recorded above.
- Pages deployment and browser-smoke run 49015481105 passed on the same commit.
- Screenshot artifact 16634342165 contains the reviewed mobile and desktop captures.
- Live site: https://khemraj73-coder.github.io/nepali-translit/.
- GitHub Releases returned an empty list and the tags reference lookup returned 404; no v0.1.0 tag/release is confirmed.
- Stable PyPI workflow is prepared at `.github/workflows/publish.yml`; external PyPI Trusted Publisher setup and project ownership are not verified.
- PyPI publication has not been performed.
- Individual corpus rows remain unverified until exact case-by-case native-speaker evidence is recorded.

## Release policy
Version 0.1.0 is a provisional preview. Do not label v1.0 stable until the remaining mandatory gates above are complete and verified. Never commit publishing tokens or claim publication without checking the public artifacts.
