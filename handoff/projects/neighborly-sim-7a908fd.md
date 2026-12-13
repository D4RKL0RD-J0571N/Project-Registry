# Neighborly Sim

## Registry fields

- **Stable ID:** `neighborly-sim-7a908fd`
- **Source path:** `Test Workflow\Neighborly Sim`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 5
- Child directories: 9
- Source-like files in scannable subtree: 54 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 2
- Project markers: `assembly-csharp-editor.csproj`, `assembly-csharp.csproj`, `neighborly sim.sln`
- Child locations counted (excluding common generated/dependency paths): 23

## Existing description and features

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `Assets\Scripts\Actors`, `Assets\Scripts\Actors\ActorManager.cs`, `Assets\Scripts\Core`, `Assets\Scripts\Core\ActorInstance.cs`, `Assets\Scripts\Core\ActorManager.cs`, `Assets\Scripts\Data`
- **Saving and persistence:** `Assets\Scripts\Data\Database`, `Assets\Scripts\Data\Database\ActorDatabase.cs`, `Assets\Scripts\Data\Database\DialogueDatabase.cs`, `Assets\Scripts\Data\Database\EventDatabase.cs`, `Assets\Scripts\Data\Database\FlagDatabase.cs`, `Assets\Scripts\Data\Database\LocationDatabase.cs`
- **Dialogue and narrative:** `Assets\Scripts\Core`, `Assets\Scripts\Core\DebugDialogueUI.cs`, `Assets\Scripts\Core\DialogueManager.cs`, `Assets\Scripts\Data\Database`, `Assets\Scripts\Data\Database\DialogueDatabase.cs`, `Assets\Scripts\Data\Dialogue`
- **UI and input:** `Assets\Scripts\Core`, `Assets\Scripts\Core\DebugDialogueUI.cs`, `Assets\Scripts\Core\IDialogueUI.cs`, `Assets\Scripts\Editor\Tests`, `Assets\Scripts\Editor\Tests\TestDialogueUI.cs`
- **Managers and services:** `Assets\Scripts\Actors`, `Assets\Scripts\Actors\ActorManager.cs`, `Assets\Scripts\Core`, `Assets\Scripts\Core\ActorManager.cs`, `Assets\Scripts\Core\DialogueManager.cs`, `Assets\Scripts\Core\EventManager.cs`
- **Data and configuration:** `Assets\Scripts\Data`, `Assets\Scripts\Data\ActorData.cs`, `Assets\Scripts\Data\EventData.cs`, `Assets\Scripts\Data\FlagData.cs`, `Assets\Scripts\Data\LocationData.cs`, `Assets\Scripts\Data\ScheduleData.cs`

## Documentation assessment

- **Source documentation status:** Thin: 2 documentation files detected
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Test Workflow\Neighborly Sim\GDD.txt`
- `Test Workflow\Neighborly Sim\Assets\Documentation\Project_Analysis_Summary.md`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 54 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
