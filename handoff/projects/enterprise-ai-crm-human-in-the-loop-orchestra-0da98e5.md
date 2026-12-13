# Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator

## Registry fields

- **Stable ID:** `enterprise-ai-crm-human-in-the-loop-orchestra-0da98e5`
- **Source path:** `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator`
- **Tentative type:** Software project candidate
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 41
- Child directories: 13
- Source-like files in scannable subtree: 192 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 19
- Project markers: `readme.md`
- Child locations counted (excluding common generated/dependency paths): 48

## Existing description and features

Project README: `README.es.md`. Headings: CRM de IA para Empresas: Orquestador Human-in-the-Loop; 🧠 Resumen; ⚡ Flujo del Sistema; 🎨 Branding y Tematización Dinámica; 🔧 Configuración; Variables de Entorno Clave; ⚙️ Arquitectura del Sistema; 🔁 Modelo de Concurrencia (WebSockets); 📊 Observabilidad de la IA; 🐋 Ejecución fácil con Docker

README excerpt:

> English | Español Un sistema de orquestación de IA de grado de producción que integra LLMs locales con WhatsApp para una comunicación con el cliente que cumple con las normas, es observable y está supervisada por humanos. Este proyecto implementa salvaguardas de seguridad deterministas, mapeo de intención dinámico y un flujo de trabajo de aprobación Human-in-the-Loop (HITL) en tiempo real. --- El Orquestador de CRM de IA para Empresas combina la **automatización de LLM**, la **aplicación de la seguridad** y la **revisión humana** en una única arquitectura impulsada por eventos. Está diseñado para entornos B2B donde las interacciones con los clientes deben cumplir con estrictas políticas operativas y de contenido. **Objetivos principales:** - Mantener el *control total y la auditabilidad* sobre cada salida de la IA. - Aplicar una **lógica de protección** determinista que distinga las *vio

Source-reviewed workflow summary: [code-grounded CRM notes](../../knowledge-base/projects/enterprise-ai-crm-human-in-the-loop-orchestrator.md) cover inbound message handling, guardrails, model context and confidence routing, human approval and rejection, order creation, channel delivery, and verified gaps between README claims and inspected code. This is a partial source review, not a full audit of all detected files.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **AI and pathfinding:** `test_ai_conn.py`, `client\src\components\admin\tabs`, `client\src\components\admin\tabs\BehaviorTab.tsx`, `server\services`, `server\services\ai_agent.py`, `tests\unit`
- **Saving and persistence:** `server`, `server\database.py`
- **Dialogue and narrative:** `client\@\components\ui`, `client\@\components\ui\dialog.tsx`, `client\src\components`, `client\src\components\ConversationList.tsx`, `client\src\components\ui`, `client\src\components\ui\alert-dialog.tsx`
- **UI and input:** `client\@\components\ui`, `client\@\components\ui\dropdown-menu.tsx`, `client\@\components\ui\input.tsx`, `client\src\components\ui`, `client\src\components\ui\dropdown-menu.tsx`, `client\src\components\ui\input.tsx`
- **Managers and services:** `server\services`, `server\services\auth_service.py`, `server\services\knowledge_service.py`, `server\services\whatsapp_service.py`, `tests\unit`, `tests\unit\test_auth_service.py`
- **Networking and integration:** `client\src\components`, `client\src\components\SimulateWebhookModal.tsx`, `client\src\hooks`, `client\src\hooks\useApi.ts`, `client\src\lib`, `client\src\lib\api.ts`
- **Data and configuration:** `client`, `client\eslint.config.js`, `client\playwright.config.ts`, `client\postcss.config.js`, `client\tailwind.config.js`, `client\vite.config.ts`

## Documentation assessment

- **Source documentation status:** Existing documentation: 19 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\ARCHITECTURE.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\audit_report.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\audit_report_v2.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\B2B_TRANSFORMATION_SUMMARY.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\CHANGELOG.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\pytest_output.txt`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\pytest_output_v2.txt`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\QA_MANUAL.es.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\QA_MANUAL.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\README.es.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\README.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\SERVER_RESTART_REQUIRED.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\SHOWCASE.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\test_output.txt`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\TODO.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\client\README.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\docs\licensing.md`
- `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator\docs\QA_FINAL_REPORT.es.md`
- Plus 1 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Possible value: source-like implementation files were found. Review the code and decide whether any behavior is worth preserving. Human decision pending.
- **Reason/evidence:** Evidence: 192 source-like files were detected; they were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
