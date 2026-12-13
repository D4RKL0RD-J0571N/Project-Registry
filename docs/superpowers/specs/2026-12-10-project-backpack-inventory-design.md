# Project Backpack Inventory Design

**Date:** 2026-12-10  
**Status:** Approved by user for design documentation; awaiting written-spec review.

## Goal

Prepare a complete, useful Markdown handoff dataset from `D:\Development` for a future app built in Google AI Studio. The app should act as the user's personal backpack of past project mechanics, features, and implementations, so the user can find and reuse ideas later.

This phase creates the source inventory and project knowledge notes. It does not build the Google AI Studio app.

## User decisions

- Scan recursively through `D:\Development`, including nested directories.
- Generate Markdown files as the handoff format; do not depend on Obsidian.
- Surface all discovered candidates. The user will later decide what to keep.
- Any “worth documenting” assessment is advisory. It must state evidence and a reason, and must not automatically exclude or finalize a candidate.

## Recommended approach

Use a recursive, evidence-based inventory and Markdown knowledge base. The scanner records every discovered directory as a candidate or as a child location associated with a candidate, then labels it with a tentative type such as project, template, tool, asset collection, documentation, archive, backup, or unknown. Classification is metadata for human review, not a filter.

The scan should distinguish the handoff output from source material to avoid endlessly indexing its own generated files. Existing material in `Project Registry` remains source evidence and should be inventoried as such. Any path excluded for technical reasons must appear in a scan report with the exclusion reason.

## Deliverables

1. `README.md`: purpose, how to navigate/search the handoff, and the scan date and scope.
2. `projects/index.md`: a complete candidate table with stable IDs, names, paths, tentative types, documentation status, assessment summary, and links to profiles.
3. `projects/<stable-id>.md`: one profile per candidate, preserving the original path and recording evidence and uncertainty.
4. `scan-report.md`: files/folders discovered, classification counts, unreadable locations, technical exclusions, and unresolved ambiguities.

Use relative Markdown links so the corpus can be moved as a folder and ingested elsewhere. Avoid machine-specific absolute links except for the source path field.

## Candidate profile fields

- Name, stable ID, original path, parent/child relationships, scan timestamp.
- Tentative category and confidence, with the evidence used for classification.
- Purpose and project status, only when supported by source evidence; unknown otherwise.
- Platform, language, engine, frameworks, and important tools when detectable.
- Mechanics, features, systems, and notable implementations, each linked to source files or existing documentation when possible.
- Existing documentation found and a documentation coverage status: present, partial, missing, or unknown.
- Documentation gaps, phrased as observations rather than assumed defects.
- Advisory preservation/documentation recommendation, rationale, evidence, and confidence. The profile must explicitly leave the keep/document decision to the user.
- Open questions and extraction/read errors.

## Discovery and data flow

1. Walk the directory tree recursively from `D:\Development`.
2. Record discovered paths and basic metadata before classifying them, so a weak classifier cannot hide candidates.
3. Identify likely project boundaries and nested folders; retain parent/child links to prevent nested components from being mistaken for independent projects without explanation.
4. Inspect lightweight markers (for example README files, manifests, project/solution files, source folders, engine metadata) and existing docs. Avoid treating generated output or dependencies as separate project candidates by default, but record them and their tentative classification so the user can override it.
5. Extract only claims supported by readable files. Keep evidence paths near each claim; mark missing or uncertain information explicitly.
6. Write the index, profiles, and scan report. Report inaccessible paths and continue scanning other locations.

## Quality and error handling

- No candidate is silently discarded due to a low “worth documenting” score.
- Recommendations are advisory summaries, not keep/delete decisions.
- Preserve paths and source evidence so the user can verify and correct each profile.
- Do not invent a project's purpose or features when source evidence is absent.
- Make repeat scans identifiable by scan date; update generated inventory files without overwriting unrelated source documents.
- Handle unreadable files, unsupported formats, and large folders by recording the limitation and continuing where possible.
- Keep the handoff plain Markdown with predictable headings and relative links for Google AI Studio ingestion.

## Success criteria

- Every discovered candidate under the requested root is represented in the index or explicitly represented in a grouped inventory record.
- The scan report accounts for technical exclusions and read failures.
- Existing documentation and gaps are distinguishable.
- Mechanics, features, and implementations include supporting paths when evidence is available.
- The user can make the final keep/document decision for every candidate.
- The Markdown corpus can be browsed as files without Obsidian-specific syntax or database features.

## Validation plan

Before delivery, reconcile the candidate index against the recursive discovery report, check that every index link resolves, confirm each recommendation includes a rationale and evidence level, and inspect a sample of profiles against their source files. Report any entries that could not be verified.

## Inventory boundaries and repeat scans

- A **candidate** is a directory that appears to contain an independently meaningful project, reusable tool, template, asset collection, documentation collection, archive, or unknown work item. The initial scan should favor inclusion and make uncertain classifications visible.
- A **child location** is a directory inside a candidate that appears to be part of that candidate (for example source, scenes, assets, docs, build output, or dependencies). Every child location must still be represented in the path inventory with a tentative type; it does not need a separate project profile unless evidence suggests it is independently reusable.
- A **grouped inventory record** represents a large repetitive subtree (such as package caches or generated build output). It must include the parent path, subtree name/pattern, count and available size summary, tentative classification, and reason for grouping. Preserve an exception list for unusual items or paths that could not be enumerated.
- Enumerate all reachable directories recursively. The index should contain one row per candidate and link to its profile. The scan report should summarize child locations by candidate and category rather than reproducing every file path; it must include exact paths for unreadable, excluded, or ambiguous locations. File-level detail belongs in profiles only when useful as evidence.
- Assign a stable ID at first registration and store it in the profile. On repeat scans, match by stored ID and prior path. If a path changes and cannot be confidently matched, keep the old record and add a new candidate marked as a possible move/duplicate for human resolution; never silently merge or delete records.
- Separate generated observations from user decisions/notes with explicit headings. Repeat scans may refresh generated sections, but must preserve user-maintained keep/document decisions and notes. If an observation conflicts with a user note, retain both and flag the conflict for review.
- Enumerate large/generated/dependency directories but do not deeply parse their contents as project source by default. Record their paths, metadata summaries, and why deep parsing was skipped. Extract text from readable source, config, README, and documentation files; for binary/unsupported files, record filename, type, and available metadata without claiming to understand contents.
