# Phase 7 — Stable v1.0 release validation

## Objective

Validate the complete product and authorize a stable v1.0 release only when every release gate is backed by direct, reproducible evidence. This phase is a release-readiness gate, not a deadline-driven promise to publish.

## Rules

- Read `CLAUDE.md`, `prompts/MASTER_PROJECT_PROMPT.md`, `docs/PROGRESS.md`, `docs/MASTER_PLAN.md`, `docs/DECISIONS.md`, `docs/RELEASE_CHECKLIST.md`, `docs/TEST_CASES.md`, and `docs/LINGUISTIC_RULES.md` before work.
- Inspect the current default branch, latest commit, Actions runs, tags, releases, and repository state.
- Do not change branding in `src/nepali_translit/_meta.py`.
- Do not mark a check complete without direct evidence. Record the evidence link, commit, reviewer, environment, or test output as applicable.
- Do not invent native-speaker approval, desktop GUI verification, browser verification, GitHub Pages configuration, PyPI credentials, or release publication.
- Keep uncertain language behavior provisional. Never make a global `ma` → `मा` substitution: it breaks the pronoun `म`.
- Any language behavior change must have a documented specification and matching Python/JavaScript regression tests.
- Do not publish a stable release while any mandatory gate remains open.

## Required gates and evidence

### A. Linguistic acceptance
1. Arrange review by at least one competent native Nepali speaker who agrees to be credited or otherwise recorded in the project's review record.
2. Review every current row in `docs/TEST_CASES.md` and the shipped dictionary, including accepted variants and regional/colloquial cases.
3. Record reviewer identity/attribution as consented, date, reviewed scope, approved outputs, corrections, and unresolved items. Never infer review from an issue being opened or a contributor making a suggestion.
4. Resolve the `ma` pronoun/postposition ambiguity only after a written behavior decision. Add sentence-level cases and Python/JavaScript parity tests. If no reliable general rule is agreed, explicitly document the limitation and retain user correction as the supported workaround; do not pretend it is solved.
5. Change verification markers from N only for cases actually reviewed and approved.

### B. Automated engineering validation
1. Run the full Python suite, Ruff, source/wheel build, installed-wheel smoke test, and Node.js suite using the commands in the master prompt.
2. Verify Python/JavaScript parity against shared fixtures, protected spans, modes, dictionary precedence, numbers, punctuation, whitespace, and emoji.
3. Confirm CI passes on the exact release candidate commit across Python 3.10–3.13 and Node.js.
4. Record exact commands, test counts, workflow URL, and commit SHA. A prior successful CI run does not validate a later release candidate.

### C. GUI and browser validation
1. Install the optional GUI extra in a supported desktop environment.
2. Launch the GUI and manually test input, conversion, copy, clear/reset, mode selection, error handling, and window usability. Record OS, Python version, dependency version, and evidence.
3. Enable GitHub Pages in repository Settings → Pages → Build and deployment → GitHub Actions, if the maintainer has access.
4. Confirm the Pages workflow succeeds on the release candidate commit.
5. Open the deployed URL in a real browser and test conversion, assets, console/network errors, and mobile layout. A successful build job alone is not browser verification.

### D. Preview and package publication
1. Verify whether tag `v0.1.0` and its GitHub prerelease exist. If absent, the maintainer may create them through GitHub Releases after reviewing `docs/releases/v0.1.0.md`.
2. Inspect package metadata, distribution files, and the PyPI publishing workflow. Configure trusted publishing/credentials only through GitHub/PyPI settings; never commit tokens.
3. Do not publish to PyPI without explicit maintainer approval and verified credentials.
4. The 0.1.0 preview is not a substitute for stable v1.0 acceptance.

### E. Stable release
1. Complete every mandatory item in `docs/RELEASE_CHECKLIST.md`.
2. Update version metadata and release notes consistently only after approval.
3. Run all checks against the exact release tag candidate.
4. Publish the stable GitHub release and package only with the required permissions and explicit maintainer approval.
5. Verify the published artifacts and installation from the public package index.
6. Update `docs/PROGRESS.md`, `docs/ROADMAP.md`, `docs/RELEASE_CHECKLIST.md`, and `CHANGELOG.md` with evidence.

## Current known blockers at phase start

- The test corpus and dictionary have not been reviewed by a native Nepali speaker; expected outputs remain provisional.
- The context-sensitive `ma` behavior has no approved specification.
- GUI implementation exists, but interactive desktop testing is not evidenced.
- GitHub Pages deployment fails at `actions/configure-pages@v5`; Pages must be enabled/configured by a repository administrator, then deployment and browser behavior verified.
- The v0.1.0 preview tag/release and PyPI publication were previously recorded as not published; re-check live GitHub state before acting.
- PyPI publishing credentials/workflow need confirmation.

## Exit criteria

Phase 7 is complete only when all mandatory checklist items are checked with evidence, the release candidate CI is green, the native-speaker review is recorded, GUI and browser checks are verified, and the stable release artifacts are publicly verified. If a gate requires human access or review, leave the phase open, document the exact blocker and next owner action, and stop without claiming v1.0 readiness.
