# 3D Prototype Template

## Registry fields

- **Stable ID:** `3d-prototype-template-e080560`
- **Source path:** `Game Development\3D Prototype Template`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 7
- Child directories: 9
- Source-like files in scannable subtree: 93 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 0
- Project markers: `3d prototype.sln`, `assembly-csharp-editor-firstpass.csproj`, `assembly-csharp-editor.csproj`, `assembly-csharp-firstpass.csproj`, `assembly-csharp.csproj`, `sirenix.odininspector.modules.unitymathematics.csproj`
- Child locations counted (excluding common generated/dependency paths): 95

## Existing description and features

Existing registry audit: [3D_Prototype_Template_audit.md](../source-notes/audits/3D_Prototype_Template_audit.md). It contains prior architecture, feature, and gap analysis; see the linked source note for details.

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `Assets\Scripts\Actors\Player`, `Assets\Scripts\Actors\Player\PlayerController.cs`, `Assets\Scripts\AI`, `Assets\Scripts\AI\EnemyController.cs`, `Assets\Scripts\AI\EnemyManager.cs`, `Assets\Scripts\AI\EnemyMobile.cs`
- **Movement and physics:** `Assets\Scripts\Movement`, `Assets\Scripts\Movement\MovementComponent.cs`
- **Combat and abilities:** `Assets\Scripts\Game\Shared`, `Assets\Scripts\Game\Shared\DamageArea.cs`, `Assets\Scripts\Game\Shared\WeaponController.cs`, `Assets\Scripts\Gameplay`, `Assets\Scripts\Gameplay\ChargedWeaponEffectsHandler.cs`, `Assets\Scripts\Gameplay\WeaponFuelCellHandler.cs`
- **Inventory and items:** `Assets\Scripts\Gameplay\Objectives`, `Assets\Scripts\Gameplay\Objectives\ObjectivePickupItem.cs`
- **AI and pathfinding:** `Assets\Scripts\AI`, `Assets\Scripts\AI\NavigationModule.cs`, `Assets\Scripts\Gameplay`, `Assets\Scripts\Gameplay\OverheatBehavior.cs`, `Assets\Scripts\UI`, `Assets\Scripts\UI\MenuNavigation.cs`
- **Saving and persistence:** `Assets\Scripts\UI`, `Assets\Scripts\UI\LoadSceneButton.cs`
- **UI and input:** `Assets\Scripts\Gameplay\Managers`, `Assets\Scripts\Gameplay\Managers\PlayerInputHandler.cs`, `Assets\Scripts\Input`, `Assets\Scripts\Input\InputHandler.cs`, `Assets\Scripts\Input\InputSystem_Actions.cs`, `Assets\Scripts\UI`
- **Managers and services:** `Assets\Scripts\AI`, `Assets\Scripts\AI\EnemyManager.cs`, `Assets\Scripts\Game\Managers`, `Assets\Scripts\Game\Managers\ActorsManager.cs`, `Assets\Scripts\Game\Managers\AudioManager.cs`, `Assets\Scripts\Game\Managers\EventManager.cs`
- **Audio and visuals:** `Assets\Scripts\Cameras`, `Assets\Scripts\Cameras\CameraController.cs`, `Assets\Scripts\CustomEditor_Ext`, `Assets\Scripts\CustomEditor_Ext\ShaderBuildStripping.cs`, `Assets\Scripts\Game`, `Assets\Scripts\Game\AudioUtility.cs`

## Documentation assessment

- **Source documentation status:** Missing in scanned project files
- **Prior registry audit:** Present: [3D_Prototype_Template_audit.md](../source-notes/audits/3D_Prototype_Template_audit.md)
- **Documentation gap:** No project-local documentation files were detected at the root, in named docs folders, or in nested README files.

Representative documentation paths:
- None detected.

## Advisory preservation assessment

- **Recommendation:** A prior registry audit already exists; review its findings first and add documentation only where it captures new reusable mechanics or implementation detail. Human decision pending.
- **Reason/evidence:** Evidence: existing audit 3D_Prototype_Template_audit.md is available; this recommendation avoids duplicating it without review.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
