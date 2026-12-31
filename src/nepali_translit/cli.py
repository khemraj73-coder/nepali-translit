# SPDX-License-Identifier: LicenseRef-KRB-Source-Available
# Copyright (c) 2026 Khemraj Bhattarai
"""Command line interface."""
import argparse
import sys
from pathlib import Path
from . import __author__,__version__,translit
def main()->int:
    p=argparse.ArgumentParser(description="Roman Nepali to Devanagari")
    p.add_argument("text",nargs="?"); p.add_argument("--mode",choices=("strict","lenient"),default="lenient")
    p.add_argument("--file",type=Path); p.add_argument("--version",action="version",version=f"%(prog)s {__version__}")
    p.add_argument("--about",action="store_true"); a=p.parse_args()
    if a.about: print(f"nepali-translit {__version__}\nAuthor: {__author__}"); return 0
    if a.file: source=a.file.read_text(encoding="utf-8")
    elif a.text is not None: source=a.text
    elif not sys.stdin.isatty(): source=sys.stdin.read()
    else: p.error("provide text, --file, or stdin")
    print(translit(source.rstrip("\n"),mode=a.mode)); return 0
if __name__=="__main__": raise SystemExit(main())
