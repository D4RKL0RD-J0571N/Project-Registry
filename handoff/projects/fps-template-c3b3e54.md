# FPS Template

## Registry fields

- **Stable ID:** `fps-template-c3b3e54`
- **Source path:** `Game Development\FPS Template`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 12
- Child directories: 9
- Source-like files in scannable subtree: 80 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 0
- Project markers: `assembly-csharp.csproj`, `fps.ai.csproj`, `fps.editor.csproj`, `fps.game.csproj`, `fps.gameplay.csproj`, `fps.sln`, `fps.ui.csproj`, `navmeshcomponents.csproj`, `navmeshcomponentseditor.csproj`, `unity.fps.tutorials.csproj`, `unity.microgame.tutorials.csproj`
- Child locations counted (excluding common generated/dependency paths): 122

## Existing description and features

Existing registry audit: [FPS_Template_audit.md](../source-notes/audits/FPS_Template_audit.md). It contains prior architecture, feature, and gap analysis; see the linked source note for details.

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `Assets\FPS\Scripts\AI`, `Assets\FPS\Scripts\AI\EnemyController.cs`, `Assets\FPS\Scripts\AI\EnemyManager.cs`, `Assets\FPS\Scripts\AI\EnemyMobile.cs`, `Assets\FPS\Scripts\AI\EnemyTurret.cs`, `Assets\FPS\Scripts\AI\FollowPlayer.cs`
- **Combat and abilities:** `Assets\FPS\Scripts\Game\Shared`, `Assets\FPS\Scripts\Game\Shared\DamageArea.cs`, `Assets\FPS\Scripts\Game\Shared\WeaponController.cs`, `Assets\FPS\Scripts\Gameplay`, `Assets\FPS\Scripts\Gameplay\ChargedWeaponEffectsHandler.cs`, `Assets\FPS\Scripts\Gameplay\WeaponFuelCellHandler.cs`
- **Inventory and items:** `Assets\FPS\Scripts\Gameplay\Objectives`, `Assets\FPS\Scripts\Gameplay\Objectives\ObjectivePickupItem.cs`
- **AI and pathfinding:** `Assets\FPS\Scripts\AI`, `Assets\FPS\Scripts\AI\NavigationModule.cs`, `Assets\FPS\Scripts\Gameplay`, `Assets\FPS\Scripts\Gameplay\OverheatBehavior.cs`
- **UI and input:** `Assets\FPS\Scripts\Gameplay\Managers`, `Assets\FPS\Scripts\Gameplay\Managers\PlayerInputHandler.cs`, `Assets\FPS\Scripts\UI`, `Assets\FPS\Scripts\UI\FeedbackFlashHUD.cs`
- **Managers and services:** `Assets\FPS\Scripts\AI`, `Assets\FPS\Scripts\AI\EnemyManager.cs`, `Assets\FPS\Scripts\Game\Managers`, `Assets\FPS\Scripts\Game\Managers\ActorsManager.cs`, `Assets\FPS\Scripts\Game\Managers\AudioManager.cs`, `Assets\FPS\Scripts\Game\Managers\EventManager.cs`
- **Audio and visuals:** `Assets\FPS\Scripts\Editor`, `Assets\FPS\Scripts\Editor\ShaderBuildStripping.cs`, `Assets\FPS\Scripts\Game`, `Assets\FPS\Scripts\Game\AudioUtility.cs`, `Assets\FPS\Scripts\Game\Managers`, `Assets\FPS\Scripts\Game\Managers\AudioManager.cs`

## Documentation assessment

- **Source documentation status:** Missing in scanned project files
- **Prior registry audit:** Present: [FPS_Template_audit.md](../source-notes/audits/FPS_Template_audit.md)
- **Documentation gap:** No project-local documentation files were detected at the root, in named docs folders, or in nested README files.

Representative documentation paths:
- None detected.

## Advisory preservation assessment

- **Recommendation:** A prior registry audit already exists; review its findings first and add documentation only where it captures new reusable mechanics or implementation detail. Human decision pending.
- **Reason/evidence:** Evidence: existing audit FPS_Template_audit.md is available; this recommendation avoids duplicating it without review.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
