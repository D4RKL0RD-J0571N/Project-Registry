# OmniFetch

## Registry fields

- **Stable ID:** `omnifetch-24b43df`
- **Source path:** `Software Development\OmniFetch`
- **Tentative type:** Python project or tool
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 46
- Child directories: 6
- Source-like files in scannable subtree: 39 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 21
- Project markers: `readme.md`, `requirements.txt`
- Child locations counted (excluding common generated/dependency paths): 7

## Existing description and features

Project README: `README.md`. Headings: 🏎️ Google Drive Ultra-Automator & Intelligent Scraper; 🌟 Key Features; 🛠️ Architecture; 🚀 Quick Start; 1. Install Dependencies; 2. Manual Configuration; 3. Usage; 📊 Monitoring

README excerpt:

> A high-performance, portfolio-ready Python pipeline designed to scrape, download, and extract multi-part archives from Google Drive with advanced anti-ban protections. - **Intelligent Web Scraping**: Automatically extracts Google Drive links from any URL and identifies "Part X" patterns using regex heuristics. - **Quantized Parallel Batching**: Downloads multiple files simultaneously using a multi-threaded architecture to maximize bandwidth. - **Anti-Ban Protection**: - Random User-Agent rotation. - Intelligent request staggering. - Automatic 429 (Rate Limit) handling with exponential backoff. - **Auto-Extraction**: Seamless integration with 7-Zip for password-protected archives. - **Modular Provider Architecture**: Plug-and-play system to easily add support for Google Drive, Mediafire, and more. - **Live Dashboard**: Real-time visual monitoring via a Streamlit web interface. - **MCP Rea

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Documentation-verified automation and job architecture

The README and `docs/AGENTIC_ARCHITECTURE.md` describe a Python downloader/scraper evolved into a job-oriented automation system. The detailed architecture doc calls the job/MCP layer implemented; this summary is documentation-based, not a fresh code audit.

- **Job lifecycle:** MCP tools submit, inspect, list, and cancel jobs. A `JobManager` stores state in `jobs.json`; workers claim queued jobs, report progress, and finalize them as completed, partial, failed, or cancelled.
- **Provider pipeline:** URL resolution selects a provider through a factory/autonomous fallback; the engine separates resolve, download, and archive extraction stages.
- **Reliability:** worker/provider handling includes retries and rate-limit backoff; startup recovery checks stalled running jobs; item-level failures do not stop other items in a job.
- **Reusable pattern:** the engine is stateless about the job lifecycle, while the manager owns persistence and workers own scheduling/execution. README also describes a Streamlit dashboard and MCP integration.

**Evidence paths:** `README.md`, `docs/AGENTIC_ARCHITECTURE.md`, `docs/JOB_SCHEMA.md`, `docs/MCP_CONTRACT.md` under `Software Development\OmniFetch`.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Inventory and items:** `test_item_failure.py`
- **Managers and services:** `core`, `core\job_manager.py`
- **Data and configuration:** `core`, `core\config.py`

## Documentation assessment

- **Source documentation status:** Existing documentation: 21 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Software Development\OmniFetch\AGENT_RULES.MD`
- `Software Development\OmniFetch\CURRENT_ARCHITECTURE.md`
- `Software Development\OmniFetch\CURRENT_PHASE.md`
- `Software Development\OmniFetch\HANDOFF.md`
- `Software Development\OmniFetch\LLM_INTEGRATION_REPORT.md`
- `Software Development\OmniFetch\OMNIFETCH_SKILL.md`
- `Software Development\OmniFetch\PHASE_7_1_PROGRESS.md`
- `Software Development\OmniFetch\project_roadmap.md`
- `Software Development\OmniFetch\QA_REPORT.md`
- `Software Development\OmniFetch\README.md`
- `Software Development\OmniFetch\requirements.txt`
- `Software Development\OmniFetch\docs\AGENTIC_ARCHITECTURE.md`
- `Software Development\OmniFetch\docs\JOB_SCHEMA.md`
- `Software Development\OmniFetch\docs\MCP_CONTRACT.md`
- `Software Development\OmniFetch\docs\architecture\runtime_dependency_map.md`
- `Software Development\OmniFetch\docs\contracts\download_file_contract.md`
- `Software Development\OmniFetch\docs\contracts\extract_files_contract.md`
- `Software Development\OmniFetch\docs\contracts\link_name_lifecycle_contract.md`
- Plus 3 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 39 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
