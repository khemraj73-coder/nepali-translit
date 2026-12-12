# nepali-translit

**Created and maintained by Khemraj Bhattarai**

A lightweight Roman Nepali to Devanagari transliteration engine for Python developers and Nepali typists.

> **Preview release 0.1.0:** automated CI is green, maintainer-confirmed native-speaker review and real-desktop GUI testing are recorded, and the static browser demo has deployed to GitHub Pages. Per-case linguistic evidence and browser-level verification are still incomplete. This is not a stable 1.0 release.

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

Try the [live Nepali Translit demo](https://khemraj73-coder.github.io/nepali-translit/). The static site is deployed with GitHub Actions from the `web/` directory.

## Modes and corrections

    translit("...", mode="strict")
    translit("...", user_dict={"mero": "मेरो"})

The lexical dictionary includes 1,652 first-choice spellings adapted from NepType's MIT-licensed authored vocabulary; attribution and license are included in `data/`. Roman Nepali conventions vary. Context-sensitive short tokens such as `ma` remain a documented limitation; the engine does not globally substitute the pronoun `म` with the postposition `मा`. See [linguistic rules](docs/LINGUISTIC_RULES.md), [test corpus](docs/TEST_CASES.md), and [manual QA attestation](docs/MANUAL_QA_ATTESTATION.md).

## Project continuation

The complete reusable AI coding instructions are saved in [`prompts/MASTER_PROJECT_PROMPT.md`](prompts/MASTER_PROJECT_PROMPT.md). For a new session, start with [`prompts/continue.md`](prompts/continue.md).

## Contact

Khemraj Bhattarai — Khemraj73@gmail.com

© 2026 Khemraj Bhattarai
