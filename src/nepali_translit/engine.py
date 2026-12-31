# SPDX-License-Identifier: LicenseRef-KRB-Source-Available
# Copyright (c) 2026 Khemraj Bhattarai
"""Roman Nepali transliteration engine."""
from __future__ import annotations
import json
import re
from functools import lru_cache
from pathlib import Path
from typing import Literal
Mode=Literal["strict","lenient"]
_DATA=Path(__file__).with_name("data")
@lru_cache(maxsize=4)
def _load(name:str)->dict:
    for path in (_DATA/name,Path(__file__).resolve().parents[2]/"data"/name):
        if path.exists(): return json.loads(path.read_text(encoding="utf-8"))
    raise FileNotFoundError(name)
def _correct_word(word:str)->str:
    """Apply a reviewed exact-word orthography correction, never a substring rewrite."""
    return _load("orthography_corrections.json").get(word,word)
@lru_cache(maxsize=1)
def _compiled_mapping()->tuple[dict[str,str],tuple[str,...]]:
    """Build the combined transliteration map and longest-first token order once."""
    data=_load("mapping.json")
    mapping={**data["vowels"],**data["consonants"],**data["special"]}
    keys=tuple(sorted(mapping,key=len,reverse=True))
    return mapping,keys
def _tokens(text:str,mapping:dict[str,str],keys:tuple[str,...]|None=None)->list[str]:
    if keys is None: keys=tuple(sorted(mapping,key=len,reverse=True))
    out=[]; i=0
    while i<len(text):
        key=next((k for k in keys if text.startswith(k,i)),None)
        if key is None: out.append(text[i]); i+=1
        else: out.append(key); i+=len(key)
    return out
def _word(word:str,mode:Mode)->str:
    data=_load("mapping.json"); v=data["vowels"]; c=data["consonants"]; m=data["matras"]; s=data["special"]
    lower=word.replace("M","ṃ").replace("H","ḥ").lower(); d=_load("dictionary.json")
    if lower in d: return d[lower]
    if mode=="lenient":
        if lower.endswith("chu") and len(lower)>3: lower=lower[:-3]+"chhu"
        elif lower.endswith("chan") and len(lower)>4: lower=lower[:-4]+"chhan"
        elif lower.endswith("cha") and len(lower)>3: lower=lower[:-3]+"chha"
    mapping,keys=_compiled_mapping(); ts=_tokens(lower,mapping,keys); out=[]; i=0
    while i<len(ts):
        t=ts[i]
        if t in c:
            out.append(c[t]); nxt=ts[i+1] if i+1<len(ts) else None
            if nxt in v:
                if nxt!="a": out.append(m[nxt])
                i+=2
            else:
                if nxt in c: out.append("्")
                i+=1
        elif t in v: out.append(v[t]); i+=1
        elif t in s: out.append(s[t]); i+=1
        else: out.append(t); i+=1
    return "".join(out).removesuffix("अ")
_PATTERN=re.compile(r"(\{[^}]*\}|https?://\S+|www\.\S+|[A-Za-z~]+(?:\x27[A-Za-z]+)?|\d+(?:[.,:/-]\d+)*|\s+|[^A-Za-z]+)")
_LOCATIVE=re.compile(r"(?i)\b([a-z]+)(\s+)ma\b")
def translit(text:str,mode:Mode="lenient",user_dict:dict[str,str]|None=None)->str:
    """Convert Roman Nepali, using dictionary-backed fusion for known spaced locatives."""
    if not isinstance(text,str): raise TypeError("text must be a string")
    if mode not in ("strict","lenient"): raise ValueError("mode must be strict or lenient")
    custom={k.lower():v for k,v in (user_dict or {}).items()}; d=_load("dictionary.json")
    def fuse_locative(match:re.Match[str])->str:
        combined=(match.group(1)+"ma").lower()
        if combined in custom: return custom[combined]
        if combined in d: return _correct_word(d[combined])
        return match.group(0)
    prepared=_LOCATIVE.sub(fuse_locative,text)
    def sub(match:re.Match[str])->str:
        token=match.group(0)
        if token in _load("mapping.json")["special"]: return _load("mapping.json")["special"][token]
        if token.startswith("{") or token.startswith(("http://","https://","www.")): return token
        if token[0].isdigit(): return token
        if not token[0].isascii() or not token[0].isalpha():
            special=_load("mapping.json")["special"]
            return "".join(special.get(char,char) for char in token)
        key=token.lower()
        if key in custom: return custom[key]
        converted=d[key] if key in d else _word(token,mode)
        return _correct_word(converted)
    return _PATTERN.sub(sub,prepared)
