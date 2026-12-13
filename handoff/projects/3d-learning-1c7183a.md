# 3D Learning

## Registry fields

- **Stable ID:** `3d-learning-1c7183a`
- **Source path:** `Game Development\3D Learning`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 7
- Child directories: 11
- Source-like files in scannable subtree: 38 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 1
- Project markers: `3d learning.sln`, `assembly-csharp-editor.csproj`, `assembly-csharp.csproj`
- Child locations counted (excluding common generated/dependency paths): 19

## Existing description and features

Existing registry audit: [3D_Learning_Prototype_audit_plan.md](../source-notes/audits/3D_Learning_Prototype_audit_plan.md). It contains prior architecture, feature, and gap analysis; see the linked source note for details.

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `Assets\Scripts`, `Assets\Scripts\InputEventsPlayer.cs`, `Assets\Scripts\Actors`, `Assets\Scripts\Actors\Actor.cs`, `Assets\Scripts\Actors\ActorAction.cs`, `Assets\Scripts\Actors\ActorData.cs`
- **Saving and persistence:** `Assets\Scripts\Serialization`, `Assets\Scripts\Serialization\ActorSaveData.cs`, `Assets\Scripts\Serialization\SaveData.cs`, `Assets\Scripts\Serialization\SaveGame.cs`, `Assets\Scripts\Serialization\SaveSystem.cs`
- **UI and input:** `Assets\Input`, `Assets\Input\InputSystem_Actions.cs`, `Assets\Scripts`, `Assets\Scripts\InputEventsPlayer.cs`, `Assets\Scripts\InputEventsUI.cs`, `Assets\Scripts\InputHandler.cs`
- **Managers and services:** `Assets\Scripts`, `Assets\Scripts\GameEventManager.cs`, `Assets\Scripts\GameManager.cs`, `Assets\Scripts\SpawnManager.cs`, `Assets\Scripts\Actors`, `Assets\Scripts\Actors\ActorManager.cs`
- **Data and configuration:** `Assets\Scripts`, `Assets\Scripts\ActionData.cs`, `Assets\Scripts\EffectData.cs`, `Assets\Scripts\Actors`, `Assets\Scripts\Actors\ActorData.cs`, `Assets\Scripts\Attributes`

## Documentation assessment

- **Source documentation status:** Thin: 1 documentation files detected
- **Prior registry audit:** Present: [3D_Learning_Prototype_audit_plan.md](../source-notes/audits/3D_Learning_Prototype_audit_plan.md)
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Game Development\3D Learning\3D_Learning_Prototype_audit_plan.md`

## Advisory preservation assessment

- **Recommendation:** A prior registry audit already exists; review its findings first and add documentation only where it captures new reusable mechanics or implementation detail. Human decision pending.
- **Reason/evidence:** Evidence: existing audit 3D_Learning_Prototype_audit_plan.md is available; this recommendation avoids duplicating it without review.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
