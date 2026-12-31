# SPDX-License-Identifier: LicenseRef-KRB-Source-Available
# Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_license_is_source_available_with_owner_copyright():
    text = (ROOT / "LICENSE").read_text(encoding="utf-8")
    assert "Copyright (c) 2026 Khemraj Bhattarai. All rights reserved." in text
    assert not text.startswith("MIT License")


def test_app_branding_and_no_old_studio_name():
    html = (ROOT / "web" / "index.html").read_text(encoding="utf-8")
    about = (ROOT / "web" / "about.js").read_text(encoding="utf-8")
    assert "Khemraj Bhattarai · KRB — Developer • Builder • Innovator" in html
    assert "Developer • Builder • Innovator" in about
    for path in list((ROOT / "web").glob("*.js")) + [ROOT / "web" / "index.html"]:
        assert "KRB STUDIO" not in path.read_text(encoding="utf-8").upper()


def test_service_worker_caches_new_modules():
    sw = (ROOT / "web" / "sw.js").read_text(encoding="utf-8")
    for name in ("prefs.js", "about.js"):
        assert name in sw
