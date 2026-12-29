# App icon generator

The KRB Nepali Translit icon is drawn in code (no third-party artwork):
a raised 3D plate with the Devanagari letter अ, a Latin "a" key chip and an
arrow showing Roman → Devanagari, the KRB sun from the owner's logo and a small
"KRB" mark.

1. `glyphs.py` extracts glyph outlines from Noto Sans Devanagari Bold and
   Noto Sans Bold (SIL Open Font License 1.1, download from
   https://github.com/notofonts) into `glyphs.json`.
2. `make_svg.py` writes the master SVGs (`assets/icons/*.svg`).
3. `render.py` rasterises them with Playwright Chromium; ImageMagick/Pillow
   then produce every platform size (favicon, PWA 192/512 + maskable,
   apple-touch, Windows `.ico`, macOS `.icns`, Linux PNGs, Android adaptive
   foreground/background, splash).

The generated files are committed, so builds never need the fonts.
