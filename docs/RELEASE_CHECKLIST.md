# Release checklist

## Verified automated checks

### Latest Phase 7 documentation commit
- [x] GitHub Actions CI passed on commit 3e14a6e8c7d55c9a6f7f4d010a60de604fd992d0: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009389620
- [x] All four Python matrix jobs (3.10, 3.11, 3.12, 3.13) completed successfully.
- [ ] GUI, browser, linguistic review and publication gates remain separate and are not proven by CI.

### Detailed earlier baseline (commit ddbabe61f187351bc5c02e61e8ea4b9e7c14fc74)
- [x] Python tests passed on Python 3.10, 3.11, 3.12 and 3.13 (18 tests per version).
- [x] Ruff reported no issues.
- [x] Wheel and source distribution built successfully.
- [x] Built wheel installed and bundled mapping/dictionary data loaded correctly.
- [x] JavaScript tests passed (15 tests per matrix job), including protected spans, punctuation, numeric values and mode validation.
- [x] README, changelog, citation and version metadata agreed on 0.1.0.
- [x] Preview release notes prepared at docs/releases/v0.1.0.md.

## Mandatory open gates before stable v1.0
- [ ] Native Nepali speaker review of every test corpus case and shipped dictionary entry; record reviewer, date, scope and accepted variants.
- [ ] Written decision for context-sensitive ma behavior; implement and add Python/JavaScript parity tests, or document a reviewed limitation if no reliable rule is agreed.
- [ ] Optional GUI launched and interactively tested on a real desktop; record OS, Python/dependency versions and results.
- [ ] GitHub Pages enabled/configured; successful deployment on the release candidate commit.
- [ ] Deployed browser demo manually tested for conversion, assets, console/network errors and mobile layout.
- [ ] Re-check v0.1.0 tag and GitHub prerelease; create/publish only after maintainer review and approval.
- [ ] Confirm PyPI workflow and trusted publishing configuration without storing credentials in the repository.
- [ ] Explicit maintainer approval for stable release and package publication.
- [ ] Full test/build/CI validation on the exact stable release candidate.
- [ ] Public GitHub release and package artifacts verified after publication.

## Current blockers / evidence
- Latest CI is green on 3e14a6e8c7d55c9a6f7f4d010a60de604fd992d0: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009389620 (all four Python matrix jobs passed; pytest, Ruff, package build, installed-wheel smoke check, and Node.js tests succeeded).
- Latest Pages workflow failed at `actions/configure-pages@v5`: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009389551. Repository Pages configuration/permissions need maintainer/admin action.
- GitHub Releases API returned an empty list; no published preview or stable release was found.
- Linguistic review and interactive GUI/browser tests require real people/environments; no completion is claimed.
- Preview tag/release and PyPI state must be re-checked live before any publication action.

## Release policy
A 0.x preview may be published with explicit provisional-language and testing limitations. Do not label v1.0 stable until every mandatory item above is complete and supported by evidence. Never commit publishing tokens or claim publication without verifying the public artifacts.
