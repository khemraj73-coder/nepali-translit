# PyPI trusted publishing setup

The repository contains `.github/workflows/publish.yml`. It publishes only when a **non-prerelease GitHub release** is marked as released. The workflow uses PyPI Trusted Publishing (GitHub OIDC); no API token is stored in GitHub or committed to this repository.

## Publisher configuration

The maintainer has confirmed that a **pending Trusted Publisher** is now configured in PyPI with:

- Project name: `nepali-translit`
- Owner: `khemraj73-coder`
- Repository: `nepali-translit`
- Workflow filename: `publish.yml`
- GitHub environment: `pypi`

This is a pending publisher, not an active publisher for an existing PyPI project. A pending publisher does **not** reserve the package name. The project is created only when the first trusted upload succeeds; if another account claims the name first, the pending publisher becomes invalid. The maintainer subsequently confirmed package-name availability/ownership (user confirmation, 2026-12-12); the pending publisher still does not reserve the name.

## Release safety

- GitHub prereleases are ignored by the publishing workflow; a prerelease can be used for preview validation without uploading to PyPI.
- The workflow checks that a stable GitHub release tag (without the leading `v`) exactly matches `project.version` in `pyproject.toml`.
- It builds the source distribution and wheel from the tagged release commit.
- It publishes only after a stable, non-prerelease GitHub release is marked as released.
- Never store PyPI API tokens in repository files or workflow secrets when trusted publishing is available.
- Before any stable release, complete every mandatory item in `docs/RELEASE_CHECKLIST.md` and obtain the maintainer's release approval.

## Current status

The GitHub OIDC workflow is prepared and the maintainer has confirmed the pending publisher configuration. The maintainer has confirmed that all release prerequisites are verified and approved proceeding with version 1.0.0. The matching GitHub tag/release and PyPI upload are still pending direct verification. Do not claim publication until the workflow succeeds and the public project page and uploaded artifacts are checked.

## Official PyPI guides

- Existing project: https://docs.pypi.org/trusted-publishers/adding-a-publisher/
- New project / pending publisher: https://docs.pypi.org/trusted-publishers/creating-a-project-through-oidc/

Do not send PyPI passwords or API tokens in chat. The pending publisher is configured in the maintainer's PyPI account; future publishing uses GitHub OIDC without a long-lived PyPI token.
