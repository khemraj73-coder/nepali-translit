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
The upstream project code and authored vocabulary are MIT-licensed; this
repository preserves the required attribution and license in
`data/NEPTYPE_ATTRIBUTION.md` and `data/NEPTYPE-MIT-LICENSE.txt`.
Third-party corpus/index data from NepType is not imported.

## Academy-aligned exact-word orthography layer

The separate `data/orthography_corrections.json` map adapts 38 explicit
Section 4 shuddha/ashuddha correction pairs from Varnavinyas. It is applied
only to exact whole-word outputs after Roman-to-Devanagari lexical conversion;
it never rewrites substrings. Python and browser JavaScript load the same JSON.
Custom user-dictionary outputs retain precedence. The upstream MIT attribution
and license are included in `data/VARNAVINYAS_ATTRIBUTION.md` and
`data/VARNAVINYAS-MIT-LICENSE.txt`. This does not implement the complete
Varnavinyas checker or all Nepal Academy rules.

## Confirmed implementation limitation: context-sensitive ma

The dictionary currently maps the standalone token ma to म. This is appropriate in a sentence such as ma ghar jaanchu (म घर जान्छु), but the same Roman token can represent the locative postposition मा, as in ghar ma (घरमा).

Because the current engine processes word tokens independently, it cannot reliably infer this distinction. Do not silently change the global ma mapping to मा; that would break pronoun use. A future fix should use a documented context-aware rule, phrase dictionary, or user correction mechanism and include Python/JavaScript parity tests.

## Further case-level linguistic evidence needed

The maintainer confirmed that native Nepali-speaker review has been performed; see docs/MANUAL_QA_ATTESTATION.md. However, the exact case-by-case approved outputs and accepted variants were not supplied. Therefore, individual rows in docs/TEST_CASES.md remain marked N until their specific review evidence is recorded.

Areas needing explicit examples, accepted variants, or further case-level evidence:

- Multi-syllable schwa deletion.
- The ch/chh convention and verb-ending rewrites.
- Retroflex notation such as T/Th/D/Dh/N.
- Anusvara and chandrabindu notation.
- Long-vowel conventions and alternative Roman spellings.
- Postpositions, inflections, honorifics and sentence-level context.
- Regional and colloquial variants.
- Naturalness and completeness of lexical dictionary entries.

No provisional rule should be presented as universally correct.
