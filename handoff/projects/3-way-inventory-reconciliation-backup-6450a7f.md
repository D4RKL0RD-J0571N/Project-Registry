# 3 Way Inventory Reconciliation backup

## Registry fields

- **Stable ID:** `3-way-inventory-reconciliation-backup-6450a7f`
- **Source path:** `Software Development\3 Way Inventory Reconciliation backup`
- **Tentative type:** Possible backup or duplicate
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 13
- Child directories: 13
- Source-like files in scannable subtree: 39 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 11
- Project markers: `readme.md`, `requirements.txt`
- Child locations counted (excluding common generated/dependency paths): 292

## Existing description and features

Project README: `README.es.md`. Headings: 🛡️ ReconcileAI — Conciliación de Inventarios 3-Way & Auditoría de Recepción; Copiloto Inteligente para Logística, Control de Calidad y Cierres de Importación; 🌟 Edición Portable Independiente (v1.2.0); 🎯 Resumen Ejecutivo & Propuesta de Valor; Los 3 Niveles Numéricos Independientes en la Cadena de Suministro; Capacidades Operativas Clave; 🚀 Inicio Rápido (En 1 Clic); Opción A: Paquete Portable Independiente (Recomendado para Demo); Opción B: Ejecución con Python Local; 1. Configurar entorno y dependencias automáticamente

README excerpt:

> **Español** | **English** | **Wiki Operativa & Tutorial** | **Notas de la Versión** | **SOP Recepción SAP** | **Auditoría de Bultos & VBA** | **Arquitectura de Despacho** --- \> [!TIP] \> **Cero Instalación:** ReconcileAI se distribuye como un **paquete ejecutable portable** (`ReconcileAI_Portable.zip`, 134 MB). Funciona de inmediato en Windows 10/11 **sin requerir instalación previa de Python ni permisos de Administrador**. Un motor de cálculo y copiloto interactivo de nivel empresarial para la **Conciliación 3-Way de Inventarios y Cierres de Importación**. Diseñado para eliminar el cruce manual entre Órdenes de Compra (PO), Facturas Comerciales/DUA, Conteos Físicos de Calidad en Muelle y Movimientos Contables ERP (`Mov 101` de Recepción y `Mov 641` de Despacho/Traslado). ```mermaid flowchart LR A["Compras ERP (PO 43)"] --\> D["Copiloto ReconcileAI"] B["Factura Comercial (Ped 41)"] --\> D C

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **UI and input:** `src`, `src\ui_helpers.py`
- **Data and configuration:** `src`, `src\config.py`, `src\models.py`

## Documentation assessment

- **Source documentation status:** Existing documentation: 11 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Software Development\3 Way Inventory Reconciliation backup\README.es.md`
- `Software Development\3 Way Inventory Reconciliation backup\README.md`
- `Software Development\3 Way Inventory Reconciliation backup\requirements.txt`
- `Software Development\3 Way Inventory Reconciliation backup\docs\AUDITORIA_DESPACHO_MACRO.md`
- `Software Development\3 Way Inventory Reconciliation backup\docs\CONOCIMIENTO_EMPIRICO_BULTOS_MACROS.md`
- `Software Development\3 Way Inventory Reconciliation backup\docs\RELEASE_NOTES_DEMO.md`
- `Software Development\3 Way Inventory Reconciliation backup\docs\SOP - Procedimientos Operativos Conciliacion 3-Way.docx`
- `Software Development\3 Way Inventory Reconciliation backup\docs\SOP_RECEPCION_SAP.md`
- `Software Development\3 Way Inventory Reconciliation backup\docs\WIKI.md`
- `Software Development\3 Way Inventory Reconciliation backup\docs\drafts\Borrador de procedimientos operativos.txt`
- `Software Development\3 Way Inventory Reconciliation backup\docs\drafts\BorradorRecepcion.txt`

## Advisory preservation assessment

- **Recommendation:** Review separately only if this copy contains unique mechanics or history; folder name suggests backup/duplicate. Keep decision pending.
- **Reason/evidence:** Evidence: folder name and scan structure; no content comparison performed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
