# Master plan

## Vision
A predictable, lightweight Roman Nepali to Devanagari toolkit for typists and developers.

## Scope
Python API, longest-match rules, built-in and user dictionaries, CLI, optional GUI, JavaScript port, static web demo with a device-local personal dictionary, docs and community workflow.

## Non-goals
Machine translation, grammar correction, speech recognition, cloud dependencies, or claims of perfect disambiguation.

## Architecture
Protected-span scanner -> user dictionary -> built-in dictionary -> longest-match rules. Shared JSON data powers Python and JavaScript. The browser UI uses a pure, tested phrase-boundary helper so known lexical locatives retain context.

## Phases
1. Rule engine and tests.
2. Dictionary and modes.
3. CLI and packaging.
4. Optional GUI.
5. JavaScript and web demo.
6. Community review workflow and preview-release preparation.
7. Stable v1.0 release validation and evidence-backed publication.

## Exit criteria
All tests and CI pass on the release candidate, package builds and installed-wheel resource loading work, Python/JavaScript parity is verified, the maintainer-attested native-speaker review is accurately recorded and case-level outputs are evidenced wherever claimed, GUI interaction is tested on a real desktop (maintainer-attested), GitHub Pages deployment succeeds, a Chromium browser smoke test validates deployed conversion/suggestions/keyboard access/personal dictionary persistence and reset/responsive layout/console and network health, mobile/desktop screenshots are captured and visually reviewed, and every release checklist item is complete. Publication requires maintainer approval and working permissions/credentials.

## Known supported limitation
The short token `ma` is context-sensitive. Sentence-initial `ma` maps to pronoun `म`; a spaced host + `ma` is fused only when the joined lexical key exists in the dictionary (for example `ghar ma` → `घरमा`). Unknown combinations remain conservative. This is explicitly scoped partial lexical disambiguation, not a general grammar rule.

## Release automation
- The preview workflow creates a GitHub prerelease only when the `v0.1.0` tag is pushed.
- The stable PyPI workflow uses GitHub OIDC Trusted Publishing and triggers only for a non-prerelease GitHub release.
- PyPI owner/repository/workflow/environment registration is external and must be completed by the maintainer. No publishing token belongs in the repository.
- A successful workflow is not enough by itself; verify the public release and package artifacts.

## Risks
Roman Nepali has no universal spelling standard. Schwa deletion, vowel length, aspirated consonants and context-sensitive postpositions are ambiguous. Human review and external configuration cannot be replaced by automated CI.

## Reusable master prompt
The complete, copy-ready project continuation prompt is maintained at [prompts/MASTER_PROJECT_PROMPT.md](../prompts/MASTER_PROJECT_PROMPT.md). Start every new AI coding session with that file and then follow [prompts/continue.md](../prompts/continue.md).
