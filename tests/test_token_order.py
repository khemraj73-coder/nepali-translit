# SPDX-License-Identifier: LicenseRef-KRB-Source-Available
# Copyright (c) 2026 Khemraj Bhattarai
from nepali_translit.engine import _tokens

def test_tokenizer_keeps_longest_match_precedence():
    mapping={"k":"क","kh":"ख","kha":"खा"}
    assert _tokens("kha",mapping)==["kha"]
    assert _tokens("khk",mapping)==["kh","k"]
