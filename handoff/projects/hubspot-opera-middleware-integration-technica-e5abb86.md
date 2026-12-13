# HubSpot-Opera Middleware Integration Technical Demo

## Registry fields

- **Stable ID:** `hubspot-opera-middleware-integration-technica-e5abb86`
- **Source path:** `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo`
- **Tentative type:** .NET / Unity project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 8
- Child directories: 10
- Source-like files in scannable subtree: 68 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 30
- Project markers: `readme.md`, `hubspotopera.sln`
- Child locations counted (excluding common generated/dependency paths): 46

## Existing description and features

Project README: `README.md`. Headings: HubSpot-Opera Middleware Integration; Overview; Architecture; Clean Architecture Layers; Key Features; 1. Resilient Integration; 2. Data Transformation (Object-Path Mapper); 3. Background Sync Engine; Core Service Contracts & Industry Compliance; IOracleClient

README excerpt:

> This C# .NET 9 middleware solution provides resilient integration between Oracle Hospitality OHIP API and HubSpot CRM, following Clean Architecture principles. - **HubSpotOpera.Core**: Domain models, interfaces, and business logic - **HubSpotOpera.Infrastructure**: HTTP clients, circuit breakers, and external integrations - **HubSpotOpera.SyncEngine**: Background processing and idempotency management - **HubSpotOpera.Api**: Web API endpoints and configuration - **HubSpotOpera.Tests**: Unit tests and integration tests - **Circuit Breaker Pattern**: 5% error rate threshold using Polly - **Retry Logic**: Exponential backoff for failed requests - **Health Checks**: Monitoring service availability - **Complex Nested Object Mapping**: Oracle's nested structure to flat HubSpot contacts - **ProfileID as String**: Maintains string type throughout the stack as per specification - **AutoMapper Inte

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Saving and persistence:** `HubSpotOpera.Infrastructure\Persistence`
- **Managers and services:** `HubSpotOpera.Core\Interfaces`, `HubSpotOpera.Core\Interfaces\IMapperService.cs`, `HubSpotOpera.Core\Services`, `HubSpotOpera.Core\Services\MapperService.cs`, `HubSpotOpera.SyncEngine\Services`, `HubSpotOpera.SyncEngine\Services\MessageQueueService.cs`
- **Networking and integration:** `HubSpotOpera.Api`, `HubSpotOpera.Core\Models`, `HubSpotOpera.Core\Models\SyncOperation.cs`, `HubSpotOpera.Infrastructure\Clients`, `HubSpotOpera.Infrastructure\Clients\IOracleApiClient.cs`, `HubSpotOpera.SyncEngine`
- **Data and configuration:** `HubSpotOpera.Core\Models`, `HubSpotOpera.Tests\Specs`, `HubSpotOpera.Tests\Specs\OracleDataTypesTests.cs`, `HubSpotOpera.Tests\Specs\OracleSchemaComplianceTests.cs`, `specs\000-oracle-mock-schema`

## Documentation assessment

- **Source documentation status:** Existing documentation: 30 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\instructions.txt`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\README.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\architecture_review_3_12_2026.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\DEVELOPMENT_PROMPT.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Integration-Ignition-Case-Study.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Integration-Ignition-Completion.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\PROMPT_SANITIZATION.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Context\client_email.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Context\context.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Context\critical_questions.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Context\hubspot_opera_integration_analysis.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Context\hubspot_research.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Context\oracle_hospitality_research.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Context\propuesta_tecnica_integracion_v4.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Context\quotation_v2.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Context\Requerimientos_SOW_v2.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Context\roadmap.md`
- `Integraciones HubSpot\HubSpot-Opera Middleware Integration Technical Demo\Docs\Deliverables\Requerimientos SOW.docx`
- Plus 12 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 68 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
