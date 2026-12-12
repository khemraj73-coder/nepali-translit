# Changelog

## Unreleased
- Expanded the shared Python/browser lexical dictionary with 1,652 first-choice entries from NepType's MIT-licensed authored spelling preferences, preserving upstream attribution and license notices.
- Added local corrections for `hajurko` → `हजुरको` and `sampurna` / `sampoorna` → `सम्पूर्ण`, plus regression tests for `Tapaiko`, `xa` and the full phrase.
- Recorded successful GitHub Pages deployment and the public browser-demo URL.
- Updated English and Nepali READMEs, roadmap, decisions, progress and release checklist to reflect current CI/Pages evidence.
- Kept context-sensitive `ma` behavior unchanged as a documented limitation; no unsupported global substitution was introduced.
- Updated Phase 7 instructions to respect maintainer-attested native-speaker review and desktop GUI testing without inventing per-case or environment metadata.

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
