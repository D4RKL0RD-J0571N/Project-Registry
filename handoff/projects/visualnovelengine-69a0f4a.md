# VisualNovelEngine

## Registry fields

- **Stable ID:** `visualnovelengine-69a0f4a`
- **Source path:** `Game Development\VisualNovelEngine`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 4
- Child directories: 8
- Source-like files in scannable subtree: 85 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 0
- Project markers: `assembly-csharp-editor.csproj`, `assembly-csharp.csproj`, `visualnovelengine.sln`
- Child locations counted (excluding common generated/dependency paths): 52

## Existing description and features

Existing registry audit: [VisualNovelEngine_audit.md](../source-notes/audits/VisualNovelEngine_audit.md). It contains prior architecture, feature, and gap analysis; see the linked source note for details.

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `Assets\Data\Actors`, `Assets\Data\Actors\ActorData.cs`, `Assets\Systems\Actors`, `Assets\Systems\Actors\ActorInstance.cs`, `Assets\Systems\Actors\ActorManager.cs`, `Assets\Systems\Visuals`
- **Saving and persistence:** `Assets\Databases`, `Assets\Databases\Database.cs`, `Assets\Databases\DatabaseLookup.cs`, `Assets\Systems\SaveSystem`, `Assets\Systems\SaveSystem\GameSaveData.cs`, `Assets\Systems\SaveSystem\SaveManager.cs`
- **Dialogue and narrative:** `Assets\Data\Dialogues`, `Assets\Data\Dialogues\DialogueData.cs`, `Assets\Editor\Drawers`, `Assets\Editor\Drawers\DialogueChoiceDrawer.cs`, `Assets\Editor\Drawers\DialogueNodeDrawer.cs`, `Assets\Editor\Windows`
- **Managers and services:** `Assets\Core`, `Assets\Core\ServiceLocator.cs`, `Assets\Core\Interfaces`, `Assets\Core\Interfaces\IGameService.cs`, `Assets\Systems`, `Assets\Systems\ManagerBase.cs`
- **Audio and visuals:** `Assets\Data\Game`, `Assets\Data\Game\VisualMappingData.cs`, `Assets\Editor\Drawers`, `Assets\Editor\Drawers\VisualMappingEditor.cs`, `Assets\Systems\Visuals`, `Assets\Systems\Visuals\ActorVisualManager.cs`
- **Data and configuration:** `Assets\Data\Actors`, `Assets\Data\Actors\ActorData.cs`, `Assets\Data\Dialogues`, `Assets\Data\Dialogues\DialogueData.cs`, `Assets\Data\Events`, `Assets\Data\Events\EventData.cs`

## Documentation assessment

- **Source documentation status:** Missing in scanned project files
- **Prior registry audit:** Present: [VisualNovelEngine_audit.md](../source-notes/audits/VisualNovelEngine_audit.md)
- **Documentation gap:** No project-local documentation files were detected at the root, in named docs folders, or in nested README files.

Representative documentation paths:
- None detected.

## Advisory preservation assessment

- **Recommendation:** A prior registry audit already exists; review its findings first and add documentation only where it captures new reusable mechanics or implementation detail. Human decision pending.
- **Reason/evidence:** Evidence: existing audit VisualNovelEngine_audit.md is available; this recommendation avoids duplicating it without review.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
