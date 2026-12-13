# Night Shift

## Registry fields

- **Stable ID:** `night-shift-ab9dd42`
- **Source path:** `Game Development\Night Shift`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 5
- Child directories: 9
- Source-like files in scannable subtree: 19 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 8
- Project markers: `assembly-csharp-editor.csproj`, `assembly-csharp.csproj`, `night shift.slnx`
- Child locations counted (excluding common generated/dependency paths): 41

## Existing description and features

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **AI and pathfinding:** `Assets\Scripts\Interaction System\Behaviours`, `Assets\Scripts\Interaction System\Behaviours\TransformBehaviour.cs`, `Assets\Scripts\Interaction System\Core`, `Assets\Scripts\Interaction System\Core\IInteractionBehaviour.cs`
- **Procedural generation and levels:** `Assets\Scripts\Interaction System\Generation`, `Assets\Scripts\Interaction System\Generation\CabinetGenerator.cs`
- **Data and configuration:** `Assets\Scripts\Interaction System\Data`, `Assets\Scripts\Interaction System\Data\IInteractionData.cs`, `Assets\Scripts\Interaction System\Data\TransformInteractionData.cs`

## Documentation assessment

- **Source documentation status:** Partial: 8 documentation files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Game Development\Night Shift\Assets\Docs\arquitectura-tecnica.md`
- `Game Development\Night Shift\Assets\Docs\assets.md`
- `Game Development\Night Shift\Assets\Docs\concepto-y-scope.md`
- `Game Development\Night Shift\Assets\Docs\OfficeAssetPipeline.md`
- `Game Development\Night Shift\Assets\Docs\plan-produccion.md`
- `Game Development\Night Shift\Assets\Docs\psicologia-del-miedo.md`
- `Game Development\Night Shift\Assets\Docs\publicacion.md`
- `Game Development\Night Shift\Assets\Docs\Readme.md`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 19 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
