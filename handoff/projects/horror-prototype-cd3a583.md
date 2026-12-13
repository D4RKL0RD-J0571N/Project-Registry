# Horror Prototype

## Registry fields

- **Stable ID:** `horror-prototype-cd3a583`
- **Source path:** `Game Development\Horror Prototype`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 5
- Child directories: 10
- Source-like files in scannable subtree: 90 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 1
- Project markers: `assembly-csharp-editor.csproj`, `assembly-csharp.csproj`, `fps.gameplay.csproj`, `horror prototype.sln`
- Child locations counted (excluding common generated/dependency paths): 348

## Existing description and features

Existing registry audit: [horror_prototype_project_audit_report.MD](../source-notes/audits/horror_prototype_project_audit_report.MD). It contains prior architecture, feature, and gap analysis; see the linked source note for details.

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `Assets\Scripts\AI`, `Assets\Scripts\AI\EnemyController.cs`, `Assets\Scripts\AI\EnemyManager.cs`, `Assets\Scripts\AI\EnemyMobile.cs`, `Assets\Scripts\AI\EnemyTurret.cs`, `Assets\Scripts\AI\FollowPlayer.cs`
- **Combat and abilities:** `Assets\Scripts\Game\Shared`, `Assets\Scripts\Game\Shared\DamageArea.cs`, `Assets\Scripts\Game\Shared\WeaponController.cs`, `Assets\Scripts\GamePlay`, `Assets\Scripts\GamePlay\ChargedWeaponEffectsHandler.cs`, `Assets\Scripts\GamePlay\WeaponFuelCellHandler.cs`
- **Inventory and items:** `Assets\Scripts\GamePlay\Objectives`, `Assets\Scripts\GamePlay\Objectives\ObjectivePickupItem.cs`
- **AI and pathfinding:** `Assets\Scripts\AI`, `Assets\Scripts\AI\NavigationModule.cs`, `Assets\Scripts\GamePlay`, `Assets\Scripts\GamePlay\OverheatBehavior.cs`, `Assets\Scripts\UserInterface`, `Assets\Scripts\UserInterface\MenuNavigation.cs`
- **Saving and persistence:** `Assets\Scripts\UserInterface`, `Assets\Scripts\UserInterface\LoadSceneButton.cs`
- **UI and input:** `Assets\Scripts\GamePlay\Managers`, `Assets\Scripts\GamePlay\Managers\PlayerInputHandler.cs`, `Assets\Scripts\UserInterface`, `Assets\Scripts\UserInterface\FeedbackFlashHUD.cs`, `Assets\Scripts\UserInterface\InGameMenuManager.cs`, `Assets\Scripts\UserInterface\MenuNavigation.cs`
- **Managers and services:** `Assets\Scripts\AI`, `Assets\Scripts\AI\EnemyManager.cs`, `Assets\Scripts\Game\Managers`, `Assets\Scripts\Game\Managers\ActorsManager.cs`, `Assets\Scripts\Game\Managers\AudioManager.cs`, `Assets\Scripts\Game\Managers\EventManager.cs`
- **Audio and visuals:** `Assets\Scripts\EditorExtended`, `Assets\Scripts\EditorExtended\ShaderBuildStripping.cs`, `Assets\Scripts\Game`, `Assets\Scripts\Game\AudioUtility.cs`, `Assets\Scripts\Game\Managers`, `Assets\Scripts\Game\Managers\AudioManager.cs`

## Documentation assessment

- **Source documentation status:** Thin: 1 documentation files detected
- **Prior registry audit:** Present: [horror_prototype_project_audit_report.MD](../source-notes/audits/horror_prototype_project_audit_report.MD)
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Game Development\Horror Prototype\horror_prototype_project_audit_report.MD`

## Advisory preservation assessment

- **Recommendation:** A prior registry audit already exists; review its findings first and add documentation only where it captures new reusable mechanics or implementation detail. Human decision pending.
- **Reason/evidence:** Evidence: existing audit horror_prototype_project_audit_report.MD is available; this recommendation avoids duplicating it without review.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
