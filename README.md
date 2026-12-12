# nepali-translit

**Created and maintained by Khemraj Bhattarai**

A lightweight Roman Nepali to Devanagari transliteration engine for Python developers and Nepali typists.

## Install

    pip install nepali-translit

## Quick start

    from nepali_translit import translit
    print(translit("ma ghar jaanchu"))
    # म घर जान्छु

## CLI

    nepali-translit "ma ghar jaanchu"
    echo "namaste" | nepali-translit
    nepali-translit --file input.txt

## Desktop GUI

Install the optional GUI extra with `pip install nepali-translit[gui]` and run `python -m nepali_translit.gui`.

## Browser demo

The demo source is in the `web/` directory. GitHub Pages deployment is configured through Actions. In repository Settings → Pages → Build and deployment, select GitHub Actions to activate publishing.

## Modes and corrections

    translit("...", mode="strict")
    translit("...", user_dict={"mero": "मेरो"})

The linguistic rules are provisional; see docs/LINGUISTIC_RULES.md and docs/TEST_CASES.md. Native-speaker verification is still required.

## Contact

Khemraj Bhattarai — Khemraj73@gmail.com

© 2026 Khemraj Bhattarai
