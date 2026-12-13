# Project-X

## Registry fields

- **Stable ID:** `project-x-b090314`
- **Source path:** `Game Development\Project-X`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 7
- Child directories: 10
- Source-like files in scannable subtree: 685 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 1
- Project markers: `assembly-csharp-editor.csproj`, `assembly-csharp-firstpass.csproj`, `assembly-csharp.csproj`, `project-x.sln`, `sirenix.odininspector.modules.unitymathematics.csproj`
- Child locations counted (excluding common generated/dependency paths): 148

## Existing description and features

Existing registry audit: [project_X_audit.md](../source-notes/audits/project_X_audit.md). It contains prior architecture, feature, and gap analysis; see the linked source note for details.

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `Assets\Scripts\Actors`, `Assets\Scripts\Actors\BaseActor.cs`, `Assets\Scripts\Actors\PlayerController.cs`, `Assets\Scripts\Components\ActorAttributes`, `Assets\Scripts\Components\ActorGraphics`, `Assets\Scripts\Components\ActorInput`
- **Movement and physics:** `Assets\Behavior Designer Movement\Editor\Object Drawers`, `Assets\Behavior Designer Movement\Editor\Object Drawers\MovementObjectDrawerUtility.cs`, `Assets\Behavior Designer Movement\Scripts`, `Assets\Behavior Designer Movement\Scripts\GroupMovement.cs`, `Assets\Behavior Designer Movement\Scripts\Movement.cs`, `Assets\Behavior Designer Movement\Scripts\MovementUtility.cs`
- **Combat and abilities:** `Assets\Scripts\Components\ActorSkills`, `Assets\Scripts\Components\ActorSkills\SkillsCollection.cs`, `Assets\Scripts\Components\GameMagic`, `Assets\Scripts\Components\GameMagic\MagicEffectComponent.cs`, `Assets\Scripts\Components\GameMagic\SpellComponent.cs`, `Assets\Scripts\Components\GameWeapons`
- **Inventory and items:** `Assets\Scripts\Components\ActorInventory`, `Assets\Scripts\Components\ActorInventory\InventoryComponent.cs`, `Assets\Scripts\Components\GameItems`, `Assets\Scripts\Components\GameItems\ItemComponent.cs`, `Assets\Scripts\GameDebug`, `Assets\Scripts\GameDebug\DebugAddItem.cs`
- **AI and pathfinding:** `Assets\Behavior Designer Movement\Editor\Object Drawers`, `Assets\Behavior Designer Movement\Scripts`, `Assets\Behavior Designer Movement\Scripts\BehaviorSelection.cs`, `Assets\Behavior Designer Movement\Scripts\Tasks`
- **Procedural generation and levels:** `Assets\InteliMap Pro\Scripts\Core`, `Assets\InteliMap Pro\Scripts\Core\InteliMapGenerator.cs`, `Assets\InteliMap Pro\Scripts\Editor`, `Assets\InteliMap Pro\Scripts\Editor\GeneratorDataEditor.cs`, `Assets\InteliMap Pro\Scripts\Editor\GeneratorTool.cs`, `Assets\InteliMap Pro\Scripts\Editor\InteliMapGeneratorEditor.cs`
- **Saving and persistence:** `Assets\Scripts\GameDebug`, `Assets\Scripts\GameDebug\DebugLoadGame.cs`, `Assets\Scripts\GameDebug\DebugSaveGame.cs`, `Assets\Scripts\GameManagers`, `Assets\Scripts\GameManagers\SaveLoadManager.cs`, `Assets\Scripts\Utils`
- **UI and input:** `Assets\Scripts\Components\ActorInput`, `Assets\Scripts\Components\ActorInput\PlayerInputComponent.cs`, `Assets\Scripts\Components\GameUI`, `Assets\Scripts\Components\GameUI\ContainerUserInterface.cs`, `Assets\Scripts\Components\GameUI\WheelMenuUserInterface.cs`
- **Managers and services:** `Assets\Scripts\GameManagers`, `Assets\Scripts\GameManagers\GameManager.cs`, `Assets\Scripts\GameManagers\GameProgressManager.cs`, `Assets\Scripts\GameManagers\GameSceneManager.cs`, `Assets\Scripts\GameManagers\InteractionManager.cs`, `Assets\Scripts\GameManagers\SaveLoadManager.cs`
- **Audio and visuals:** `Assets\TextMesh Pro\Examples & Extras\Scripts`, `Assets\TextMesh Pro\Examples & Extras\Scripts\CameraController.cs`, `Assets\TextMesh Pro\Examples & Extras\Scripts\ShaderPropAnimator.cs`
- **Data and configuration:** `Assets\InteliMap Pro\Scripts\Connectivity`, `Assets\InteliMap Pro\Scripts\Connectivity\ConnectivityData.cs`, `Assets\InteliMap Pro\Scripts\Editor`, `Assets\InteliMap Pro\Scripts\Editor\GeneratorDataEditor.cs`, `Assets\InteliMap Pro\Scripts\Generator`, `Assets\InteliMap Pro\Scripts\Generator\GeneratorData.cs`

## Documentation assessment

- **Source documentation status:** Thin: 1 documentation files detected
- **Prior registry audit:** Present: [project_X_audit.md](../source-notes/audits/project_X_audit.md)
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Game Development\Project-X\project_X_audit.md`

## Advisory preservation assessment

- **Recommendation:** A prior registry audit already exists; review its findings first and add documentation only where it captures new reusable mechanics or implementation detail. Human decision pending.
- **Reason/evidence:** Evidence: existing audit project_X_audit.md is available; this recommendation avoids duplicating it without review.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
