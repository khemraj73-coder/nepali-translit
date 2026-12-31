# SPDX-License-Identifier: LicenseRef-KRB-Source-Available
# Copyright (c) 2026 Khemraj Bhattarai
import re
from pathlib import Path

import nepali_translit


def test_runtime_version_matches_package_metadata():
    root = Path(__file__).resolve().parents[1]
    text = (root / "pyproject.toml").read_text(encoding="utf-8")
    version = re.search(r'^version\s*=\s*"([^"]+)"', text, re.M).group(1)
    assert nepali_translit.__version__ == version


def test_web_app_version_matches_package_metadata():
    root = Path(__file__).resolve().parents[1]
    text = (root / "pyproject.toml").read_text(encoding="utf-8")
    version = re.search(r'^version\s*=\s*"([^"]+)"', text, re.M).group(1)
    web = (root / "web" / "version.js").read_text(encoding="utf-8")
    assert f'APP_VERSION = "{version}"' in web
    assert f'krb-nepali-translit-v{version}' in (root / "web" / "sw.js").read_text(encoding="utf-8")


def test_desktop_app_version_matches_package_metadata():
    import json

    root = Path(__file__).resolve().parents[1]
    text = (root / "pyproject.toml").read_text(encoding="utf-8")
    version = re.search(r'^version\s*=\s*"([^"]+)"', text, re.M).group(1)
    desktop = json.loads((root / "desktop" / "package.json").read_text(encoding="utf-8"))
    assert desktop["version"] == version
