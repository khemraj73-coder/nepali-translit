# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Khemraj Bhattarai
"""Roman Nepali to Devanagari transliteration."""
from ._meta import __author__,__email__,__tagline__,__version__
from .engine import translit
__all__=["translit","__version__","__author__","__email__","__tagline__"]
