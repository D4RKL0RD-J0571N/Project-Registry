# Recursive scan report

- **Root:** `D:\Development`
- **Scan date:** 2026-12-10
- **Reachable directories enumerated:** 203,105
- **Files enumerated:** 2,047,875
- **Filesystem access errors:** 0
- **Top-level directories:** 26
- **Standalone top-level files:** 4

- **Candidate profiles created:** 81
- **No local documentation detected:** 18 candidates
- **Thin local documentation:** 22 candidates
- **Some local documentation:** 14 candidates
- **More local documentation detected, coverage unverified:** 27 candidates
- **Handoff output handling:** the generated `Project Registry\handoff` folder was pruned from the source scan to avoid indexing this handoff recursively.

## Coverage and limitations

- All reachable directories were enumerated in the initial pass. The directory count includes generated, dependency, asset, and engine-cache trees.
- Candidate detection used project markers, folder structure, source-like file counts, documentation counts, and a manual-review list for ambiguous locations. It is a first-pass classifier, not a final project decision.
- Common generated and dependency paths were not deeply inspected as source projects; they remain reflected in the overall scan counts and child-location summaries.
- File contents were not exhaustively read. Profiles use project-root markers, local documentation filenames/headings, short README excerpts, and any prior registry audits. Mechanics not supported by these sources are marked uninspected.
- Archives such as `.zip` and `.rar` were inventoried by name only; contents were not extracted.
- Recommendations do not remove, reject, or approve any project. Human decisions remain pending.

## Files that need human triage

See [Development root inventory](inventory/areas-and-children.md) for top-level areas and immediate child folders. See [Project candidates](projects/index.md) for standalone candidates and their profiles.

## Registry source notes copied into this handoff

The existing Project Registry Markdown notes were copied to `source-notes/` so the handoff includes the previously written audits, code encyclopedia, and reuse references. These notes remain evidence, not final keep decisions.
