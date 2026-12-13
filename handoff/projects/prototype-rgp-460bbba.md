# Prototype RGP

## Registry fields

- **Stable ID:** `prototype-rgp-460bbba`
- **Source path:** `Game Development\Prototype RGP`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 13
- Child directories: 11
- Source-like files in scannable subtree: 61 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 0
- Project markers: `actors.csproj`, `assembly-csharp-editor-firstpass.csproj`, `assembly-csharp-editor.csproj`, `assembly-csharp-firstpass.csproj`, `assembly-csharp.csproj`, `combat.csproj`, `containers.csproj`, `core.csproj`, `items.csproj`, `magic.effects.csproj`, `prototype rgp.sln`, `sirenix.odininspector.modules.unitymathematics.csproj`
- Child locations counted (excluding common generated/dependency paths): 44

## Existing description and features

Existing registry audit: [Prototype_RGP_audit.md](../source-notes/audits/Prototype_RGP_audit.md). It contains prior architecture, feature, and gap analysis; see the linked source note for details.

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `Assets\Scripts\Actors`, `Assets\Scripts\Actors\ActorData.cs`, `Assets\Scripts\Actors\Combat`, `Assets\Scripts\Actors\Components`, `Assets\Scripts\Actors\Components\ActorInstance.cs`, `Assets\Scripts\Actors\Components\Attributes`
- **Movement and physics:** `Assets\Scripts\Actors\Components\Movement`, `Assets\Scripts\Actors\Components\Movement\JumpComponent.cs`, `Assets\Scripts\Actors\Components\Movement\MovementComponent.cs`, `Assets\Scripts\Actors\Components\Movement\MovementController.cs`, `Assets\Scripts\Actors\Components\Movement\MovementState.cs`
- **Combat and abilities:** `Assets\Scripts\Actors\Combat`, `Assets\Scripts\Items\Weapons`, `Assets\Scripts\Items\Weapons\WeaponComponent.cs`, `Assets\Scripts\Items\Weapons\WeaponData.cs`, `Assets\Scripts\Magic\Effects`
- **Inventory and items:** `Assets\Scripts\Actors\Components\Inventory`, `Assets\Scripts\Actors\Components\Inventory\InventoryComponent.cs`, `Assets\Scripts\Items`, `Assets\Scripts\Items\ItemData.cs`, `Assets\Scripts\Items\Components`, `Assets\Scripts\Items\Components\ItemInstance.cs`
- **Procedural generation and levels:** `Assets\Scripts\Actors\Components\Stats`, `Assets\Scripts\Actors\Components\Stats\ActorLevelProgressionComponent.cs`
- **UI and input:** `Assets\Scripts\Actors\Components\Player\Input`, `Assets\Scripts\Actors\Components\Player\Input\IMovementInputProvider.cs`, `Assets\Scripts\Actors\Components\Player\Input\PlayerInputComponent.cs`
- **Managers and services:** `Assets\Scripts\Managers`, `Assets\Scripts\Managers\GameManager.cs`
- **Data and configuration:** `Assets\Scripts`, `Assets\Scripts\EntityData.cs`, `Assets\Scripts\Actors`, `Assets\Scripts\Actors\ActorData.cs`, `Assets\Scripts\Actors\Components\Attributes`, `Assets\Scripts\Actors\Components\Attributes\AttributeData.cs`

## Documentation assessment

- **Source documentation status:** Missing in scanned project files
- **Prior registry audit:** Present: [Prototype_RGP_audit.md](../source-notes/audits/Prototype_RGP_audit.md)
- **Documentation gap:** No project-local documentation files were detected at the root, in named docs folders, or in nested README files.

Representative documentation paths:
- None detected.

## Advisory preservation assessment

- **Recommendation:** A prior registry audit already exists; review its findings first and add documentation only where it captures new reusable mechanics or implementation detail. Human decision pending.
- **Reason/evidence:** Evidence: existing audit Prototype_RGP_audit.md is available; this recommendation avoids duplicating it without review.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
