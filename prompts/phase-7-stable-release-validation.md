# Phase 7 — Stable v1.0 release validation

## Objective

Validate the complete product and authorize a stable v1.0 release only when every release gate is backed by direct, reproducible evidence. This phase is a release-readiness gate, not a deadline-driven promise to publish.

## Rules

- Read `CLAUDE.md`, `prompts/MASTER_PROJECT_PROMPT.md`, `docs/PROGRESS.md`, `docs/MASTER_PLAN.md`, `docs/DECISIONS.md`, `docs/RELEASE_CHECKLIST.md`, `docs/TEST_CASES.md`, and `docs/LINGUISTIC_RULES.md` before work.
- Inspect the current default branch, latest commit, Actions runs, tags, releases, and repository state.
- Do not change branding in `src/nepali_translit/_meta.py`.
- Do not mark a check complete without direct evidence. Record evidence links, commit, environment, or test output as applicable.
- Respect the maintainer's 2026-12-12 confirmation that native Nepali-speaker review and real-desktop GUI testing have already been completed. Do not ask for those activities to be repeated merely to fill missing metadata. Do not invent reviewer identity, detailed case-by-case approved variants, desktop OS or dependency versions. Keep individual corpus rows marked N until case-specific evidence is recorded.
- Do not invent browser verification, Pages configuration, PyPI credentials, or release publication.
- Keep uncertain language behavior provisional. Never make a global `ma` → `मा` substitution: it breaks the pronoun `म`.
- Any language behavior change must have a documented specification and matching Python/JavaScript regression tests.
- Do not publish a stable release while any mandatory gate remains open.

## Required gates and evidence

### A. Linguistic acceptance
1. The maintainer-attested native-speaker review is recorded in `docs/MANUAL_QA_ATTESTATION.md`; treat the review activity as completed.
2. Keep case-by-case corpus markers N until the exact reviewed outputs and accepted variants are available. Do not infer that every row was approved from the general attestation.
3. Review the shipped dictionary and unresolved regional/colloquial cases before stable v1.0.
4. The `ma` limitation is explicitly scoped: sentence-initial pronoun `म`, dictionary-backed known locative fusion only, and conservative behavior for unknown hosts. Keep it documented and covered by parity tests; do not claim general grammar resolution.
5. Never change verification markers without specific evidence.

### B. Automated engineering validation
1. Run the full Python suite, Ruff, source/wheel build, installed-wheel smoke test, and Node.js suite using the commands in the master prompt.
2. Verify Python/JavaScript parity against shared fixtures, protected spans, modes, dictionary precedence, numbers, punctuation, whitespace, and emoji.
3. Confirm CI passes on the exact release candidate commit across Python 3.10–3.13 and Node.js.
4. Record exact commands, test counts, workflow URL, and commit SHA. A prior successful CI run does not validate a later release candidate.

### C. GUI and browser validation
1. The maintainer has attested that the optional desktop GUI was manually tested on a real desktop. Do not request repetition solely to fill OS or dependency metadata.
2. GitHub Pages is enabled with GitHub Actions as source. Latest application-code deployment and browser smoke run 49018074557 succeeded on commit `7f76e7719c4f8a78b27ba12d107b2675e0b81058`; documentation-only head `ebcc714458d78bbfc857b1b4264584bb8ae0050b` passed Pages run 49019204656.
3. The post-deploy Chromium smoke test in `scripts/browser-smoke.mjs` passed on run 49018074557. It verifies HTTP status, phrase conversion, dictionary-backed locative fusion, spelling choices, keyboard activation, personal dictionary persistence/reset, mobile overflow, desktop two-column layout, console errors and failed assets.
4. Mobile and desktop screenshots are uploaded as artifact 16635516883. Screenshots at the same UI revision were visually reviewed; latest deployment used the same UI source with documentation-only changes. Additional human review on the maintainer's own devices is recommended but does not replace or invalidate the automated checks.

### D. Preview and package publication
1. Re-check whether tag `v0.1.0` and its GitHub prerelease exist. At the latest audit on 2026-12-12, no tag or release was found (GitHub refs/tags empty; releases API empty).
2. The configured tag-triggered workflow creates a GitHub prerelease only; inspect workflow behavior before triggering it.
3. Inspect package metadata and any PyPI publishing workflow. Configure trusted publishing/credentials only through GitHub/PyPI settings; never commit tokens.
4. Do not publish to PyPI without explicit maintainer approval and verified credentials.
5. The 0.1.0 preview is not a substitute for stable v1.0 acceptance.

### E. Stable release
1. Complete every mandatory item in `docs/RELEASE_CHECKLIST.md`.
2. Update version metadata and release notes consistently only after approval.
3. Run all checks against the exact stable release candidate.
4. Publish the stable GitHub release and package only with the required permissions and explicit maintainer approval.
5. Verify the published artifacts and installation from the public package index.
6. Update `docs/PROGRESS.md`, `docs/ROADMAP.md`, `docs/RELEASE_CHECKLIST.md`, and `CHANGELOG.md` with evidence.

## Current known blockers

- The maintainer has attested to native-speaker review, but the exact case-by-case approved outputs/variants are not recorded. Individual corpus markers therefore remain N.
- Unknown `host + ma` combinations are not generally resolved; only dictionary-backed locatives are fused.
- Desktop GUI testing is maintainer-attested as complete; environment metadata was not supplied and must not be invented.
- No `v0.1.0` tag or GitHub release was found in the latest API audit.
- PyPI publication has not been performed; exact package-name availability remains unverified (the exact project page could not be opened), and trusted publishing requires external account configuration and confirmation.

## Exit criteria

Phase 7 is complete only when all mandatory checklist items are checked with evidence, release-candidate CI is green, linguistic scope and unresolved limitations are honestly documented, GUI and browser checks are verified, and release artifacts are publicly verified. If a gate requires human access or review, leave the phase open, document the exact blocker and next owner action, and stop without claiming v1.0 readiness.
