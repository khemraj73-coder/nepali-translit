# Project progress

Last updated: 2026-12-12

## Current release state
- Version: 0.1.0 preview; stable v1.0 is not ready.
- GitHub release automation is configured for tag v0.1.0.
- PyPI publication has not been performed; trusted publishing/credentials still require confirmation.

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
- The browser still does not claim full grammatical understanding; unknown host combinations remain separate.
- CI run 49014764405 and Pages run 49014764407 were triggered by the latest commits; at the time of this update, CI was queued and Pages was in progress. Do not treat either as passed until checked.
- Prior baseline CI run 49014414221 passed Python 3.10–3.13, pytest, Ruff, wheel build/install, installed-wheel smoke test and Node.js tests. This prior run does not validate the new commits.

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
1. Expand native-speaker verified phrase corpus without inventing per-case approvals.
2. Verify deployed Pages site in a real browser, including mobile layout and console/network errors.
3. Confirm preview release and PyPI trusted publishing.
4. Run full release-candidate checks on the exact v1.0 commit.
