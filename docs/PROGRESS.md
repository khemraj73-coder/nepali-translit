# Project progress

Last updated: 2026-12-12 (linguistic and release audit)

## Current release state
- Package version: 0.1.0 preview; stable v1.0 is not ready.
- No v0.1.0 Git tag or GitHub release has been created.
- PyPI publication has not been performed; Trusted Publisher account setup and package-name ownership remain unverified.

## Phase status
- [x] Project foundation and governance
- [x] Python engine, dictionary, CLI and optional GUI
- [x] Browser JavaScript engine and parity tests
- [x] Contribution docs and preview-release preparation
- [x] Deployed browser validation, screenshot capture and review
- [x] Device-local browser personal dictionary with reset and persistence tests
- [x] Keyboard-accessible word suggestions
- [ ] Phase 7 — stable v1.0 release validation and external release gates

## Latest verified commit
`048162035c81edc813147929b4db833764d5c191` (latest main; linguistic review, release checklist and PyPI setup documentation)

- Application-code commit `7f76e77` CI run 49018074714 passed all four Python matrix jobs (3.10, 3.11, 3.12 and 3.13); each job completed pytest, Ruff, sdist/wheel build, installed-wheel smoke and Node.js test steps successfully. Latest documentation-only commit `ebcc714` CI run 49019204609 also passed.
- Each Python matrix job passed 26 tests, Ruff, source/wheel builds and installed-wheel smoke test.
- Node.js suite passed 28 tests (0 failures).
- Application-code commit Pages run 49018074557 passed both deployment and post-deploy Chromium smoke jobs. Latest documentation-only commit Pages run 49019204656 also passed.
- Browser smoke verifies conversion, known locative phrase fusion, selectable alternatives, keyboard activation with Enter, personal dictionary persistence across reload, reset to built-in output, mobile no-overflow, desktop two-column layout, clean console and network.
- Screenshot artifact 16635545479 contains mobile and desktop captures; both were visually inspected. Mobile viewport: 390px wide; desktop viewport: 1280px wide.
- Live demo: https://khemraj73-coder.github.io/nepali-translit/.

## Product behavior
- Python 3.10+ API, CLI, optional CustomTkinter desktop GUI, browser JavaScript and static web typing pad.
- Browser offers Nepali + EN and All Nepali modes, example, clear, copy, selectable spelling choices and local-processing indicator.
- Nepali + EN preserves a small explicit list of common English words; it is not automatic language detection.
- Browser personal word choices are validated and saved in localStorage on the current browser/device. They survive reloads and can be reset; they are not cloud-synced.
- Typed text and personal dictionary entries are not sent to a server by the browser app.
- Suggestions are dictionary-backed plus a small explicit ambiguity set for pani; this is not a full contextual language model.
- Known dictionary-backed locative fusion supports examples such as `ghar ma` → `घरमा`; sentence-initial `ma` remains `म`; unknown combinations are not guessed.

## Linguistic data and limitations
- 1,652 first-choice Roman spellings adapted from NepType's MIT-licensed authored preferences.
- 38 exact whole-word orthography corrections adapted from Varnavinyas Section 4 with MIT attribution.
- Python and browser JavaScript share the same mapping, dictionary and correction data.
- Native Nepali-speaker review and real desktop GUI testing are maintainer-attested as completed.
- Engineering and language-consistency audit recorded in `docs/LINGUISTIC_REVIEW.md`; the audit covers current regression cases, ambiguity handling, strict/lenient behavior and scope limitations.
- Maintainer-attested native-speaker review remains recorded as complete. Exact case-by-case reviewer outputs and accepted variants are not recorded; corpus rows remain N. Do not invent linguistic verification.

## Remaining release gates
1. Complete the maintainer-side PyPI Trusted Publisher setup using `docs/PYPI_PUBLISHING.md`; confirm package-name availability/ownership. A pending publisher does not reserve the name before the first successful upload.
2. Optional: create and verify the v0.1.0 GitHub prerelease/tag; current Git refs query returned no tags and releases API returned an empty list. The connected GitHub actions available here do not include tag/release creation.
3. Record case-specific native-speaker acceptance evidence for corpus rows before marking them verified; keep unsupported rows N.
4. Run full validation on the exact stable v1.0 release candidate.
5. Publish stable v1.0 only after all mandatory gates and explicit release approval.
