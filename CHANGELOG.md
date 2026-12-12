# Changelog

## Unreleased
- Confirmed all four Python CI matrix jobs, pytest, Ruff, package build, installed-wheel smoke check, and Node.js tests passed on commit 3e14a6e; Pages deployment still fails at configure-pages.
- Recorded successful four-version CI validation for Phase 7 documentation commit c0e05af; GitHub Pages deployment remains blocked at configure-pages.
- Confirmed the GitHub Releases API currently returns no published releases; preview and stable publication remain outstanding.
- Added an explicit Phase 7 stable-release validation prompt and evidence-based release gates.
- Updated progress, roadmap, decisions and release checklist to distinguish green automated CI from still-pending human, desktop, browser and publication checks.
- Recorded the latest successful CI run and the latest failed GitHub Pages configuration run without claiming stable-release readiness.

## 0.1.0 — 2026-12-12 (preview)
- Added Python 3.10+ transliteration API, JSON mappings and lexical dictionary.
- Added user dictionary overrides, strict/lenient modes and CLI.
- Added optional CustomTkinter GUI and browser JavaScript demo.
- Added anusvara/chandrabindu handling and mapped punctuation.
- Preserved protected brace spans, URLs, numbers, whitespace and emoji.
- Added Python/JavaScript regression tests, installed-wheel verification and CI matrix for Python 3.10–3.13.
- Added reusable master project prompt at prompts/MASTER_PROJECT_PROMPT.md.
- Added preview release notes and tag-triggered GitHub release automation.
- Expanded the provisional Nepali linguistic review corpus and documented context-sensitive ambiguity around ma.
- Linguistic corpus remains provisional; native-speaker review is required before stable v1.0.
