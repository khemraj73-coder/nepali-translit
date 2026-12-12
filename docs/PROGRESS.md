# Project progress

Last updated: 2026-12-12

## Current release state
- Version: 0.1.0 preview; stable v1.0 is not ready.
- GitHub preview release automation is configured for tag v0.1.0; no tag/release currently exists.
- PyPI publication has not been performed; Trusted Publisher account setup remains external.

## Phase status
- [x] Project foundation and governance
- [x] Python engine, dictionary, CLI and optional GUI
- [x] Browser JavaScript engine and parity tests
- [x] Contribution docs and preview release preparation
- [ ] Phase 7 — stable v1.0 release validation

## Latest verified engineering state
- Extracted browser known-locative phrase detection into the pure helper `findKnownLocativePhrase` in `web/translit.js`.
- Updated `web/app.js` to render known dictionary-backed `host + ma` pairs as one output unit through that helper.
- Added Node.js tests for known `gharma`, multi-space handling, unknown hosts, sentence-initial `ma`, and invalid separators.
- Scoped the `ma` behavior explicitly: known dictionary-backed locatives fuse; unknown hosts remain separate; this is not a full grammar rule.
- Added `scripts/browser-smoke.mjs` using Playwright. The Pages workflow runs Chromium after every deployment and uploads mobile/desktop screenshots.
- Latest CI run 49016098332 passed on commit 66cfc897566345dee3b94f24b352716bfe756b21 across Python 3.10–3.13. It includes pytest (26 passed), Ruff, source/wheel build, installed-wheel smoke test, and Node.js tests (24 passed).
- Latest Pages run 49016098350 passed on the same commit, including deployment and the post-deploy browser-smoke job.
- Screenshot artifact 16634224066 contains mobile (390×1413) and desktop (1280×923) captures. Both were visually reviewed; the layout is responsive, with no mobile horizontal overflow.
- Added a 10-second Pages artifact-metadata propagation wait after the upload step to avoid an intermittent GitHub artifact lookup race during deployment.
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
1. Expand case-by-case native-speaker evidence without inventing approvals; keep unverified rows marked N.
2. Configure PyPI Trusted Publisher externally and confirm package-name ownership/availability.
3. Re-check and publish the v0.1.0 preview release through its configured tag workflow.
4. Run full validation on the exact stable v1.0 release candidate, then publish only after every mandatory gate is complete.
