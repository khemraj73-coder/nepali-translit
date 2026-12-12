# Release checklist

## Verified in GitHub Actions (commit 9b9ee0aa)
- [x] Python tests pass on Python 3.10, 3.11, 3.12 and 3.13 (18 tests per version).
- [x] Ruff reports no issues.
- [x] Wheel and source distribution build successfully.
- [x] Built wheel installs and bundled mapping/dictionary data loads correctly.
- [x] JavaScript tests pass (15 tests per matrix job), including protected spans, punctuation, numeric values and mode validation.
- [x] README, changelog, citation and version metadata agree on 0.1.0.
- [x] Preview release notes prepared at docs/releases/v0.1.0.md.

## Still open before stable v1.0
- [ ] Native Nepali speakers review the test corpus and dictionary.
- [ ] GUI interaction verified on a real desktop environment.
- [ ] GitHub Pages demo deployed and browser-tested.
- [ ] Confirm public PyPI release workflow and publishing credentials.
- [ ] Create the GitHub v0.1.0 preview tag/release; this requires a GitHub release/tag action not available through the current connection.

## Release policy
A 0.x preview may be published with explicit provisional-language and testing limitations. Do not label v1.0 stable until all open checks above are complete.
