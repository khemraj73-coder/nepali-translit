# Linguistic rules and open questions

## Provisional rules currently implemented

- Longest-match tokenization prefers longer Roman sequences such as digraphs and trigraphs.
- Consonants generally carry an inherent vowel unless a following consonant or word-final rule changes the output.
- Final inherent schwa is suppressed by the current engine.
- Lenient mode rewrites common -chu, -cha and -chan endings to aspirated chh forms where intended.
- Lexical exceptions are stored in data/dictionary.json.
- User dictionary entries take precedence over built-in lexical entries.

These are implementation rules, not a claim that every Roman Nepali writer follows the same convention.

## Imported everyday spelling dictionary

The active `data/dictionary.json` includes the first preferred spelling for
1,652 Roman keys from NepType's project-authored common spelling preferences.
The upstream project code and authored vocabulary are MIT-licensed; attribution
and license notices are preserved in `data/NEPTYPE_ATTRIBUTION.md`. Third-party
corpus/index data from NepType is not imported.

## Academy-aligned exact-word orthography layer

The separate `data/orthography_corrections.json` map adapts 38 explicit
Section 4 shuddha/ashuddha correction pairs from Varnavinyas. It is applied
only to exact whole-word outputs after Roman-to-Devanagari lexical conversion;
it never rewrites substrings. Python and browser JavaScript load the same JSON.
Custom user-dictionary outputs retain precedence. Upstream MIT attribution and
license are included in `data/VARNAVINYAS_ATTRIBUTION.md`.

## Dictionary-backed locative fusion

The Roman postposition `ma` is ambiguous: at the start of a sentence it can
mean the pronoun `म`, while after a host word it can mean locative `मा`.
The engine now joins a spaced host + `ma` only when the combined Roman key
exists in the reviewed/imported lexical dictionary (for example `ghar ma`
uses the dictionary key `gharma` and becomes `घरमा`). Unknown combinations
remain unchanged as separate tokens; no global `ma` → `मा` substitution is
performed. This conservative lookup does not resolve every possible host.

## Further case-level linguistic evidence needed

The maintainer confirmed native Nepali-speaker review and real-desktop GUI
testing; see docs/MANUAL_QA_ATTESTATION.md. Exact case-by-case variants remain
unrecorded. Roman Nepali conventions vary, and the current engine is not a
complete grammar-aware spell checker.

Areas needing further evidence:
- Multi-syllable schwa deletion.
- Aspirated consonant conventions and verb-ending rewrites.
- Retroflex notation such as T/Th/D/Dh/N.
- Anusvara and chandrabindu.
- Long-vowel conventions and alternative Roman spellings.
- Postpositions, inflections, honorifics and sentence-level context.
- Regional and colloquial variants.
