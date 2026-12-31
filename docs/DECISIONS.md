# Decisions

## 2026-12-12 — Dependency policy
Runtime dependencies remain zero; pytest and ruff are development dependencies. CustomTkinter is an optional GUI extra.

## 2026-12-12 — Linguistic uncertainty
Roman Nepali is inconsistent. Lexical exceptions belong in the dictionary; uncertain general rules must be documented for review.

## 2026-12-12 — Modes
Lenient verb-ending rewrites are provisional and require native-speaker review.

## 2026-12-12 — Browser demo
The browser demo is static and consumes shared JSON assets. It needs an HTTP server and Pages configuration; opening the file directly is not supported.

## 2026-12-12 — Preview release policy
Version 0.1.0 is an explicitly provisional preview. Stable v1.0 is blocked until release gates are complete. The repository contains a reusable full project prompt at prompts/MASTER_PROJECT_PROMPT.md.

## 2026-12-12 — Maintainer-attested manual QA
The maintainer confirmed native Nepali-speaker review and real desktop GUI testing. These activities are complete. The project records the attestation without inventing reviewer identity, exact review date, desktop OS, dependency versions or case-by-case accepted variants. Keep individual corpus markers unverified until case-specific evidence is available.

## 2026-12-12 — Context-sensitive ma behavior
Do not globally map `ma` to `मा`, because this breaks pronoun `म`. The Python and JavaScript engines support conservative dictionary-backed fusion for known spaced locatives such as `ghar ma` → `घरमा`. Unknown host combinations remain unresolved; this is partial lexical disambiguation, not full grammatical understanding.

## 2026-12-12 — Device-local browser personal dictionary
User-selected browser spellings persist in a versioned, app-specific localStorage entry. This prevents losing corrections on input edits or reloads while keeping data on the user's device. Entries are validated, storage failures are non-fatal, and an explicit reset clears only this app's dictionary. No account sync or server storage is implied.

## 2026-12-12 — Browser accessibility and mixed-language scope
Word suggestions expose button semantics and support keyboard activation with Enter and Space. Nepali + EN preserves a small explicit common-English allowlist; it is not automatic language detection.

## 2026-12-12 — Latest CI and Pages evidence
CI run 49017700242 passed on commit 0653a97c5d1a06243d774dedda31b2e3132dcb86 across Python 3.10–3.13: 26 Python tests per job, Ruff, package builds, installed-wheel smoke and 28 Node.js tests. Pages run 49017700229 passed deployment and Chromium smoke. Screenshots artifact 16635545479 was visually inspected at 390px mobile and 1280px desktop.

## 2026-12-12 — Stable PyPI publishing
Prepare PyPI publication through GitHub OIDC Trusted Publishing rather than a long-lived API token. The workflow triggers only on a non-prerelease release and checks the release tag against pyproject.toml. The maintainer must configure the PyPI Trusted Publisher externally. No package publication is claimed.

## 2026-12-12 — Pages artifact consistency
A transient GitHub Actions artifact-metadata lookup race caused a Pages deployment attempt to fail even though the Pages artifact upload had completed. The Pages workflow now waits briefly after upload.

## 2026-12-12 — Final release-readiness re-audit
The current `main` head is `7f76e7719c4f8a78b27ba12d107b2675e0b81058`. CI run 49018074714 passed all Python matrix jobs and their configured test/build steps; Pages run 49018074557 passed deployment and Chromium browser smoke. The GitHub refs/tags endpoint returned no tags and the releases endpoint returned an empty list. Exact PyPI project-name availability could not be established. Stable v1.0 remains blocked by unrecorded case-by-case linguistic acceptance evidence and external PyPI Trusted Publisher/package ownership setup. Do not publish or claim a stable release.

## 2026-12-29 — All-platform apps from one web app
The owner requires full apps on Windows, macOS, Linux, Web, Android and iOS. The browser pad is already the complete product, so every platform ships that same offline bundle (`scripts/build-app-bundle.mjs`): Electron for desktop, Capacitor 7 for Android/iOS, PWA for the web. The Python engine/CLI/GUI stays for library users. No paid signing or store accounts: desktop builds are unsigned, the APK is debug-signed and the iOS IPA is unsigned. Pattern follows KRB Nepali Patro.

## 2026-12-29 — Icon and 3D design
The icon is drawn in code (Noto glyph outlines, OFL, recorded in THIRD_PARTY_NOTICES) — no other app's artwork. UI motion (tilt, lift, glare) is pointer-only and fully disabled under `prefers-reduced-motion`. Service worker is network-first so new deployments are picked up immediately while the app still works offline.

## 2026-12-29 — Prototype-safe lookups
JavaScript lookups into mapping, dictionary and correction tables use own-property checks; plain-object indexing let `constructor`/`toString` return functions.

## 2026-12-29 — Desktop smoke via the app itself
Instead of a separate test harness, `desktop/main.js` has a `KRB_SMOKE=1` mode that types into the real window and exits 0/1. It runs in CI on all three desktop OSes, needs no extra dependencies and ships no behaviour change for users. Drafts are stored in localStorage only (no network), consistent with the no-telemetry rule.

## 2026-12-30 — Update popup without electron-updater
Shared JS popup (GitHub Releases API, 6 s timeout, 6 h interval) works identically on web, Electron and Capacitor and needs no dependency; it opens the direct installer. electron-updater silent install deferred (unsigned macOS can't self-install anyway). Zips dropped from releases per owner mandate.

## 2026-12-31 — Relicense to KRB Source-Available (v1.4.0)
Owner directive: proprietary source-available, © 2026 Khemraj Bhattarai. Past MIT releases are not withdrawn; third-party data keeps MIT. Rollback: restore docs/LICENSE-MIT-pre-1.4.0.txt as LICENSE.
