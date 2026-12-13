# Project Registry

Markdown inventory and reuse notes for a future searchable project “backpack” app. The corpus catalogs projects under `D:\Development`, records documentation signals, and helps locate mechanics, features, and implementation patterns from past work.

## Start here

- [Google AI Studio handoff](handoff/README.md)
- [Project candidate index](handoff/projects/index.md)
- [Mechanics and implementation search index](handoff/projects/mechanics-index.md)
- [Verified mechanics and implementations](handoff/projects/verified-implementations.md)
- [Documentation gap review](handoff/inventory/documentation-gap-review.md)
- [Recursive scan report](handoff/scan-report.md)
- [Registry design spec](docs/superpowers/specs/2026-12-10-project-backpack-inventory-design.md)

## Review rules

- Each project recommendation is advisory. The human decides which projects are worth keeping or documenting.
- Evidence labels separate source-reviewed behavior, documentation-based descriptions, and unverified filename or folder clues.
- Project source code is not included. Source paths refer to the original development folders and may only resolve on the original workstation.
- Candidate decisions are intentionally left pending.

## Sharing the handoff

Use the Markdown files in `handoff/` as the corpus for Google AI Studio. Do not upload `handoff/_working/`; it contains an intermediate scan snapshot and generator script.
