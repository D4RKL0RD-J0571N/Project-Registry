# ai-research-agent

## Registry fields

- **Stable ID:** `ai-research-agent-effb82f`
- **Source path:** `Tooling\New Quick Project\ai-research-agent`
- **Tentative type:** Python project or tool
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 6
- Child directories: 14
- Source-like files in scannable subtree: 37 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 2
- Project markers: `readme.md`, `requirements.txt`
- Child locations counted (excluding common generated/dependency paths): 24

## Existing description and features

Project README: `README.md`. Headings: AI Research Agent; Overview; System Requirements; Recommended LLM Models (via LM Studio); Installation; Clone or navigate to the project; Create a virtual environment; Install dependencies; Copy and configure environment variables; Edit .env with your LM Studio settings

README excerpt:

> A fully local, open-source, AI-powered research pipeline that automates the investigation and documentation of large API ecosystems. AI Research Agent acts like a senior integration engineer — it crawls API documentation websites, converts them to structured markdown, builds a searchable knowledge index, and uses a local LLM to analyze, extract, and generate structured engineering documentation. **Everything runs locally. No paid APIs. No cloud dependencies.** | Resource | Requirement | |----------|-------------| | **GPU** | NVIDIA RTX 3060 12GB (or equivalent) | | **RAM** | 32 GB | | **OS** | Windows 10/11 | | **Python** | 3.10+ | | **LM Studio** | Latest version with model loaded | | Model | VRAM Usage | Quality | |-------|-----------|---------| | Qwen2.5 7B (Q4_K_M) | ~5.5 GB | ⭐⭐⭐⭐⭐ Best overall | | Mistral 7B (Q4_K_M) | ~5.2 GB | ⭐⭐⭐⭐ Great for technical docs | | DeepSeek Coder 6.7B

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Documentation-verified local research pipeline

The README describes a local AI pipeline for investigating large API ecosystems: crawl documentation sites, convert pages to structured Markdown, chunk and index them, then ask a local LLM to analyze and generate engineering documents.

- **Pipeline stages:** crawl → parse/chunk → build a searchable vector index → run multiple analysis types → generate structured API documentation.
- **Model boundary:** uses LM Studio’s local HTTP API, avoiding paid/cloud model dependencies according to the README.
- **Reusable pattern:** turn external documentation into a persistent Markdown corpus before asking the model for domain/endpoint/auth/error-flow analysis.

This is documentation-based and does not verify every pipeline step. **Evidence path:** `README.md` under `Tooling\New Quick Project\ai-research-agent`.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Procedural generation and levels:** `core`, `core\doc_generator.py`, `core\report_generator.py`
- **Data and configuration:** `config`, `config\settings.py`

## Documentation assessment

- **Source documentation status:** Thin: 2 documentation files detected
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Tooling\New Quick Project\ai-research-agent\README.md`
- `Tooling\New Quick Project\ai-research-agent\requirements.txt`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 37 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
