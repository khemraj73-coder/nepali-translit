# SPDX-License-Identifier: LicenseRef-KRB-Source-Available
# Copyright (c) 2026 Khemraj Bhattarai
import sys
from nepali_translit.cli import main

def test_cli_text(monkeypatch, capsys):
    monkeypatch.setattr(sys, "argv", ["nepali-translit", "ma ghar jaanchu"])
    assert main() == 0
    assert capsys.readouterr().out.strip() == "म घर जान्छु"

def test_cli_about(monkeypatch, capsys):
    monkeypatch.setattr(sys, "argv", ["nepali-translit", "--about"])
    assert main() == 0
    output = capsys.readouterr().out
    assert "nepali-translit" in output
    assert "Khemraj Bhattarai" in output

def test_cli_file(tmp_path, monkeypatch, capsys):
    source = tmp_path / "input.txt"
    source.write_text("namaste", encoding="utf-8")
    monkeypatch.setattr(sys, "argv", ["nepali-translit", "--file", str(source)])
    assert main() == 0
    assert capsys.readouterr().out.strip() == "नमस्ते"
