# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Khemraj Bhattarai
import re
from pathlib import Path

import nepali_translit


def test_runtime_version_matches_package_metadata():
    root = Path(__file__).resolve().parents[1]
    text = (root / "pyproject.toml").read_text(encoding="utf-8")
    version = re.search(r'^version\s*=\s*"([^"]+)"', text, re.M).group(1)
    assert nepali_translit.__version__ == version
