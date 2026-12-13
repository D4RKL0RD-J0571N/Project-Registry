# YARVIS

## Registry fields

- **Stable ID:** `yarvis-667c8e7`
- **Source path:** `Software Development\YARVIS`
- **Tentative type:** Software project candidate
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 12
- Child directories: 8
- Source-like files in scannable subtree: 86 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 9
- Project markers: `makefile`, `readme.md`
- Child locations counted (excluding common generated/dependency paths): 43

## Existing description and features

Project README: `README.md`. Headings: 🧠 YARVIS — Your AI DevOps Assistant; Quick Start; Prerequisites; Setup; Clone and enter the project; Run bootstrap script; Or manual setup:; 🚅 WSL Sync Workflow; Sync Windows folder to WSL ~/yarvis; Run

README excerpt:

> \> Local-first AI Orchestrator for personal DevOps and creative workflow automation. \> **Optimized for WSL2-native execution.** 📜 Rules & Philosophy | 📖 Architecture | 📋 Changelog - **WSL2** with Ubuntu - **Docker Desktop** (with WSL2 integration enabled) - **Python 3.10+** - **Node.js 20+** (for frontend) ```bash cd /mnt/d/Development/Software\ Development/YARVIS bash scripts/setup.sh cp .env.example .env python3 -m venv backend/.venv source backend/.venv/bin/activate pip install -r backend/requirements.txt docker compose up -d ollama ``` Since YARVIS runs natively in WSL2, development happens on Windows with changes synced: ```bash rsync -av --delete --exclude='.venv' --exclude='.git' --exclude='data' \ --exclude='__pycache__' --exclude='.pytest_cache' \ --exclude='node_modules' --exclude='.next' \ '/mnt/d/Development/Software Development/YARVIS/' ~/yarvis/ ``` Or use the **`/wsl-sync`*

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Documentation-verified local AI orchestration architecture

YARVIS is documented as a local-first AI DevOps assistant with CLI and web entry points. The README describes a FastAPI/agent backend connected to Ollama, with SQLite for data and ChromaDB for vectors; it is designed to run in WSL2 with Docker services.

- **Interfaces:** CLI supports asking the assistant, checking status, and managing tasks; an optional web UI calls the API.
- **Runtime:** Docker Compose starts API and Ollama services; setup scripts sync the Windows working tree into WSL2.
- **Knowledge/state:** docs describe separate relational state (SQLite) and vector retrieval (ChromaDB).
- **Project maturity clue:** README lists several completed roadmap phases, but this summary is documentation-based and does not establish that every listed feature currently works.

**Evidence paths:** `README.md`, `docs/ARCHITECTURE.md`, `CHANGELOG.md` under `Software Development\YARVIS`.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Saving and persistence:** `backend\db`, `backend\db\database.py`
- **UI and input:** `frontend\src\lib\stores`, `frontend\src\lib\stores\ui-store.ts`
- **Managers and services:** `backend\services`, `backend\services\health_service.py`, `backend\services\llm_service.py`, `backend\services\memory_service.py`, `backend\services\metrics_service.py`, `backend\services\orchestrator_service.py`
- **Networking and integration:** `backend\api`, `backend\tests`, `backend\tests\test_api.py`, `backend\tests\test_phase2_api.py`, `frontend\src\lib`, `frontend\src\lib\api.ts`
- **Data and configuration:** `backend\config`, `backend\config\settings.py`, `frontend`, `frontend\next.config.ts`

## Documentation assessment

- **Source documentation status:** Existing documentation: 9 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Software Development\YARVIS\CHANGELOG.md`
- `Software Development\YARVIS\README.md`
- `Software Development\YARVIS\RULES.md`
- `Software Development\YARVIS\yarvis_implementation_plan.md`
- `Software Development\YARVIS\YARVIS_INIT_PROMPT — WSL2-AWARE AUTO-BOOTSTRAP TASKSET.MD`
- `Software Development\YARVIS\YARVIS_SPEC.YAML — SYSTEM BLUEPRINT v1.MD`
- `Software Development\YARVIS\yarvis_spec_v1.1_refinements.md`
- `Software Development\YARVIS\docs\ARCHITECTURE.md`
- `Software Development\YARVIS\frontend\README.md`

## Advisory preservation assessment

- **Recommendation:** Possible value: source-like implementation files were found. Review the code and decide whether any behavior is worth preserving. Human decision pending.
- **Reason/evidence:** Evidence: 86 source-like files were detected; they were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
