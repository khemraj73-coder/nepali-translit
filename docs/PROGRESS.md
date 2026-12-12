# Project progress

Last updated: 2026-12-12

## Current release state
- Version: 0.1.0 preview; stable v1.0 is not ready.
- Preview release automation is configured for tag v0.1.0; no tag/release is confirmed.
- PyPI publication has not been performed; Trusted Publisher account setup remains external.

## Phase status
- [x] Project foundation and governance
- [x] Python engine, dictionary, CLI and optional GUI
- [x] Browser JavaScript engine and parity tests
- [x] Contribution docs and preview release preparation
- [ ] Phase 7 — stable v1.0 release validation

## Latest engineering change — verification pending
- Added a validated, versioned browser personal dictionary in `web/user-dictionary.js`, stored in localStorage on the current browser/device.
- Word choices now persist through normal typing and page reloads; users can explicitly reset this app's saved dictionary without deleting unrelated site storage.
- Invalid entries are ignored; corrupt, blocked or unavailable storage falls back safely.
- Added Node.js tests for persistence, invalid data, storage errors and reset behavior.
- Extended the deployed Chromium smoke test to select a personal spelling, reload the page, verify the choice remains, and reset it to the built-in dictionary result.
- Updated English and Nepali README descriptions. The mixed-language mode preserves a deliberately small common-English allowlist; it is not automatic language detection.
- Commit `e0fae6bb8bf1ec83001b663d69007dba09ee79cb` contains the feature; `32cfbd96998d53efaeb21ad242ddbbd8346462b7` adds the end-to-end browser checks and README updates. CI and Pages runs for the latest commit must be checked before marking this change verified.

## Previously verified engineering state
- CI run 49016265631 passed on commit 2b6a09dc21df4c43045bab79bd7bb56268af5352 across Python 3.10–3.13.
- Pages run 49016265660 passed on the same commit, including deployment and Chromium browser smoke.
- Earlier test baseline: 26 Python tests per matrix job, 24 Node.js tests, Ruff, source/wheel build and installed-wheel smoke.
- Browser screenshot artifact 16634612410 contains mobile (390×1413) and desktop (1280×923) captures; no mobile horizontal overflow and two desktop editor columns.
- Pages workflow waits briefly after artifact upload to avoid a transient GitHub artifact metadata race.
- Stable PyPI Trusted Publishing workflow uses GitHub OIDC; external account setup is not confirmed.

## Manual validation
The maintainer confirmed native Nepali-speaker review and real-desktop GUI testing. Do not ask for these activities to be repeated. Case-by-case variants and environment metadata remain unrecorded.

## Product behavior and limitations
- Side-by-side Roman input and Devanagari output; Nepali + EN and All Nepali modes.
- Example, clear, copy feedback, local-processing notice, and word-level spelling choices.
- Personal browser word choices stay on the current device/browser and are not cloud-synced.
- The typing logic and personal dictionary do not send user text to a server.
- Candidate suggestions are dictionary-backed plus a small explicit ambiguity set for pani; this is not a full contextual language model.
- Known dictionary-backed locative fusion supports examples such as `ghar ma` → `घरमा`; sentence-initial `ma` remains `म`; unknown combinations are not guessed.
- The mixed-language mode uses a small explicit common-English allowlist, not automatic language detection.

## Linguistic data
- 1,652 first-choice Roman spellings adapted from NepType's MIT-licensed authored preferences.
- 38 exact whole-word orthography corrections adapted from Varnavinyas Section 4 with MIT attribution.
- Python and browser JavaScript share the same mapping, dictionary and correction data.

## Remaining release gates
1. Verify the latest personal-dictionary CI and deployed browser smoke run.
2. Expand case-by-case native-speaker evidence without inventing approvals; keep unverified rows marked N.
3. Configure PyPI Trusted Publisher externally and confirm package-name ownership/availability.
4. Re-check and publish the v0.1.0 preview through its configured tag workflow.
5. Run full validation on the exact stable v1.0 release candidate, then publish only after every mandatory gate is complete.
