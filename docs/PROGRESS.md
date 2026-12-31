# Project progress

Last updated: 2026-12-31 (v1.4.0)

## Platform status (पूर्ण / आंशिक / छैन)
| Platform | Status | File / where | Notes |
|---|---|---|---|
| Web (PWA) | पूर्ण | GitHub Pages, installable, offline | Full typing pad, suggestions, personal dictionary |
| Windows | आंशिक | `Setup-<v>.exe`, `-win-portable.exe` | Electron, same full app; unsigned; CI launches the window and checks नमस्ते (v1.2.0) |
| macOS | आंशिक | `-mac-arm64/x64.dmg` | Unsigned (right-click → Open); CI launch smoke (v1.2.0) |
| Linux | आंशिक | `.AppImage`, `.deb` (x64, arm64) | CI launch smoke under xvfb (v1.2.0) |
| Android | आंशिक | `-android.apk` (debug-signed) | Capacitor; full app offline; device test pending |
| iOS | आंशिक | `-ios-unsigned.ipa` | Must be signed by the user (no paid account) |

"आंशिक" = built from the full web app in CI but not yet verified running on that OS by automated or manual test.

## Next step (अर्को कदम)
-1. (v1.4.0) Add electron-updater silent install; Android emulator smoke; iOS ipa still depends on macOS runner availability; consider PyPI metadata review for the new license.
0. (v1.3.0) Update popup opens the direct installer; true silent auto-install via electron-updater (latest*.yml are now attached) is still to do. Verify the mandate: startup-time measurement, Android emulator smoke.
1. Desktop smoke is in CI (v1.2.0): once it is green on all three OS in a tagged build, move Windows/macOS/Linux rows to पूर्ण. Next: smoke the packaged AppImage itself.
2. Android emulator smoke (load app, type `namaste`, expect नमस्ते).
3. Desktop niceties: remember window size, native "copy" menu, auto-update from GitHub Releases (electron-updater, free).
4. Engine: Python lenient suffix guards vs JS parity (`chu/cha/chan` length checks), larger regression corpus.

## Current release state
- Package version: 1.2.0 (2026-12-29, apps for all platforms). 1.0.0 released; GitHub release `v1.0.0` and PyPI package `nepali-translit` 1.0.0 were published on 2026-12-12.
- PyPI 1.0.0 artifacts were uploaded through Trusted Publishing (GitHub OIDC) with provenance attestations.
- Remaining work is evidence upkeep: case-by-case native-speaker evidence for linguistic corpus rows.

## Phase status
- [x] Project foundation and governance
- [x] Python engine, dictionary, CLI and optional GUI
- [x] Browser JavaScript engine and parity tests
- [x] Contribution docs and preview-release preparation
- [x] Deployed browser validation, screenshot capture and review
- [x] Device-local browser personal dictionary with reset and persistence tests
- [x] Keyboard-accessible word suggestions
- [x] Phase 7 — stable v1.0 release validation and external release gates (GitHub release and PyPI upload verified)

## Latest verified commit
`228941401b2d64287fba099d7decd36d8b99f733` (v1.0.0 release commit; the PyPI provenance attestation records this commit as the publishing source)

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
1. Record case-specific native-speaker acceptance evidence for corpus rows before marking them verified; keep unsupported rows N.
2. Verify a clean-environment installation from the public PyPI artifacts.

All external publication gates (GitHub release, PyPI upload) were satisfied on 2026-12-12.
