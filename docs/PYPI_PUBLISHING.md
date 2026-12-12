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


## If the package does not exist on PyPI yet

PyPI supports a **pending Trusted Publisher**. Sign in to PyPI and open:

https://pypi.org/manage/account/publishing/

Add a GitHub Actions publisher with these values:

- Project name: `nepali-translit`
- Owner: `khemraj73-coder`
- Repository: `nepali-translit`
- Workflow name: `publish.yml`
- Environment: `pypi`

A pending publisher does **not** reserve the package name. The project is created only when the first trusted upload succeeds; if another account claims the name first, the pending publisher becomes invalid. Confirm the name and account ownership before relying on it.

If the project already exists and is owned by the maintainer, open that project's **Manage → Publishing** page instead and add the same GitHub Actions publisher values.

PyPI's official setup guides:
- Existing project: https://docs.pypi.org/trusted-publishers/adding-a-publisher/
- New project / pending publisher: https://docs.pypi.org/trusted-publishers/creating-a-project-through-oidc/

This account-side step must be completed by the maintainer while signed in. Do not send PyPI passwords or API tokens in chat. Once configured, the GitHub release workflow can authenticate with OIDC and publish without a long-lived PyPI token.
