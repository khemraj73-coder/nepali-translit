# Linguistic review and release evidence

**Review date:** 2026-12-12  
**Scope:** Current transliteration corpus, Python/JavaScript parity tests, shared mapping/dictionary data, exact-word orthography corrections, and documented limitations.  
**Review type:** Engineering and language-consistency audit. This is not represented as an independent human linguist's certification.

## Evidence already supplied by the maintainer

The maintainer attested that a native Nepali speaker reviewed the project output. That high-level review is recorded in [MANUAL_QA_ATTESTATION.md](MANUAL_QA_ATTESTATION.md). The maintainer also attested that the optional desktop GUI was tested on a real desktop.

No reviewer identity, individual annotated examples, accepted variant list, or case-by-case approval record was supplied. This document does not invent those details and does not convert the corpus's `N` markers to `Y`.

## Cases covered by executable regression tests

The same core examples are exercised by Python and JavaScript tests:

| Input | Current expected output | Review note |
|---|---|---|
| `ma` | `म` | Pronoun; never globally rewrite to `मा`. |
| `ghar` | `घर` | Dictionary-backed lexical form. |
| `timi` | `तिमी` | Informal second-person pronoun. |
| `nepal` | `नेपाल` | Proper name. |
| `ma ghar jaanchu` | `म घर जान्छु` | Sentence context preserves pronoun `म`. |
| `ghar ma` | `घरमा` | Fuses only when the combined lexical key exists. |
| `mero ghar ma` | `मेरो घरमा` | Same conservative locative rule. |
| `ra ma` | `र म` | Does not fuse an unknown/unsupported host. |
| `ramro` | `राम्रो` | Lexical exception. |
| `kaathmaadau` | `काठमाडौं` | Proper-name dictionary entry. |
| `namaste` | `नमस्ते` | Greeting. |
| `tapai` / `Tapaiko` | `तपाईं` / `तपाईंको` | Honorific forms. |
| `hajurko` | `हजुरको` | Honorific possessive. |
| `sampurna` / `sampoorna` | `सम्पूर्ण` | Two Roman spellings map to one lexical form. |
| `xa` | `छ` | Colloquial Roman spelling. |
| `jaanchu` (lenient) | `जान्छु` | Heuristic colloquial ending; not universal Roman spelling. |
| `jaanchu` (strict) | `जान्चु` | Mechanical strict-mode output; may not be the preferred standard spelling. |

These are regression expectations, not proof that every Roman Nepali speaker uses the same spelling convention.

## Consistency and safety findings

1. **Pronoun/postposition ambiguity:** The engine does not globally convert `ma` to `मा`. It only fuses a spaced host + `ma` when the combined form exists in the dictionary. Python and JavaScript tests cover the pronoun, known locatives, and conservative unknown-host behavior.
2. **Roman Nepali is not standardized:** The mapping is deterministic and dictionary-led. It cannot infer every retroflex, aspirated, long-vowel, schwa-deletion, regional, or colloquial distinction from Latin text alone.
3. **Lenient verb endings are heuristics:** The `chu/chan/cha` rewrite is explicitly mode-dependent and must not be described as universal grammar.
4. **Exact-word corrections are bounded:** The 38 correction pairs are sourced and attributed separately. They are exact whole-word replacements, not substring or phrase-level grammar rules. A correction can still be context-sensitive in real writing; users should be able to override it with their personal dictionary.
5. **Python/JavaScript parity:** Shared JSON data and parallel regression suites reduce drift. The latest CI matrix also runs both suites.
6. **Mixed-language scope:** English preservation is a small explicit allowlist, not automatic language identification.

## Release decision

- Maintainer-attested native-speaker review: **recorded complete**.
- Maintainer-attested real desktop GUI test: **recorded complete**.
- Engineering audit of current rules and regression coverage: **complete for the scope above**.
- Case-by-case native-speaker sign-off for every provisional corpus row: **not evidenced**.
- Full linguistic certification of all 1,652 dictionary entries and all regional/colloquial variants: **not claimed**.

The project may describe its current behavior and its known limitations accurately. It must not advertise universal or fully context-aware Nepali transliteration. Keep individual corpus review markers unchanged until case-specific human evidence is actually recorded. Stable v1.0 should remain blocked if the release policy requires every provisional case to be individually accepted.
