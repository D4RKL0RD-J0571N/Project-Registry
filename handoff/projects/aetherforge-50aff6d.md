# AetherForge

## Registry fields

- **Stable ID:** `aetherforge-50aff6d`
- **Source path:** `Software Development\AetherForge`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 4
- Child directories: 11
- Source-like files in scannable subtree: 151 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 22
- Project markers: `aetherforge.sln`
- Child locations counted (excluding common generated/dependency paths): 65

## Existing description and features

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Documentation-verified proposed tool architecture

AetherForge is a research and implementation handoff for a local-first Skyrim modding workbench; its current documents describe a proposal, not a verified finished application.

- **Product idea:** a human and coding agents plan, author, inspect, validate, test, package, and document mods through deterministic CLI and MCP tools, with an optional desktop workbench later.
- **Proposed architecture:** modular monolith with shared application services behind CLI/MCP hosts, a typed mod-project model, workflow/build graph, adapter boundaries for plugin/script/asset tools, validation evidence, and local SQLite state.
- **Human review boundary:** changes stage in a project workspace; live game/mod-manager profiles are not mutated or enabled without explicit human approval.
- **Potential reusable implementation pattern:** typed intent + deterministic adapters + provenance/validation, but the current profile has no implementation evidence to claim this system is built.

**Evidence paths:** `docs/00_PROJECT_BRIEF.md`, `docs/04_ARCHITECTURE.md`, `docs/06_CLI_MCP_CONTRACT.md`, `docs/07_VALIDATION_SECURITY.md` under `Software Development\AetherForge`.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Procedural generation and levels:** `tests\AetherForge.Tests\Mutagen`, `tests\AetherForge.Tests\Mutagen\PluginGenerationTests.cs`
- **Saving and persistence:** `tests\AetherForge.Tests\Manifest`, `tests\AetherForge.Tests\Manifest\ManifestSerializationTests.cs`, `tests\AetherForge.Tests\Plans`, `tests\AetherForge.Tests\Plans\ModPlanSerializationTests.cs`
- **Managers and services:** `src\AetherForge.Domain\Contracts`, `src\AetherForge.Domain\Contracts\IBackupManager.cs`, `src\AetherForge.Infrastructure\Staging`, `src\AetherForge.Infrastructure\Staging\TimestampedBackupManager.cs`
- **Networking and integration:** `tests\AetherForge.Tests\Cli`, `tests\AetherForge.Tests\Cli\DoctorCommandIntegrationTests.cs`, `tests\AetherForge.Tests\Cli\ProjectCommandIntegrationTests.cs`
- **Data and configuration:** `src\AetherForge.Application\Models`, `src\AetherForge.Application\Models\BuildReportData.cs`, `src\AetherForge.Application\Models\PlanApplyData.cs`, `src\AetherForge.Application\Models\PlanPreviewData.cs`, `src\AetherForge.Application\Models\PlanValidateData.cs`, `src\AetherForge.Application\Models\ProjectInitData.cs`

## Documentation assessment

- **Source documentation status:** Existing documentation: 22 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Software Development\AetherForge\docs\00_PROJECT_BRIEF.md`
- `Software Development\AetherForge\docs\01_ECOSYSTEM_RESEARCH.md`
- `Software Development\AetherForge\docs\02_EXISTING_TOOLS_AUDIT.md`
- `Software Development\AetherForge\docs\03_REQUIREMENTS.md`
- `Software Development\AetherForge\docs\04_ARCHITECTURE.md`
- `Software Development\AetherForge\docs\05_MOD_PROJECT_MODEL.md`
- `Software Development\AetherForge\docs\06_CLI_MCP_CONTRACT.md`
- `Software Development\AetherForge\docs\07_VALIDATION_SECURITY.md`
- `Software Development\AetherForge\docs\08_ROADMAP_ACCEPTANCE.md`
- `Software Development\AetherForge\docs\09_ANTIGRAVITY_PROMPT.md`
- `Software Development\AetherForge\docs\10_SOURCE_REGISTER.md`
- `Software Development\AetherForge\docs\DEPENDENCIES_AND_LICENSES.md`
- `Software Development\AetherForge\docs\IMPLEMENTATION_PLAN.md`
- `Software Development\AetherForge\docs\MVP_SCOPE.md`
- `Software Development\AetherForge\docs\README.md`
- `Software Development\AetherForge\docs\STATUS.md`
- `Software Development\AetherForge\docs\UPSTREAM_AUDIT.md`
- `Software Development\AetherForge\docs\DECISIONS\ADR-001-target-framework-and-modular-monolith.md`
- Plus 4 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 151 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
