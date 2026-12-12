# PyPI trusted publishing setup

The repository now contains `.github/workflows/publish.yml`. It publishes only when a **non-prerelease GitHub release** is marked as released. The workflow uses PyPI Trusted Publishing (GitHub OIDC); no API token is stored in GitHub or committed to this repository.

## Required one-time PyPI account setup

In the PyPI project settings, add a Trusted Publisher with these exact values:

- Owner: `khemraj73-coder`
- Repository: `nepali-translit`
- Workflow filename: `publish.yml`
- GitHub environment: `pypi`

If the project name has not yet been registered, use PyPI's pending-publisher setup if available, or complete the initial ownership/registration step through the maintainer's PyPI account. This repository cannot verify or perform that external account setup.

## Release safety

- The workflow ignores prereleases, including the configured `v0.1.0` preview.
- It checks that the GitHub release tag (without the leading `v`) exactly matches `project.version` in `pyproject.toml`.
- It builds the source distribution and wheel from the tagged release commit.
- It publishes only after a stable GitHub release is marked released.
- Never store PyPI API tokens in repository files or workflow secrets when trusted publishing is available.
- Before any stable release, complete every item in `docs/RELEASE_CHECKLIST.md` and obtain the maintainer's release approval.

## Current status

Workflow prepared in the repository. PyPI Trusted Publisher registration, package-name ownership/availability, and a successful public publication remain unverified. Do not claim PyPI publication until the workflow succeeds and the public project page/artifacts are checked.
