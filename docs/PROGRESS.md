# Project progress

Last updated: 2026-12-12

## Current release state
- Version: 0.1.0 preview; stable v1.0 is not ready.
- Preview notes: docs/releases/v0.1.0.md.
- GitHub release automation is configured for tag v0.1.0.
- No GitHub release was found in the latest Releases API audit; re-check the tag before any release action.
- PyPI publication has not been performed; trusted publishing/credentials still require confirmation.

## Phase status
- [x] Step 0 — project foundation and governance files
- [x] Phase 1 — core mapping engine and tests
- [x] Phase 2 — dictionary, user corrections and strict/lenient modes
- [x] Phase 3 — CLI and packaging
- [x] Phase 4 — optional CustomTkinter GUI implementation
- [x] Phase 5 — JavaScript engine and cross-runtime regression tests
- [x] Phase 6 — community issue templates, contribution docs, preview release notes and automation
- [ ] Phase 7 — stable v1.0 release validation

Phase 7 instructions: prompts/phase-7-stable-release-validation.md. The phase remains open until every gate has repository-recorded evidence and the exact release candidate passes.

## Maintainer-confirmed manual work
On 2026-12-12, the maintainer confirmed in the project conversation that native Nepali-speaker review and real-desktop GUI testing have already been completed. This confirmation is now recorded so the project does not keep treating those activities as never performed.
- The individual corpus rows remain marked N in docs/TEST_CASES.md because the repository does not yet contain a case-by-case review record, accepted variants, or reviewer attribution/date/scope.
- The GUI gate still needs its environment and test-result record (OS, Python/dependency versions, exercised controls and outcome) added to the repository.
- Do not repeat these manual tests solely because the previous progress document lacked the confirmation. Formalize the existing results in the release evidence record when available.

## Latest linguistic corpus audit
- Expanded docs/TEST_CASES.md to 16 provisional basic cases, plus mode-specific cases and a context-sensitive review queue.
- The ma ambiguity remains unresolved in implementation: ma ghar jaanchu means म घर जान्छु, while ghar ma is expected as घरमा; the current token-by-token mapping can produce घर म.
- Do not globally change ma to मा; that would break the pronoun म. A context-aware behavior change needs a defensible written rule and Python/JavaScript parity tests.

## Verified CI on latest main
Latest main commit: e2dcd7f796995edd35cf23b4426bffce49f5caa4.
- CI run https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009487508 completed successfully on the latest main commit.
- All four matrix jobs passed: Python 3.10, 3.11, 3.12 and 3.13.
- Every listed step passed in all four jobs: pytest, Ruff, package build, wheel installation, installed-wheel smoke test, and Node.js tests.
- Pages run https://github.com/khemraj73-coder/nepali-translit/actions/runs/49009487558 failed at actions/configure-pages@v5 before artifact creation/deployment.
- The repository API reports has_pages=false. Pages must be enabled/configured in repository Settings → Pages → Build and deployment → Source → GitHub Actions by an administrator.

## Remaining Phase 7 gates
1. Add a durable linguistic review record identifying reviewer attribution (as consented), date, scope, each verified corpus/dictionary item, accepted variants and unresolved cases; update individual N markers only for reviewed rows.
2. Add the existing desktop GUI test environment and results to the repository.
3. Decide context-sensitive ma behavior; implement only with a defensible specification and Python/JavaScript parity tests, or document a reviewed limitation.
4. Enable GitHub Pages, obtain a successful deployment, and verify the live demo in a real browser, including mobile layout and console/network errors.
5. Re-check and publish the v0.1.0 preview tag/release only after maintainer review.
6. Confirm PyPI trusted publishing and credentials; never store secrets in the repository.
7. Run full release-candidate validation on the exact commit intended for v1.0, then publish and verify stable artifacts with explicit maintainer approval.

## Community
- Issue #1 requests native-speaker review; the maintainer has now confirmed the review was performed. The repository still needs the durable review record described above.
- Issue #2 requests verified dictionary contributions.

## Open linguistic questions
- Canonical Roman spellings for aspirated consonants.
- Retroflex consonant notation.
- General versus dictionary-driven schwa deletion.
- Context-aware postpositions and ambiguous short tokens.
- Regional and colloquial variants.
