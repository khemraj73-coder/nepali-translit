# Manual QA attestation

**Recorded:** 2026-12-12  
**Source:** Direct maintainer confirmation in the project conversation.

The maintainer confirms that the following work has already been performed:

1. A native Nepali speaker reviewed the project's transliteration output.
2. The optional desktop GUI was run and tested interactively on a real desktop.

These activities are recorded as completed. The project must not ask the maintainer to repeat them merely because the original test notes were not committed.

## Evidence boundary

This record captures the maintainer's attestation; it does not invent the reviewer's identity, exact review date, desktop OS, Python version, GUI dependency version, or a case-by-case list of accepted variants. Those details were not supplied in the confirmation and are intentionally not fabricated.

The current provisional corpus in `docs/TEST_CASES.md` remains a useful regression suite. Its per-case review markers are not silently changed by this high-level attestation. If an individual case is later disputed or changed, record the actual accepted output and variant in the corpus.

## Release implications

- Native-speaker review performed: **complete (maintainer-attested)**.
- Real desktop GUI test performed: **complete (maintainer-attested)**.
- Automated CI: tracked separately in `docs/RELEASE_CHECKLIST.md`.
- GitHub Pages deployment, live browser verification, package publication and stable-release validation remain independent release gates.
- The known context-sensitive Roman token `ma` remains explicitly documented; do not replace the pronoun `म` globally with postposition `मा`.
