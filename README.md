# nepali-translit

**Created and maintained by Khemraj Bhattarai**

A lightweight Roman Nepali to Devanagari transliteration engine for Python developers and Nepali typists.

> **Preview release 0.1.0:** core CI is green, but the linguistic corpus is still awaiting native-speaker review. This is not a stable 1.0 release.

## Install

The package has not yet been published to PyPI. Install the preview directly from GitHub:

    pip install git+https://github.com/khemraj73-coder/nepali-translit.git

## Quick start

    from nepali_translit import translit
    print(translit("ma ghar jaanchu"))
    # म घर जान्छु

## CLI

    nepali-translit "ma ghar jaanchu"
    echo "namaste" | nepali-translit
    nepali-translit --file input.txt

## Desktop GUI

Install the optional GUI extra with `pip install "nepali-translit[gui] @ git+https://github.com/khemraj73-coder/nepali-translit.git"` and run `python -m nepali_translit.gui`.

## Browser demo

The demo source is in the `web/` directory. GitHub Pages deployment is configured through Actions. In repository Settings → Pages → Build and deployment, select GitHub Actions to activate publishing.

## Modes and corrections

    translit("...", mode="strict")
    translit("...", user_dict={"mero": "मेरो"})

The linguistic rules are provisional; see docs/LINGUISTIC_RULES.md and docs/TEST_CASES.md. Native-speaker verification is still required.

## Project continuation

The complete reusable AI coding instructions are saved in [`prompts/MASTER_PROJECT_PROMPT.md`](prompts/MASTER_PROJECT_PROMPT.md). For a new session, start with [`prompts/continue.md`](prompts/continue.md).

## Contact

Khemraj Bhattarai — Khemraj73@gmail.com

© 2026 Khemraj Bhattarai
