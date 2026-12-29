# KRB Nepali Translit (`nepali-translit`)

<img src="assets/icons/icon-rounded.png" alt="KRB Nepali Translit icon" width="96" align="right">

**KRB · Created and maintained by Khemraj Bhattarai**

A lightweight Roman Nepali to Devanagari transliteration engine for Python developers and Nepali typists.

> **v1.0.0 released:** published on GitHub and PyPI on 2026-12-12.

## Apps (all platforms)

Download from the [latest release](https://github.com/khemraj73-coder/nepali-translit/releases/latest):
Windows (`.exe` installer / `.zip`), macOS (`.dmg` / `.zip`, unsigned: right-click → Open),
Linux (`.AppImage` / `.deb`), Android (`.apk`) and iOS (unsigned `.ipa`, sign it yourself).
The [web app](https://khemraj73-coder.github.io/nepali-translit/) can be installed and works offline.
Every app runs locally: no account, no tracking.

## Install the Python library

Install from PyPI:

    pip install nepali-translit

Or install the latest development version directly from GitHub:

    pip install git+https://github.com/khemraj73-coder/nepali-translit.git

## Quick start

    from nepali_translit import translit
    print(translit("ma ghar jaanchu"))
    # म घर जान्छु

## CLI

    nepali-translit "ma ghar jaanchu"
    echo "namaste" | nepali-translit
    nepali-translit --file input.txt

## Browser typing pad

Try the [live Nepali Translit demo](https://khemraj73-coder.github.io/nepali-translit/). The browser pad follows a NepType-inspired workflow with side-by-side Roman input and Nepali output, Nepali + EN / All Nepali modes, example and clear actions, copy feedback, and selectable word-level spelling options, and a personal word dictionary saved privately in that browser on that device. Choices survive reloads and can be cleared; they are not synced between devices. It runs the typing logic locally in your browser; the interface and implementation are original to this project. Every Pages deployment is followed by an automated Chromium smoke test for phrase conversion, spelling suggestions, personal dictionary persistence/reset, mobile/desktop layout, console errors and asset loading.

## Linguistic data and corrections

The lexical dictionary includes 1,652 first-choice spellings adapted from NepType's
MIT-licensed authored preferences. The output pipeline also applies 38 exact-word
orthography corrections adapted from Varnavinyas Section 4, with attribution and
license notices included under `data/`. These resources improve coverage but do
not replace a complete grammar-aware spell checker or native-speaker review.

The short token `ma` is context-sensitive. The engine supports conservative
dictionary-backed locative fusion for known combinations such as `ghar ma` →
`घरमा`, while preserving sentence-initial `ma` → `म`. Unknown combinations are
not guessed, and this is not full grammatical disambiguation. See
[linguistic rules](docs/LINGUISTIC_RULES.md) and [test corpus](docs/TEST_CASES.md).

## Project continuation

The reusable AI coding instructions are saved in
[`prompts/MASTER_PROJECT_PROMPT.md`](prompts/MASTER_PROJECT_PROMPT.md).

## Contact

Khemraj Bhattarai — Khemraj73@gmail.com
