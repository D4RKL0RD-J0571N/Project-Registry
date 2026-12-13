# Project Backpack Handoff

This Markdown corpus is the first inventory pass for a future searchable “backpack” app built in Google AI Studio. Its purpose is to help you find past mechanics, features, systems, and implementations.

## How to use this folder

For an LLM implementing a mechanic, start with the [RPG Mechanics Implementation Guide](RPG_MECHANICS_IMPLEMENTATION_GUIDE.md). Version 3 is optional architecture and mechanics background.

1. Start with [Project candidates](projects/index.md) to review individual projects.
2. Use [Mechanics and implementation search index](projects/mechanics-index.md) for source-area clues and a short list of code-reviewed reusable patterns; each claim is labeled by evidence level.
3. Use [Verified mechanics and implementations](projects/verified-implementations.md) for summaries supported by project docs or source code.
4. Use [Documentation gap review](inventory/documentation-gap-review.md) to review documentation presence and prior audits.
5. Use [Development root inventory](inventory/areas-and-children.md) to triage collections, ambiguous folders, and work areas.
6. Read [Recursive scan report](scan-report.md) for scan scope and limitations.
7. Open `source-notes/` for existing registry audits and reusable-code references.
8. Use [Code-grounded knowledge base](../knowledge-base/README.md) for source-derived behavior and actual code excerpts.
9. Optionally consult the [RPG architecture blueprint — version 3](source-notes/references/UNITY_TEMPLATE_ARCHITECTURE%203.md) for extended architecture background and mechanic examples.

## Human review

Every candidate is left with a pending human decision. Any “worth documenting” recommendation is evidence-based and advisory only. You decide what to keep and which projects deserve more documentation.

## Data limitations

This folder catalogs project roots and documentation signals. It does not inspect every source file or fully explain every mechanic. Profiles mark uninspected behavior explicitly. Source-level findings and excerpts are being added to the sibling `knowledge-base/` folder.

## Scan

- Root: `D:\Development`
- Date: 2026-12-10
- Reachable directories: 203,105
- Files: 2,047,875
- Candidate profiles: 81

## Temporary scan files

Do not upload the `_working/` folder to Google AI Studio. It contains an intermediate scan snapshot and generator script; the intended handoff is the Markdown corpus.
