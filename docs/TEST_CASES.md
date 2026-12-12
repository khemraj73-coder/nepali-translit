# Nepali linguistic test corpus

All expected outputs below are provisional. The native-speaker verification status is deliberately **N** until a Nepali speaker reviews and confirms each case. These cases are a review corpus, not a claim that Roman Nepali has one universal spelling convention.

## Basic words and phrases

| Input | Expected output | Area | Native-speaker verified |
|---|---|---|---|
| ma | म | Pronoun / lexical exception | N |
| ghar | घर | Basic noun | N |
| timi | तिमी | Pronoun | N |
| nepal | नेपाल | Proper noun | N |
| jaanchu | जान्छु | Verb ending (lenient mode) | N |
| ma ghar jaanchu | म घर जान्छु | Sentence | N |
| ramro | राम्रो | Lexical exception / conjunct | N |
| kaathmaadau | काठमाडौं | Proper noun / lexical exception | N |
| namaste | नमस्ते | Greeting | N |
| tapai | तपाईं | Honorific pronoun | N |
| dhanyabad | धन्यवाद | Conjunct / greeting | N |
| nepali | नेपाली | Demonym / language name | N |
| sanchai | सञ्चै | Conjunct / lexical exception | N |
| ho | हो | Copula | N |
| chha | छ | Verb | N |
| chaina | छैन | Negative verb | N |
| Tapaiko | तपाईंको | Honorific possessive | N |
| hajurko | हजुरको | Honorific possessive | N |
| sampurna | सम्पूर्ण | Standard spelling | N |
| sampoorna | सम्पूर्ण | Long-vowel variant | N |
| xa | छ | Colloquial Roman spelling | N |
| Tapaiko ghar ramro xa | तपाईंको घर राम्रो छ | Sentence / imported lexicon | N |

## Mode-specific cases

| Input | Mode | Expected output | Area | Native-speaker verified |
|---|---|---|---|---|
| jaanchu | strict | जान्चु | Strict consonant mapping | N |
| jaanchu | lenient | जान्छु | Lenient verb-ending rewrite | N |

## Context-sensitive cases requiring a language decision

These are intentionally not assigned a single expected output until context and product behavior are specified.

| Input / context | Competing interpretation | Why review is needed |
|---|---|---|
| ma | म / मा | Pronoun and locative postposition share the same Roman spelling. |
| ma ghar jaanchu | म घर जान्छु | Sentence-initial ma is intended as the pronoun in this example. |
| ghar ma | घरमा | Locative use should normally attach to the preceding noun in standard writing; current token-by-token dictionary handling may produce घर म. |
| ram ma | राममा / राम म… | Could be a locative phrase or the beginning of a different construction. |
| chha / cha | छ / च… | Roman spelling conventions vary and context affects the intended consonant. |

## Orthography and punctuation review queue

Add verified examples for each item before treating the behavior as stable:

- Short and long vowels: a/aa, i/ii, u/uu.
- Aspirated versus unaspirated consonants: k/kh, g/gh, ch/chh, t/th, d/dh, p/ph, b/bh.
- Retroflex contrasts and proposed notation: T/Th, D/Dh, N.
- Conjuncts and halanta: क्ष, ज्ञ, त्र, श्र and other common clusters.
- Schwa deletion in multi-syllable words.
- Anusvara and chandrabindu: ं andँ.
- Postpositions, case markers, honorifics, gender/number agreement and verb forms.
- Regional, colloquial and code-switched expressions.
- Sentence punctuation, abbreviations, dates, decimals and mixed Roman/Devanagari text.

## Verification policy

1. Keep every row marked N until an actual native-speaker review is recorded.
2. Record reviewer approval and any accepted variant in a separate review record or pull request; do not guess who verified a case.
3. When a case has multiple valid forms, document the preferred output and accepted alternatives.
4. Add executable Python and JavaScript regression tests only after the expected output and rule are sufficiently clear.
5. Do not force an ambiguous input to one output without documenting the limitation or providing a user correction mechanism.
