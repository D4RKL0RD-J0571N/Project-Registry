# HubSpot-Opera

## Registry fields

- **Stable ID:** `hubspot-opera-9743dbe`
- **Source path:** `Integraciones HubSpot\HubSpot-Opera`
- **Tentative type:** .NET / Unity project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 34
- Child directories: 9
- Source-like files in scannable subtree: 90 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 30
- Project markers: `readme.md`, `hubspotopera.sln`
- Child locations counted (excluding common generated/dependency paths): 54

## Existing description and features

Project README: `README.md`. Headings: HubSpot - Oracle Opera Cloud Integration Architecture; Overview; Architecture Summary; Technology Stack; Repository Structure

README excerpt:

> This repository contains a validated architecture and reference implementation for a bidirectional synchronization engine connecting Oracle Opera Cloud PMS with HubSpot CRM. Designed to support multi-property deployment, this middleware integration translates hospitality operational data (reservations, profiles, agency allocations) into commercial CRM workflows (Deals, Contacts, Companies), while enforcing strict data governance and deduplication rules. \> **Note**: This repository serves as an architectural prototype and reference implementation. The system follows a decoupled, queue-driven architecture built on modern .NET. - **Inbound (HubSpot → Opera)**: Webhook endpoints ingest Deal Stage changes, validated against eligibility rules (Availability, Data Minimums) before upserting profiles and reservations in Opera via OHIP REST API. - **Outbound (Opera → HubSpot)**: A worker service p

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Saving and persistence:** `src\Opera.Integration.Infrastructure\Persistence`, `src\Opera.Integration.Infrastructure\Persistence\DatabaseMigrator.cs`, `tests\Opera.Integration.UnitTests\Persistence`
- **Managers and services:** `src\Opera.Integration.Domain\Contracts`, `src\Opera.Integration.Domain\Contracts\IDeduplicationService.cs`, `src\Opera.Integration.Domain\Contracts\IMonitoringService.cs`, `src\Opera.Integration.Domain\Contracts\INotificationService.cs`, `src\Opera.Integration.Infrastructure`, `src\Opera.Integration.Infrastructure\InfrastructureServiceExtensions.cs`
- **Networking and integration:** `src\Opera.Integration.Api`, `src\Opera.Integration.Api\Controllers`, `src\Opera.Integration.Api\Controllers\WebhookController.cs`, `src\Opera.Integration.Api\Models`, `src\Opera.Integration.Api\Models\HubSpotWebhookEvent.cs`, `src\Opera.Integration.Api\Security`
- **Data and configuration:** `src\Opera.Integration.Api\Controllers`, `src\Opera.Integration.Api\Controllers\ConfigurationController.cs`, `src\Opera.Integration.Api\Models`, `src\Opera.Integration.Domain\Contracts`, `src\Opera.Integration.Domain\Contracts\IPropertyConfigProvider.cs`, `src\Opera.Integration.Infrastructure\Persistence`

## Documentation assessment

- **Source documentation status:** Existing documentation: 30 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Integraciones HubSpot\HubSpot-Opera\build_output.txt`
- `Integraciones HubSpot\HubSpot-Opera\CLAUDE.md`
- `Integraciones HubSpot\HubSpot-Opera\constitution.md`
- `Integraciones HubSpot\HubSpot-Opera\DEVELOPMENT_PROMPT.md`
- `Integraciones HubSpot\HubSpot-Opera\propuesta_tecnica_integracion_v4.md`
- `Integraciones HubSpot\HubSpot-Opera\README.md`
- `Integraciones HubSpot\HubSpot-Opera\Requerimientos_SOW_v2.md`
- `Integraciones HubSpot\HubSpot-Opera\Requerimientos_SOW_v3.md`
- `Integraciones HubSpot\HubSpot-Opera\roadmap.md`
- `Integraciones HubSpot\HubSpot-Opera\sow_diff.txt`
- `Integraciones HubSpot\HubSpot-Opera\test_error.txt`
- `Integraciones HubSpot\HubSpot-Opera\test_error_final.txt`
- `Integraciones HubSpot\HubSpot-Opera\test_error_schema.txt`
- `Integraciones HubSpot\HubSpot-Opera\test_error_sqlexpress.txt`
- `Integraciones HubSpot\HubSpot-Opera\test_error_v5.txt`
- `Integraciones HubSpot\HubSpot-Opera\test_error_v6.txt`
- `Integraciones HubSpot\HubSpot-Opera\test_failure.txt`
- `Integraciones HubSpot\HubSpot-Opera\test_output.txt`
- Plus 12 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 90 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
