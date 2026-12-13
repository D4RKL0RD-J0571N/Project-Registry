# local-ai-companion-agentic-version

## Registry fields

- **Stable ID:** `local-ai-companion-agentic-version-96d1dd0`
- **Source path:** `Software Development\local-ai-companion-agentic-version`
- **Tentative type:** Software project candidate
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 3
- Child directories: 15
- Source-like files in scannable subtree: 20 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 1
- Project markers: `readme.md`
- Child locations counted (excluding common generated/dependency paths): 20

## Existing description and features

Project README: `README.md`. Headings: Local AI Companion — Modular Autonomous Agent Framework; 🚀 Features Overview; 1. Profiles; 2. Task System; 3. Tool Calling (Schema-Driven); 4. Memory System; Ephemeral Memory; Persistent Memory; Optional Vector Memory; 5. Planning Mode

README excerpt:

> Local AI Companion is a fully local, extensible AI agent framework designed for long-term personal use, development assistance, research workflows, and project management. It is built around six core systems: **Profiles, Tasks, Tools, Memory, Planning**, and **Project Workspaces**. This project focuses on: - Full local execution - Strict modularity - Human-controlled autonomy - High debuggability - Extensibility across any domain (coding, writing, file management, automation, etc.) --- Profiles define how the agent behaves and reacts. They set tone, goals, behavior rules, and configuration states. - Switch profiles on demand - JSON/YAML-based definitions - Extensible with traits, goals, constraints - Isolated to prevent cross-contamination between roles --- Tasks are simple, **user-triggered** actions exposed to the agent through a registry. Examples: - scan directory - read a file - sum

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Procedural generation and levels:** `scripts\reporting`, `scripts\reporting\summary_generator.py`
- **Managers and services:** `scripts`, `scripts\project_manager.py`, `src\agent`, `src\agent\profile_manager.py`
- **Data and configuration:** `scripts\validation`, `scripts\validation\schema_validator.py`

## Documentation assessment

- **Source documentation status:** Thin: 1 documentation files detected
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Software Development\local-ai-companion-agentic-version\README.md`

## Advisory preservation assessment

- **Recommendation:** Possible value: source-like implementation files were found. Review the code and decide whether any behavior is worth preserving. Human decision pending.
- **Reason/evidence:** Evidence: 20 source-like files were detected; they were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
