# Nepali linguistic test corpus

Expected outputs are provisional until each row is individually reviewed. These examples are not a claim that Roman Nepali has one universal spelling convention.

## Basic words and phrases

| Input | Expected output | Area | Native-speaker verified |
|---|---|---|---|
| ma | म | Pronoun | N |
| ghar | घर | Basic noun | N |
| timi | तिमी | Pronoun | N |
| nepal | नेपाल | Proper noun | N |
| jaanchu | जान्छु | Verb ending (lenient mode) | N |
| ma ghar jaanchu | म घर जान्छु | Sentence | N |
| ghar ma | घरमा | Dictionary-backed locative fusion | N |
| mero ghar ma | मेरो घरमा | Dictionary-backed locative fusion | N |
| ramro | राम्रो | Lexical exception | N |
| kaathmaadau | काठमाडौं | Proper noun | N |
| namaste | नमस्ते | Greeting | N |
| tapai | तपाईं | Honorific pronoun | N |
| Tapaiko | तपाईंको | Honorific possessive | N |
| hajurko | हजुरको | Honorific possessive | N |
| sampurna | सम्पूर्ण | Standard spelling | N |
| sampoorna | सम्पूर्ण | Long-vowel variant | N |
| xa | छ | Colloquial Roman spelling | N |
| Tapaiko ghar ramro xa | तपाईंको घर राम्रो छ | Sentence | N |

## Context-sensitive cases

| Input / context | Expected behavior | Notes |
|---|---|---|
| ma ghar jaanchu | म घर जान्छु | Sentence-initial ma remains the pronoun. |
| ghar ma | घरमा | Fused only because the combined dictionary key gharma exists. |
| ra ma | र म | Not fused because rama is not an approved combined dictionary key. |
| unknownhost ma | Unknown host + म | No speculative suffix conversion without a combined dictionary key. |

## Orthography review queue

- Short and long vowels: a/aa, i/ii, u/uu.
- Aspirated/unaspirated consonants and retroflex notation.
- Conjuncts, halanta, anusvara and chandrabindu.
- Schwa deletion in multi-syllable words.
- Inflections, honorifics, regional and colloquial variants.
- Punctuation, abbreviations, dates, decimals and mixed-script text.

## Verification policy

1. Keep rows marked N until an actual native-speaker review is recorded.
2. Record accepted variants with their case-specific evidence.
3. Preserve ambiguity rather than forcing an unsupported correction.
4. Add executable Python and JavaScript parity tests for every approved rule.
