# 3-way-inventory-reconciliation-main

## Registry fields

- **Stable ID:** `3-way-inventory-reconciliation-main-45691c9`
- **Source path:** `Software Development\3-way-inventory-reconciliation-main`
- **Tentative type:** Python project or tool
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 13
- Child directories: 9
- Source-like files in scannable subtree: 128 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 22
- Project markers: `readme.md`, `requirements.txt`
- Child locations counted (excluding common generated/dependency paths): 41

## Existing description and features

Project README: `README.es.md`. Headings: ACR — Asistente de Cierre de Recepción (Conciliación 3-Way de Inventarios); Reglas de oro (en todas las ediciones); Edición de escritorio (`src/dotnet/Acr.sln`); Comportamientos relevantes; Compilar, probar, ejecutar; Edición Web (`web/`); Herramientas Python (legado); Estructura del repositorio; Privacidad; Licencia

README excerpt:

> English version · Índice de documentación · Edición Web ACR concilia las tres fuentes de una recepción de contenedor de importación: **PO 43 / factura Pedido 41** (declarado), **Control de Calidad (QC) en muelle** y **packing list / bultos de ZDESCARGA**, y genera el libro oficial de cierre `.xlsm` cuadrado, con sus macros VBA intactas. El repositorio contiene **tres ediciones** con las mismas reglas de negocio: | Edición | Ubicación | Tecnología | Estado | |---|---|---|---| | **Escritorio (principal)** | `src/dotnet/` | C#, WPF/MVVM, OpenXML, `net9.0` (SDK 9.0.x) | Activa, 221 pruebas automáticas | | **Web** | `web/` | React 19, TypeScript, Vite 6, Tailwind 4, SheetJS | Activa, referencia visual de las pestañas | | **Legado** | `app.py`, `cli.py`, `src/*.py` | Python, Streamlit, openpyxl | Solo para CLI / lotes | - **Regla Cardinal:** faltantes y sobrantes jamás se compensan algebraicam

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Inventory and items:** `src\dotnet\Acr.Core\Models`, `src\dotnet\Acr.Core\Models\BultosPresentationItem.cs`
- **UI and input:** `src`, `src\ui_helpers.py`
- **Managers and services:** `src\dotnet\Acr.Core\Services`, `src\dotnet\Acr.Core\Services\BomAllocationService.cs`, `src\dotnet\Acr.Infrastructure\Excel`, `src\dotnet\Acr.Infrastructure\Excel\DailyLogService.cs`
- **Networking and integration:** `src\dotnet\Acr.Core\Models`, `src\dotnet\Acr.Core\Models\HistoricalSyncModels.cs`, `src\dotnet\Acr.Infrastructure\Sync`, `src\dotnet\Acr.Tests\Infrastructure`, `src\dotnet\Acr.Tests\Infrastructure\HistoricalSyncIdempotencyTests.cs`
- **Data and configuration:** `src`, `src\config.py`, `src\models.py`, `src\dotnet\Acr.Core\Models`, `src\dotnet\Acr.Core\Models\BomModels.cs`, `src\dotnet\Acr.Core\Models\DiscrepancyModels.cs`

## Documentation assessment

- **Source documentation status:** Existing documentation: 22 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Software Development\3-way-inventory-reconciliation-main\README.es.md`
- `Software Development\3-way-inventory-reconciliation-main\README.md`
- `Software Development\3-way-inventory-reconciliation-main\requirements.txt`
- `Software Development\3-way-inventory-reconciliation-main\docs\AUDITORIA_DESPACHO_MACRO.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\CONOCIMIENTO_EMPIRICO_BULTOS_MACROS.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\HANDOFF_CONTINUATION_PROMPT.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\PHASE_0_AUDIT_REPORT.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\README.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\RELEASE_NOTES_DEMO.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\SOP_RECEPCION_SAP.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\WIKI.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\ai\AI_ARCHITECTURE_PROPOSAL.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\architecture\CURRENT_ARCHITECTURE.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\architecture\TARGET_ARCHITECTURE.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\e2e\E2E_TEST_SPECIFICATIONS.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\quality\CODE_AUDIT.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\quality\KNOWN_LIMITATIONS.md`
- `Software Development\3-way-inventory-reconciliation-main\docs\sap-knowledge\KNOWLEDGE_EXPANSION_PLAN.md`
- Plus 4 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 128 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
