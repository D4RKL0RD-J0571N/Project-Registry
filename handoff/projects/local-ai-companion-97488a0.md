# local-ai-companion

## Registry fields

- **Stable ID:** `local-ai-companion-97488a0`
- **Source path:** `Software Development\local-ai-companion`
- **Tentative type:** Python project or tool
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 8
- Child directories: 8
- Source-like files in scannable subtree: 13 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 4
- Project markers: `readme.md`, `requirements.txt`
- Child locations counted (excluding common generated/dependency paths): 5

## Existing description and features

Project README: `README.md`. Headings: Local AI Companion v0.1; 🌐 Overview; 🧩 Features (v0.1); ⚙️ Requirements; 🚀 Getting Started; 🧠 Architecture Summary; 🧰 Future Roadmap; 📄 License

README excerpt:

> A locally hosted conversational AI designed to emulate a human-like companion personality. Built on top of **LM Studio**, it runs entirely offline using your own hardware and GPU for model inference. --- **Local AI Companion** is an experimental project that connects a lightweight Python frontend with LM Studio's local API server. It’s designed for offline operation, modularity, and eventual expandability into systems with persistent memory, personality adaptation, and emotional state modeling. --- - Local conversation loop (fully offline) - LM Studio integration via HTTP API - System prompts for defining character/personality - Simple text-based interface using `rich` - Configurable model, temperature, and token limits via `.env` file --- **Running on:** - Windows 11 - NVIDIA GPU (RTX 3060 or better recommended) - 32 GB RAM (minimum 16 GB) - Python 3.11+ **Software:** - LM Studio — loca

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Documentation-verified local conversational loop

The README describes v0.1 as a text-based companion using Python and LM Studio’s local inference API.

- The CLI collects user input and maintains message sequencing in a conversation core, then sends requests through an LM Studio connector.
- Character/personality behavior comes from configurable system prompts; model, temperature, and token limits are environment-configurable.
- Persistent personality memory and emotional adaptation appear in the roadmap, not in the documented v0.1 implementation. The README identifies CLI chat and local API integration as the completed scope.

**Evidence path:** `README.md` under `Software Development\local-ai-companion`.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Dialogue and narrative:** `core`, `core\conversation_manager.py`, `tests`, `tests\test_conversation_manager.py`, `tests\test_integration_conversation_api.py`
- **Managers and services:** `core`, `core\conversation_manager.py`, `core\memory_manager.py`, `tests`, `tests\test_conversation_manager.py`, `tests\test_memory_manager.py`
- **Networking and integration:** `core`, `core\api_connector.py`, `tests`, `tests\test_integration_conversation_api.py`, `tests\test_lmstudio_integration.py`

## Documentation assessment

- **Source documentation status:** Partial: 4 documentation files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Software Development\local-ai-companion\CONTRIBUTING.md`
- `Software Development\local-ai-companion\README.md`
- `Software Development\local-ai-companion\requirements.txt`
- `Software Development\local-ai-companion\self_chat_log.txt`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 13 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
