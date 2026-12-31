# Changelog

## [1.4.0] - 2026-12-31
### Added
- Premium About dialog: Khemraj Bhattarai · KRB — Developer • Builder • Innovator, version, privacy, license, shortcuts, manual "Check for updates".
- Theme switch (Auto / Light / Dark), text size A−/A+, and output mode now remembered on this device.
- Paste button and Ctrl/⌘ + Shift + V; character counter; Esc closes the suggestion list.
- SHA256SUMS attached to every release (built from the release's own files).
### Fixed
- Copy now falls back to the legacy clipboard path in webviews where navigator.clipboard is missing.
- Output mode no longer resets to "Nepali + EN" on every reload.
- Header no longer cramps on narrow phones; short landscape screens fit (dialog scrolls).
### Changed
- License is now the KRB Source-Available License (proprietary, © 2026 Khemraj Bhattarai); MIT grant for releases up to v1.3.0 is kept in docs/LICENSE-MIT-pre-1.4.0.txt; third-party data stays MIT.
- Footer/branding updated; engine API (translit, findKnownLocativePhrase, correctOrthography) unchanged.

## [1.3.0] - 2026-12-30
### Added
- In-app update popup from GitHub Releases (direct installer per OS, skip-version, no telemetry); web "Reload" popup for new service-worker versions.
- Quiet offline notice and retry with backoff.
### Changed
- Releases ship direct files only (Setup .exe, portable .exe, .dmg, .AppImage, .deb, .apk, .ipa); zips removed.
- Safe-area insets and dynamic viewport height.

## 1.2.0 – 2026-12-29
- **New:** "Save .txt" button saves the Nepali text as a file (desktop, web); "Share" button appears where the device supports sharing (Android, iOS, modern browsers).
- **New:** your typed Roman text is kept as a device-local draft and restored after a reload or app restart (never sent anywhere).
- **Fix:** Copy/Save/Share with empty output now say so instead of reporting a successful copy.
- **Platforms:** every desktop build in CI now launches the real Electron window, types `namaste` and checks the output is `नमस्ते` (Windows, macOS, Linux) before the files are released. Engine APIs unchanged.

## 1.1.0 – 2026-12-29
- **Apps for every platform:** new `build-apps.yml` packages the offline typing pad as a Windows installer/zip, macOS dmg/zip (unsigned, Apple Silicon + Intel), Linux AppImage/deb (x64 + arm64), Android APK and unsigned iOS IPA; release files are attached automatically.
- **Web app:** installable offline PWA (manifest + network-first service worker), Ctrl/⌘ + Enter copy, dark mode.
- **3D KRB design:** "Himal keycap" interface with pointer tilt and glare, keycap buttons, lifting word chips and cards; all motion off with `prefers-reduced-motion`. Header and footer carry KRB · Khemraj Bhattarai branding.
- **Icon:** original 3D app icon (अ plate, Roman "a" key, KRB sun) generated from code in every platform size.
- **Fix:** browser output no longer leaks JavaScript prototype functions for words like `constructor`, `toString` or `valueOf`.
- **Fix:** `nepali_translit.__version__` now reports the real package version (was 0.1.0); tests keep Python, web and desktop versions in sync.
- **Performance:** longest-first token order is computed once (Python and JavaScript).
- Pages deployment now uses the shared app bundle script (`scripts/build-app-bundle.mjs`). Engine APIs are unchanged.

## 1.0.1 – 2026-12-20
- Synced release-state documentation with reality: GitHub release `v1.0.0` and PyPI `nepali-translit` 1.0.0 (Trusted Publishing with provenance) were already published on 2026-12-12.
- Updated README install instructions to PyPI, plus roadmap, progress and release checklist.
- No code changes.

## 1.0.0 – 2026-12-12 (release candidate)
- Promoted the verified project state to the 1.0.0 release candidate at the maintainer's confirmation.
- Retained the audited transliteration engine, Python package, CLI, optional GUI, browser typing pad and automated validation workflows.
- Publication is pending creation of the matching stable GitHub release and successful PyPI Trusted Publishing upload.


## Unreleased — release-readiness audit
- Re-verified latest main CI (Python 3.10–3.13 matrix) and GitHub Pages deployment/browser smoke; both workflows passed on commit `7f76e7719c4f8a78b27ba12d107b2675e0b81058`.
- Confirmed no Git tags or GitHub releases are currently published. PyPI package-name availability and Trusted Publisher setup remain unverified; stable v1.0 remains blocked by case-level linguistic evidence.

## Unreleased
- Added a validated, device-local personal word dictionary to the browser typing pad; choices survive input edits and page reloads and can be reset independently of other site data.
- Added safe handling for malformed, blocked or unavailable browser storage.
- Made word-level spelling choices keyboard accessible with button semantics, focusability, Enter and Space activation.
- Clarified that Nepali + EN preserves a small explicit common-English allowlist, not automatic language detection.
- Extended Chromium smoke coverage for keyboard interaction, personal dictionary persistence/reset and responsive layouts.
- Added unit tests for personal dictionary persistence, malformed data, storage failures and reset behavior.

## 0.1.0 — 2026-12-12 (preview)
- Added Python 3.10+ transliteration API, JSON mappings and lexical dictionary.
- Added user dictionary overrides, strict/lenient modes and CLI.
- Added optional CustomTkinter GUI and browser JavaScript demo.
- Added anusvara/chandrabindu handling and mapped punctuation.
- Preserved protected spans, URLs, numbers, whitespace and emoji.
- Added Python/JavaScript regression tests, installed-wheel verification and CI matrix for Python 3.10–3.13.
- Added reusable master project prompt at prompts/MASTER_PROJECT_PROMPT.md.
- Added preview release notes and tag-triggered GitHub release automation.
- Expanded the provisional Nepali linguistic review corpus and documented context-sensitive ambiguity around ma.
