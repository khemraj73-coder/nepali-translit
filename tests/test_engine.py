# SPDX-License-Identifier: LicenseRef-KRB-Source-Available
# Copyright (c) 2026 Khemraj Bhattarai
import pytest
from nepali_translit import translit
from nepali_translit.engine import _correct_word, _load
@pytest.mark.parametrize(("source","expected"),[("ma","म"),("ghar","घर"),("timi","तिमी"),("nepal","नेपाल"),("ramro","राम्रो"),("kaathmaadau","काठमाडौं"),("ma ghar jaanchu","म घर जान्छु"),("namaste","नमस्ते"),("Tapaiko","तपाईंको"),("hajurko","हजुरको"),("sampurna","सम्पूर्ण"),("sampoorna","सम्पूर्ण"),("xa","छ"),("Tapaiko ghar ramro xa","तपाईंको घर राम्रो छ")])
def test_seed_cases(source,expected): assert translit(source)==expected
def test_dictionary_backed_locative_phrase_and_pronoun_are_distinguished():
    assert translit("ghar ma")=="घरमा"
    assert translit("mero ghar ma")=="मेरो घरमा"
    assert translit("ma ghar jaanchu")=="म घर जान्छु"
    assert translit("ra ma")=="र म"
def test_academy_orthography_corrections_apply_exactly():
    corrections=_load("orthography_corrections.json")
    assert len(corrections)==38
    assert _correct_word("महत्व")=="महत्त्व"
    assert _correct_word("सामाग्री")=="सामग्री"
    assert _correct_word("उपरोक्त")=="उपर्युक्त"
    assert _correct_word("महत्वपूर्ण")=="महत्वपूर्ण"
def test_user_dictionary_precedence(): assert translit("namaste",user_dict={"namaste":"नमस्कार"})=="नमस्कार"
def test_strict_and_lenient_modes_differ():
    assert translit("jaanchu", mode="strict") == "जान्चु"
    assert translit("jaanchu", mode="lenient") == "जान्छु"
def test_nasalization_markers():
    assert translit("maM") == "मं"
    assert translit("ma~") == "मँ"
    assert translit("maH") == "मः"
def test_punctuation_and_unicode_nasal_markers():
    assert translit("namaste.") == "नमस्ते।"
    assert translit("maṃ") == "मं"
    assert translit("2026.12") == "2026.12"
def test_preserves_protected_content():
    output=translit("hello {World} https://example.com 2026 😊")
    for part in ("{World}","https://example.com","2026","😊"): assert part in output
def test_invalid_mode():
    with pytest.raises(ValueError): translit("hello",mode="invalid")
def test_non_string():
    with pytest.raises(TypeError): translit(None)
