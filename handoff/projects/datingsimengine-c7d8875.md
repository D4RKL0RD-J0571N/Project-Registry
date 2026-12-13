# DatingSimEngine

## Registry fields

- **Stable ID:** `datingsimengine-c7d8875`
- **Source path:** `Game Development\DatingSimEngine`
- **Tentative type:** Unclassified candidate
- **Classification confidence:** Low
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 3
- Child directories: 5
- Source-like files in scannable subtree: 465 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 212
- Project markers: None detected at the project root
- Child locations counted (excluding common generated/dependency paths): 374

## Existing description and features

Existing registry audit: [DatingSimEngine_audit.md](../source-notes/audits/DatingSimEngine_audit.md). It contains prior architecture, feature, and gap analysis; see the linked source note for details.

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `New Test Project Debug Mode ON\Assets\SpecToolkit\Generated`, `New Test Project Debug Mode ON\Assets\SpecToolkit\Generated\PlayerSystem.cs`, `New Test Project Debug Mode ON\Assets\SpecToolkit\Generated\PlayerSystemTests.cs`, `RPG 2026\Assets\Scripts\Domain\ActorSystem`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\Actor.cs`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\ActorService.cs`
- **Movement and physics:** `RPG 2026\Assets\Scripts\Domain\ActorSystem`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\MovementComponent.cs`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\PlayerMovementService.cs`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\Events`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\Events\MovementInputEvent.cs`, `RPG 2026\Assets\Scripts\Domain\PlayerMovement\Interfaces`
- **Combat and abilities:** `RPG 2026\Assets\Scripts\Domain\CombatSystem`, `RPG 2026\Assets\Scripts\Domain\CombatSystem\CombatService.cs`, `RPG 2026\Assets\Scripts\Domain\CombatSystem\CombatStats.cs`, `RPG 2026\Assets\Scripts\Domain\CombatSystem\DamageCalculator.cs`, `RPG 2026\Assets\Scripts\Domain\CombatSystem\Events`, `RPG 2026\Assets\Scripts\Domain\CombatSystem\Events\DamageEvent.cs`
- **Inventory and items:** `RPG 2026\Assets\Scripts\Domain\CombatSystem`, `RPG 2026\Assets\Scripts\Domain\CombatSystem\LootTable.cs`, `RPG 2026\Assets\Scripts\Domain\Inventory\Interfaces`, `RPG 2026\Assets\Scripts\Domain\Inventory\Models`, `RPG 2026\Assets\Scripts\Domain\Inventory\Models\InventoryModels.cs`, `RPG 2026\Assets\Scripts\Domain\InventorySystem`
- **Procedural generation and levels:** `RPG 2026\Assets\Scripts\Domain\WorldGeneration`, `RPG 2026\Assets\Scripts\Domain\WorldGeneration\Events`, `RPG 2026\Assets\Scripts\Domain\WorldGeneration\Types`, `RPG 2026\Assets\Scripts\Infrastructure\WorldGeneration`, `RPG 2026\Assets\Scripts\Infrastructure\WorldGeneration\Config`, `RPG 2026\Assets\Tests\EditMode\specs\010-world-generation`
- **Saving and persistence:** `RPG 2026\Assets\Scripts\Domain\PersistenceSystem`, `RPG 2026\Assets\Scripts\Domain\PersistenceSystem\PersistenceEvents.cs`, `RPG 2026\Assets\Scripts\Editor\PersistenceSystem`, `RPG 2026\Assets\Scripts\Editor\PersistenceSystem\PersistenceSettingsCreator.cs`, `RPG 2026\Assets\Scripts\Infrastructure\PersistenceSystem`, `RPG 2026\Assets\Scripts\Infrastructure\PersistenceSystem\PersistenceService.cs`
- **Dialogue and narrative:** `v1\Assets\Data\Dialogues`, `v1\Assets\Data\Dialogues\DialogueData.cs`, `v1\Assets\Editor\Drawers`, `v1\Assets\Editor\Drawers\DialogueChoiceDrawer.cs`, `v1\Assets\Editor\Drawers\DialogueNodeDrawer.cs`, `v1\Assets\Editor\Windows`
- **UI and input:** `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Templates`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Templates\InterfaceTemplate.cs`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\Events`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\Events\MovementInputEvent.cs`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\Events\SprintInputEvent.cs`, `RPG 2026\Assets\Scripts\Infrastructure\Input`
- **Managers and services:** `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Runtime\Core`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Runtime\Core\GameEventManager.cs`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Runtime\Core\ServiceLocator.cs`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Runtime\Interfaces`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Runtime\Interfaces\IGameService.cs`, `RPG 2026\Assets\Scripts\Core`
- **Audio and visuals:** `RPG 2026\Assets\Scripts\Infrastructure\ActorSystem`, `RPG 2026\Assets\Scripts\Infrastructure\ActorSystem\CameraFollowView.cs`, `RPG 2026\Assets\Scripts\Infrastructure\CameraSystem`, `RPG 2026\Assets\Scripts\Infrastructure\CameraSystem\CameraController.cs`, `RPG 2026\Assets\Scripts\Infrastructure\CameraSystem\CameraService.cs`, `RPG 2026\Assets\Scripts\Infrastructure\CameraSystem\CameraSettings.cs`
- **Networking and integration:** `RPG 2026\Assets\Tests\PlayMode\specs\003-resource-system`, `RPG 2026\Assets\Tests\PlayMode\specs\003-resource-system\ResourceIntegrationTests.cs`, `RPG 2026\Assets\Tests\PlayMode\specs\004-combat-system`, `RPG 2026\Assets\Tests\PlayMode\specs\004-combat-system\CombatIntegrationTests.cs`, `RPG 2026\Assets\Tests\PlayMode\specs\005-build-system`, `RPG 2026\Assets\Tests\PlayMode\specs\005-build-system\BuildIntegrationTests.cs`
- **Data and configuration:** `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Core`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Core\SpecToolkitConfig.cs`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Templates`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Templates\ModelTemplate.cs`, `RPG 2026\Assets\Scripts\Domain\Common`, `RPG 2026\Assets\Scripts\Domain\Common\EntityData.cs`

## Documentation assessment

- **Source documentation status:** Existing documentation: 212 files detected; coverage not verified
- **Prior registry audit:** Present: [DatingSimEngine_audit.md](../source-notes/audits/DatingSimEngine_audit.md)
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Game Development\DatingSimEngine\V1 Architectural Insights.MD`
- `Game Development\DatingSimEngine\v1_baseline.md`
- `Game Development\DatingSimEngine\VNEngine Domain Glossary.MD`
- `Game Development\DatingSimEngine\RPG 2026\Docs\ARCH_RUNTIME_BRIDGE_M1.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\Architecture.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\AUDIT_REPORT.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\AUDIT_REPORT_2026_03_20.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\AuditRegistry.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\CHANGELOG.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\constitution.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\CONTEXT_SNAPSHOT.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\DEVELOPMENT_PROMPT.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\EVENTS.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\GDD.v0.1.MD`
- `Game Development\DatingSimEngine\RPG 2026\Docs\INVARIANTS_RUNTIME_BRIDGE.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\LLM_MASTER_GUIDANCE.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\PROJECT_STATUS_REPORT.md`
- `Game Development\DatingSimEngine\RPG 2026\Docs\RuntimeBridge_API_Reference.md`
- Plus 194 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** A prior registry audit already exists; review its findings first and add documentation only where it captures new reusable mechanics or implementation detail. Human decision pending.
- **Reason/evidence:** Evidence: existing audit DatingSimEngine_audit.md is available; this recommendation avoids duplicating it without review.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
