# the-vault

## Registry fields

- **Stable ID:** `the-vault-f9a7e33`
- **Source path:** `Software Development\the-vault`
- **Tentative type:** Software project candidate
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 21
- Child directories: 10
- Source-like files in scannable subtree: 153 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 19
- Project markers: `readme.md`
- Child locations counted (excluding common generated/dependency paths): 54

## Existing description and features

Project README: `README.md`. Headings: The Vault; Quick Start; Prerequisites; Development Setup; Architecture; Project Status; Development Rules; Tech Stack; License

README excerpt:

> A local-first, AI-powered code archaeology desktop application. - Python 3.11+ - Docker & Docker Compose - Node.js 18+ (for frontend development) - Ollama with Qwen2.5-Coder 7B Instruct (WSL2 recommended) - RTX 3060 12GB VRAM (or equivalent) 1. **Clone and setup** ```bash git clone cd the-vault python -m venv venv source venv/bin/activate # Windows: venv\Scripts\activate pip install -r backend/requirements.txt ``` 2. **Start services** ```bash docker-compose up -d qdrant ``` 3. **Run backend** ```bash cd backend python -m uvicorn vault.main:app --reload --host 0.0.0.0 --port 8000 ``` 4. **Run frontend (Phase 2+)** ```bash cd frontend npm install npm run tauri dev ``` The Vault follows a strict layered architecture: - **Parser Layer** (tree-sitter): Fast, deterministic symbol extraction - **AI Layer** (Ollama): Slow, expensive documentation generation - **Storage Layer** (SQLite + Qdrant)

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Procedural generation and levels:** `frontend\src\components`, `frontend\src\components\GenerationProgress.tsx`, `frontend\src\hooks`, `frontend\src\hooks\useGenerationStatus.ts`
- **Saving and persistence:** `.backup\.back-pre-phase-two\backend\tests`, `.backup\.back-pre-phase-two\backend\tests\test_storage.py`, `.backup\.back-pre-phase-two\backend\vault\storage`, `.backup\.back-pre-phase-two\backend\vault\storage\database.py`, `.backup\.bak-phase-one\backend\tests`, `.backup\.bak-phase-one\backend\tests\test_storage.py`
- **Managers and services:** `.backup\.back-pre-phase-two\backend\tests`, `.backup\.back-pre-phase-two\backend\tests\test_parsing_service.py`, `.backup\.bak-phase-one\backend\tests`, `.backup\.bak-phase-one\backend\tests\test_parsing_service.py`, `backend\tests`, `backend\tests\test_parsing_service.py`
- **Networking and integration:** `.backup\.back-pre-phase-two\backend\tests`, `.backup\.back-pre-phase-two\backend\tests\test_api.py`, `.backup\.back-pre-phase-two\backend\vault\api`, `.backup\.bak-phase-one\backend\tests`, `.backup\.bak-phase-one\backend\tests\test_api.py`, `.backup\.bak-phase-one\backend\vault\api`
- **Data and configuration:** `.backup\.back-pre-phase-two\backend\vault`, `.backup\.back-pre-phase-two\backend\vault\config.py`, `.backup\.back-pre-phase-two\backend\vault\storage`, `.backup\.back-pre-phase-two\backend\vault\storage\models.py`, `.backup\.bak-phase-one\backend\vault`, `.backup\.bak-phase-one\backend\vault\config.py`

## Documentation assessment

- **Source documentation status:** Existing documentation: 19 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Software Development\the-vault\AGENTS.md`
- `Software Development\the-vault\CHANGELOG.md`
- `Software Development\the-vault\CONSTITUTION.md`
- `Software Development\the-vault\CONTRIBUTING.md`
- `Software Development\the-vault\Fix Frontend TypeScript and Backend Connection.md`
- `Software Development\the-vault\GOVERNANCE.md`
- `Software Development\the-vault\Implement Phase 2 Tasks.md`
- `Software Development\the-vault\init_prompt.MD`
- `Software Development\the-vault\PLAN-phase2-old.md`
- `Software Development\the-vault\PLAN-phase2.md`
- `Software Development\the-vault\README.md`
- `Software Development\the-vault\SPEC-phase2.md`
- `Software Development\the-vault\TASKS-phase2.md`
- `Software Development\the-vault\.backup\.back-pre-phase-two\README.md`
- `Software Development\the-vault\.backup\.back-pre-phase-two\backend\README.md`
- `Software Development\the-vault\.backup\.bak-phase-one\README.md`
- `Software Development\the-vault\.backup\.bak-phase-one\backend\README.md`
- `Software Development\the-vault\backend\README.md`
- Plus 1 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Possible value: source-like implementation files were found. Review the code and decide whether any behavior is worth preserving. Human decision pending.
- **Reason/evidence:** Evidence: 153 source-like files were detected; they were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
