# Release checklist

## Verified automated checks on latest main
- [x] CI passed on latest main commit e2dcd7f796995edd35cf23b4426bffce49f5caa4: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009487508
- [x] All four Python matrix jobs (3.10, 3.11, 3.12, 3.13) completed successfully.
- [x] pytest, Ruff, package build, wheel installation, installed-wheel smoke test and Node.js tests passed in every matrix job.
- [ ] GUI, browser, linguistic review record and publication gates are separate from automated CI.

## Manual work confirmed by maintainer
- [x] Maintainer confirmed on 2026-12-12 that a native Nepali-speaker review has been completed.
- [x] Maintainer confirmed on 2026-12-12 that the optional GUI has been tested interactively on a real desktop.
- [ ] Add the linguistic review record (reviewer attribution as consented, date, scope, reviewed rows/dictionary entries, accepted variants and unresolved items); keep corpus N markers until each row is tied to that record.
- [ ] Add the GUI test record (OS, Python and GUI dependency versions, tested actions, outcome and any defects).
These documentation items capture the already-reported work; they are not requests to repeat the review or desktop test.

## Detailed earlier baseline
- [x] Python tests passed on Python 3.10, 3.11, 3.12 and 3.13 (18 tests per version).
- [x] Ruff reported no issues.
- [x] Wheel and source distribution built successfully.
- [x] Built wheel installed and bundled mapping/dictionary data loaded correctly.
- [x] JavaScript tests passed (15 tests per matrix job), including protected spans, punctuation, numeric values and mode validation.
- [x] README, changelog, citation and version metadata agreed on 0.1.0.
- [x] Preview release notes prepared at docs/releases/v0.1.0.md.

## Mandatory open gates before stable v1.0
- [ ] Durable native-speaker review record for every corpus case and shipped dictionary entry, including accepted variants.
- [ ] Written decision for context-sensitive ma behavior; implement and add Python/JavaScript parity tests, or document a reviewed limitation.
- [ ] Record the already-confirmed real desktop GUI test environment and results.
- [ ] GitHub Pages enabled/configured; successful deployment on the release candidate commit.
- [ ] Deployed browser demo manually tested for conversion, assets, console/network errors and mobile layout.
- [ ] Re-check v0.1.0 tag and GitHub prerelease; create/publish only after maintainer review and approval.
- [ ] Confirm PyPI workflow and trusted publishing configuration without storing credentials in the repository.
- [ ] Explicit maintainer approval for stable release and package publication.
- [ ] Full test/build/CI validation on the exact stable release candidate.
- [ ] Public GitHub release and package artifacts verified after publication.

## Current blockers / evidence
- Latest CI is green on e2dcd7f796995edd35cf23b4426bffce49f5caa4: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009487508.
- Pages deployment failed at actions/configure-pages@v5: https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009487558. Repository metadata currently reports has_pages=false; enable Pages in Settings → Pages → Build and deployment → Source → GitHub Actions.
- Maintainer confirmation of native-speaker review and real desktop GUI testing was received 2026-12-12; the repository still needs the structured evidence record and per-case verification markers.
- The latest Releases API audit returned an empty list. Re-check tags/releases before publishing.
- PyPI trusted publishing/credentials need confirmation.

## Release policy
A 0.x preview may be published with explicit provisional-language and testing limitations. Do not label v1.0 stable until every mandatory item above is complete and supported by evidence. Never commit publishing tokens or claim publication without verifying the public artifacts.
