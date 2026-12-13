# 2DRPG

## Registry fields

- **Stable ID:** `2drpg-527efb7`
- **Source path:** `Game Development\2DRPG`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 29
- Child directories: 12
- Source-like files in scannable subtree: 722 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 1
- Project markers: `2drpg.sln`, `assembly-csharp-editor.csproj`, `assembly-csharp-firstpass.csproj`, `assembly-csharp.csproj`, `data.attributes.csproj`, `data.csproj`, `data.items.csproj`, `data.items.magic.csproj`, `data.items.weapons.csproj`, `data.skills.csproj`, `external.assets.csproj`, `fastscriptreload.editor.csproj`, `fastscriptreload.runtime.csproj`, `gamemanagers.csproj`, `gamemanagers.datamanager.csproj`, `gamemanagers.pool.csproj`, `scripts.actors.csproj`, `scripts.csproj`, `scripts.gamemanagers.csproj`, `scripts.items.csproj`, `sirenix.odininspector.modules.unitymathematics.csproj`
- Child locations counted (excluding common generated/dependency paths): 131

## Existing description and features

Existing registry audit: [2dRPG_audit.md](../source-notes/audits/2dRPG_audit.md). It contains prior architecture, feature, and gap analysis; see the linked source note for details.

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `Assets\Data\Actors`, `Assets\Data\Actors\ActorData.cs`, `Assets\Data\Attributes`, `Assets\Data\Attributes\ActorAttributes.cs`, `Assets\Game Managers`, `Assets\Game Managers\GameActorsManager.cs`
- **Movement and physics:** `Assets\Scripts\Actors`, `Assets\Scripts\Actors\MovementController.cs`
- **Combat and abilities:** `Assets\Data\Combat`, `Assets\Data\Combat\CombatData.cs`, `Assets\Data\Items\Weapons`, `Assets\Data\Items\Weapons\WeaponData.cs`, `Assets\Data\Items\Weapons\WeaponSkill.cs`, `Assets\Data\Magic`
- **Inventory and items:** `Assets\Data\Items`, `Assets\Data\Items\ItemData.cs`, `Assets\Data\Items\Ingredients`, `Assets\Data\Items\Weapons`, `Assets\Game Managers`, `Assets\Game Managers\GameItemManager.cs`
- **AI and pathfinding:** `Assets\Scripts\AI\Pathfinding`, `Assets\Scripts\AI\Pathfinding\Pathfinding.cs`
- **Saving and persistence:** `Assets\Game Managers\Data Manager`, `Assets\Game Managers\Data Manager\SaveData.cs`, `Assets\Scripts\GameUI`, `Assets\Scripts\GameUI\LoadingProgress.cs`, `Assets\Scripts\GameUI\LoadingScreenController.cs`
- **UI and input:** `Assets\Game Managers`, `Assets\Game Managers\GameInputManager.cs`, `Assets\Scripts\GameUI`, `Assets\Scripts\GameUI\InGameMenuController.cs`, `Assets\Scripts\GameUI\MainMenuController.cs`
- **Managers and services:** `Assets\Game Managers`, `Assets\Game Managers\GameActorsManager.cs`, `Assets\Game Managers\GameCombatManager.cs`, `Assets\Game Managers\GameCoroutineManager.cs`, `Assets\Game Managers\GameInputManager.cs`, `Assets\Game Managers\GameItemManager.cs`
- **Data and configuration:** `Assets\Data`, `Assets\Data\EntityData.cs`, `Assets\Data\Actors`, `Assets\Data\Actors\ActorData.cs`, `Assets\Data\Attributes`, `Assets\Data\Attributes\AttributeData.cs`

## Documentation assessment

- **Source documentation status:** Thin: 1 documentation files detected
- **Prior registry audit:** Present: [2dRPG_audit.md](../source-notes/audits/2dRPG_audit.md)
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Game Development\2DRPG\2dRPG_audit.md`

## Advisory preservation assessment

- **Recommendation:** A prior registry audit already exists; review its findings first and add documentation only where it captures new reusable mechanics or implementation detail. Human decision pending.
- **Reason/evidence:** Evidence: existing audit 2dRPG_audit.md is available; this recommendation avoids duplicating it without review.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
