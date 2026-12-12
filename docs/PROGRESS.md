# Project progress

Last updated: 2026-12-12

## Current release state
- Version: 0.1.0 preview; stable v1.0 is not ready.
- GitHub release automation is configured for tag v0.1.0; no tag/release currently confirmed.
- PyPI publication has not been performed; Trusted Publisher account setup remains external.

## Phase status
- [x] Project foundation and governance
- [x] Python engine, dictionary, CLI and optional GUI
- [x] Browser JavaScript engine and parity tests
- [x] Contribution docs and preview release automation
- [ ] Phase 7 — stable v1.0 release validation

## Latest engineering update
- Extracted browser known-locative phrase detection into the pure helper `findKnownLocativePhrase` in `web/translit.js`.
- Updated `web/app.js` to render known dictionary-backed `host + ma` pairs as one output unit through that helper.
- Added Node.js tests for known `gharma`, multi-space handling, unknown hosts, sentence-initial `ma`, and invalid separators.
- Scoped the `ma` behavior explicitly: known dictionary-backed locatives fuse; unknown hosts remain separate; this is not a full grammar rule.
- Added `scripts/browser-smoke.mjs` using Playwright and extended the Pages workflow to run Chromium against the deployed site after every deployment.
- Browser smoke passed on run 49015099907. The logged assertions cover conversion, phrase fusion, suggestions, mobile layout, desktop layout and clean console/network.
- Pages deploy and browser smoke passed on run 49015122903.
- CI passed on commit dd75eae5594fdcf5b4853ae40efa2b73b037d1f8, run 49015198756, across Python 3.10–3.13 with pytest, Ruff, build, wheel installation, smoke test and npm tests.
- Latest Pages run 49015198725 is still completing at the time of this update.
- Added a stable-release-only PyPI Trusted Publishing workflow using GitHub OIDC and documented the one-time external setup in `docs/PYPI_PUBLISHING.md`. No token is stored and no publication was attempted.

## Manual validation
The maintainer confirmed native Nepali-speaker review and real-desktop GUI testing on 2026-12-12. Do not ask for these activities to be repeated. Case-by-case variants and environment metadata remain unrecorded.

- Side-by-side Roman input and Devanagari output, responsive for mobile.
- Nepali + EN and All Nepali output modes.
- Example, clear, copy feedback, local-processing privacy indicator and word-level spelling choices.
- Browser app loads local dictionary and correction data; the typing logic does not send user text to a server.
- Interface and code are original; no NepType source code or brand assets were copied.
- Candidate suggestions are dictionary-backed plus a small explicit ambiguity set for pani; this is not a full contextual language model.

## Linguistic accuracy improvements
- Imported 1,652 first-choice Roman spellings from NepType's MIT-licensed authored preferences.
- Added local mappings for hajurko, sampurna, sampoorna, Tapaiko and xa.
- Added 38 exact whole-word orthography corrections adapted from Varnavinyas Section 4 with MIT attribution.
- Added dictionary-backed locative fusion: ghar ma → घरमा, while sentence-initial ma remains म.
- Python and browser JavaScript share the same dictionary and orthography rules.

## Remaining release gates
1. Confirm latest Pages run 49015198725 completes successfully.
2. Human visual review of the deployed demo remains optional/unverified; automated Chromium behavior/layout checks passed.
3. Expand case-by-case native-speaker evidence without inventing approvals.
4. Configure PyPI Trusted Publisher and confirm package ownership/availability.
5. Re-check preview release/tag and run exact stable-release validation before any publication.
