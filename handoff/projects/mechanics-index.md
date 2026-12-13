# Mechanics and implementation search index

This index points to candidate source areas by project and file-name clues. Clues are unverified; inspect the linked profile and source project before treating anything as reusable.

Every keep/document decision remains yours.

## Code-reviewed reusable patterns

These entries link to behavior checked in source during this registry pass. Follow the cited source paths in the project profile before applying a pattern elsewhere.

- [Signal Breacher](signal-breacher-991ce2d.md) — Bezier formation entry and dive movement; deterministic data-driven weapon rolls with paired visual recipes; gated tactical-skill progression; sanitized run settings and seed handling; versioned, checksummed save migration.
- [3D 2D World](3d-2d-world-74e7778.md) — typed event bus with disposable subscriptions; service registration and lifecycle; generic object pool; event-driven movement; inventory and crafting flow. Its documented procedural room-generation pipeline was not found in the checked source tree.
- [Character Companion Game](character-companion-game-8f20a98.md) — pointer hit zones mapped to affection changes, mood thresholds, temporary reactions, cooldowns, and a small PlayerPrefs save.

The categorized lists below are filename and folder clues, not code-reviewed claims.

## Actors and characters

- [1DayGame](1daygame-9349fa3.md) — `Assets\Scripts\Input`, `Assets\Scripts\Input\PlayerInputActions.cs`, `Assets\Scripts\Player`, `Assets\Scripts\Player\PlayerController.cs`
- [2D_RPG-master](2d-rpg-master-d2aad63.md) — `Assets\Data\Actors\Player`, `Assets\Data\Actors\Player\Player.cs`, `Assets\Data\Actors\Player\PlayerInputManager.cs`, `Assets\Data\Actors\Player\PlayerMovementLogic.cs`
- [2DRPG](2drpg-527efb7.md) — `Assets\Data\Actors`, `Assets\Data\Actors\ActorData.cs`, `Assets\Data\Attributes`, `Assets\Data\Attributes\ActorAttributes.cs`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\CodeMonkey\Toolkit\Prototypes\Prototype_ShopSimulator\Scripts`, `Assets\CodeMonkey\Toolkit\Prototypes\Prototype_ShopSimulator\Scripts\PlayerInteractSingleUI.cs`, `Assets\CodeMonkey\Toolkit\Prototypes\Prototype_ShopSimulator\Scripts\PlayerShopSimulator.cs`, `Assets\CodeMonkey\Toolkit\Prototypes\Prototype_ShopSimulator\Scripts\InteractionSystem`
- [3D Learning](3d-learning-1c7183a.md) — `Assets\Scripts`, `Assets\Scripts\InputEventsPlayer.cs`, `Assets\Scripts\Actors`, `Assets\Scripts\Actors\Actor.cs`
- [3d learning prototyoe old backup only](3d-learning-prototyoe-old-backup-only-3acf7ce.md) — `Scripts`, `Scripts\InputEventsPlayer.cs`, `Scripts\Actors`, `Scripts\Actors\Actor.cs`
- [3D Prototype Template](3d-prototype-template-e080560.md) — `Assets\Scripts\Actors\Player`, `Assets\Scripts\Actors\Player\PlayerController.cs`, `Assets\Scripts\AI`, `Assets\Scripts\AI\EnemyController.cs`
- [Character Companion Game](character-companion-game-8f20a98.md) — `Assets\Scripts`, `Assets\Scripts\CharacterManager.cs`, `Assets\Scripts\CharacterState.cs`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `New Test Project Debug Mode ON\Assets\SpecToolkit\Generated`, `New Test Project Debug Mode ON\Assets\SpecToolkit\Generated\PlayerSystem.cs`, `New Test Project Debug Mode ON\Assets\SpecToolkit\Generated\PlayerSystemTests.cs`, `RPG 2026\Assets\Scripts\Domain\ActorSystem`
- [Downloads](downloads-3d079a9.md) — `ReferenceArchives\Cowsins\Inputs`, `ReferenceArchives\Cowsins\Inputs\PlayerActions.cs`, `ReferenceArchives\Cowsins\Scripts\Enemies`, `ReferenceArchives\Cowsins\Scripts\Enemies\CircularTargetEnemy.cs`
- [FanvueOperation](fanvueoperation-1a90540.md) — `scripts`, `scripts\generate_character_sheets.py`
- [FPS Template](fps-template-c3b3e54.md) — `Assets\FPS\Scripts\AI`, `Assets\FPS\Scripts\AI\EnemyController.cs`, `Assets\FPS\Scripts\AI\EnemyManager.cs`, `Assets\FPS\Scripts\AI\EnemyMobile.cs`
- [Horror Prototype](horror-prototype-cd3a583.md) — `Assets\Scripts\AI`, `Assets\Scripts\AI\EnemyController.cs`, `Assets\Scripts\AI\EnemyManager.cs`, `Assets\Scripts\AI\EnemyMobile.cs`
- [Management Prototype](management-prototype-9170237.md) — `Assets\Scripts\InputHandlers`, `Assets\Scripts\InputHandlers\InputEventsPlayer.cs`
- [Maze](maze-2323a02.md) — `Assets\Input`, `Assets\Input\PlayerInputActions.cs`, `Assets\Player`, `Assets\Player\PlayerController.cs`
- [MazePrototype](mazeprototype-c122452.md) — `Assets\Scripts\Input`, `Assets\Scripts\Input\PlayerInputActions.cs`, `Assets\Scripts\Player`, `Assets\Scripts\Player\PlayerController.cs`
- [Mod Translator](mod-translator-2b84074.md) — `src\ui-workbench\src\components\phase4`, `src\ui-workbench\src\components\phase4\DialogueAudioPlayer.tsx`
- [nebula-view](nebula-view-f1e7e4f.md) — `src\components`, `src\components\AnimeEpisodePlayer.tsx`, `src\components\EmbedPlayer.tsx`, `src\components\MiniPlayer.tsx`
- [Neighborly Sim](neighborly-sim-7a908fd.md) — `Assets\Scripts\Actors`, `Assets\Scripts\Actors\ActorManager.cs`, `Assets\Scripts\Core`, `Assets\Scripts\Core\ActorInstance.cs`
- [Project-X](project-x-b090314.md) — `Assets\Scripts\Actors`, `Assets\Scripts\Actors\BaseActor.cs`, `Assets\Scripts\Actors\PlayerController.cs`, `Assets\Scripts\Components\ActorAttributes`
- [Prototype RGP](prototype-rgp-460bbba.md) — `Assets\Scripts\Actors`, `Assets\Scripts\Actors\ActorData.cs`, `Assets\Scripts\Actors\Combat`, `Assets\Scripts\Actors\Components`
- [SlowLifeFarmingSim](slowlifefarmingsim-4ffe4b2.md) — `Assets\Scripts\Gameplay\VoxelEngine\Player`, `Assets\Scripts\Gameplay\VoxelEngine\Player\VoxelCharacterController.cs`
- [VisualNovelEngine](visualnovelengine-69a0f4a.md) — `Assets\Data\Actors`, `Assets\Data\Actors\ActorData.cs`, `Assets\Systems\Actors`, `Assets\Systems\Actors\ActorInstance.cs`

## Movement and physics

- [2D_RPG-master](2d-rpg-master-d2aad63.md) — `Assets\Data\Actors\Player`, `Assets\Data\Actors\Player\PlayerMovementLogic.cs`
- [2DRPG](2drpg-527efb7.md) — `Assets\Scripts\Actors`, `Assets\Scripts\Actors\MovementController.cs`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\GSpawn - Level Designer\Scripts\Level Design\Gizmos\Object Transform Gizmos`, `Assets\GSpawn - Level Designer\Scripts\Level Design\Gizmos\Object Transform Gizmos\ObjectMoveGizmo.cs`, `Assets\GSpawn - Level Designer\Scripts\Level Design\Physics`, `Assets\GSpawn - Level Designer\Scripts\Level Design\Physics\PhysicsSimulation.cs`
- [3D Prototype Template](3d-prototype-template-e080560.md) — `Assets\Scripts\Movement`, `Assets\Scripts\Movement\MovementComponent.cs`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `RPG 2026\Assets\Scripts\Domain\ActorSystem`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\MovementComponent.cs`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\PlayerMovementService.cs`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\Events`
- [Downloads](downloads-3d079a9.md) — `Assets unity v2\07_Effects & Particle Systems & Shaders\03_Water\Water 2D Tool\Water2D_Tool\Examples\Scripts`, `Assets unity v2\07_Effects & Particle Systems & Shaders\03_Water\Water 2D Tool\Water2D_Tool\Examples\Scripts\CloudMovement.cs`, `Assets unity v2\07_Effects & Particle Systems & Shaders\03_Water\Water 2D Tool\Water2D_Tool\Examples\Scripts\MoveObjects.cs`, `ReferenceArchives\Cowsins\Scripts\Behaviours\Movement Behaviours`
- [Project-X](project-x-b090314.md) — `Assets\Behavior Designer Movement\Editor\Object Drawers`, `Assets\Behavior Designer Movement\Editor\Object Drawers\MovementObjectDrawerUtility.cs`, `Assets\Behavior Designer Movement\Scripts`, `Assets\Behavior Designer Movement\Scripts\GroupMovement.cs`
- [Prototype RGP](prototype-rgp-460bbba.md) — `Assets\Scripts\Actors\Components\Movement`, `Assets\Scripts\Actors\Components\Movement\JumpComponent.cs`, `Assets\Scripts\Actors\Components\Movement\MovementComponent.cs`, `Assets\Scripts\Actors\Components\Movement\MovementController.cs`

## Combat and abilities

- [2D_RPG-master](2d-rpg-master-d2aad63.md) — `Assets\Data\BaseClasses`, `Assets\Data\BaseClasses\BaseMagicEffect.cs`, `Assets\Data\BaseClasses\BaseSkill.cs`, `Assets\Data\BaseClasses\BaseWeapon.cs`
- [2DRPG](2drpg-527efb7.md) — `Assets\Data\Combat`, `Assets\Data\Combat\CombatData.cs`, `Assets\Data\Items\Weapons`, `Assets\Data\Items\Weapons\WeaponData.cs`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\DamageNumbersPro\Demo\Scripts`, `Assets\DamageNumbersPro\Demo C#`, `Assets\DamageNumbersPro\Scripts`, `Assets\DamageNumbersPro\Scripts\DamageNumberGUI.cs`
- [3D Prototype Template](3d-prototype-template-e080560.md) — `Assets\Scripts\Game\Shared`, `Assets\Scripts\Game\Shared\DamageArea.cs`, `Assets\Scripts\Game\Shared\WeaponController.cs`, `Assets\Scripts\Gameplay`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `RPG 2026\Assets\Scripts\Domain\CombatSystem`, `RPG 2026\Assets\Scripts\Domain\CombatSystem\CombatService.cs`, `RPG 2026\Assets\Scripts\Domain\CombatSystem\CombatStats.cs`, `RPG 2026\Assets\Scripts\Domain\CombatSystem\DamageCalculator.cs`
- [Downloads](downloads-3d079a9.md) — `ReferenceArchives\Cowsins\Scripts\Behaviours\Weapon Behaviours`, `ReferenceArchives\Cowsins\Scripts\Behaviours\Weapon Behaviours\WeaponEffectsSystem.cs`, `ReferenceArchives\Cowsins\Scripts\Behaviours\Weapon Behaviours\WeaponInventorySystem.cs`, `ReferenceArchives\Cowsins\Scripts\Behaviours\Weapon Behaviours\WeaponWeightSystem.cs`
- [FPS Template](fps-template-c3b3e54.md) — `Assets\FPS\Scripts\Game\Shared`, `Assets\FPS\Scripts\Game\Shared\DamageArea.cs`, `Assets\FPS\Scripts\Game\Shared\WeaponController.cs`, `Assets\FPS\Scripts\Gameplay`
- [Horror Prototype](horror-prototype-cd3a583.md) — `Assets\Scripts\Game\Shared`, `Assets\Scripts\Game\Shared\DamageArea.cs`, `Assets\Scripts\Game\Shared\WeaponController.cs`, `Assets\Scripts\GamePlay`
- [nebula-view](nebula-view-f1e7e4f.md) — `scripts`, `scripts\generate-skills-report.js`, `src\lib\skills`
- [Project-X](project-x-b090314.md) — `Assets\Scripts\Components\ActorSkills`, `Assets\Scripts\Components\ActorSkills\SkillsCollection.cs`, `Assets\Scripts\Components\GameMagic`, `Assets\Scripts\Components\GameMagic\MagicEffectComponent.cs`
- [Prototype RGP](prototype-rgp-460bbba.md) — `Assets\Scripts\Actors\Combat`, `Assets\Scripts\Items\Weapons`, `Assets\Scripts\Items\Weapons\WeaponComponent.cs`, `Assets\Scripts\Items\Weapons\WeaponData.cs`
- [signal-breacher](signal-breacher-991ce2d.md) — `src\assets`, `src\assets\layeredWeaponComposer.ts`, `src\assets\weaponLayerRegistry.ts`, `src\domain`

## Inventory and items

- [2D_RPG-master](2d-rpg-master-d2aad63.md) — `Assets\Data\BaseClasses`, `Assets\Data\BaseClasses\BaseConsumableItem.cs`, `Assets\Data\BaseClasses\BaseItem.cs`, `Assets\Data\BaseClasses\Scriptable`
- [2DRPG](2drpg-527efb7.md) — `Assets\Data\Items`, `Assets\Data\Items\ItemData.cs`, `Assets\Data\Items\Ingredients`, `Assets\Data\Items\Weapons`
- [3-way-inventory-reconciliation-main](3-way-inventory-reconciliation-main-45691c9.md) — `src\dotnet\Acr.Core\Models`, `src\dotnet\Acr.Core\Models\BultosPresentationItem.cs`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\Data\Config`, `Assets\Data\Config\ItemData.cs`, `Assets\GSpawn - Level Designer\Scripts\Level Design\Int Pattern`, `Assets\GSpawn - Level Designer\Scripts\Level Design\Int Pattern\UIIntPatternItem.cs`
- [3D Prototype Template](3d-prototype-template-e080560.md) — `Assets\Scripts\Gameplay\Objectives`, `Assets\Scripts\Gameplay\Objectives\ObjectivePickupItem.cs`
- [commerce-studio](commerce-studio-35849d5.md) — `src\components\admin`, `src\components\admin\InventoryLog.tsx`, `src\lib\queries`, `src\lib\queries\inventory.ts`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `RPG 2026\Assets\Scripts\Domain\CombatSystem`, `RPG 2026\Assets\Scripts\Domain\CombatSystem\LootTable.cs`, `RPG 2026\Assets\Scripts\Domain\Inventory\Interfaces`, `RPG 2026\Assets\Scripts\Domain\Inventory\Models`
- [Downloads](downloads-3d079a9.md) — `ReferenceArchives\Cowsins\Scripts\Behaviours\Weapon Behaviours`, `ReferenceArchives\Cowsins\Scripts\Behaviours\Weapon Behaviours\WeaponInventorySystem.cs`, `ReferenceArchives\Cowsins\Scripts\PickUpSystem`, `ReferenceArchives\Cowsins\Scripts\PickUpSystem\Item_SO.cs`
- [filantea-rbk](filantea-rbk-f4738f8.md) — `src\app\api\inventory\movements`, `src\server\repositories`, `src\server\repositories\inventoryRepo.ts`
- [FPS Template](fps-template-c3b3e54.md) — `Assets\FPS\Scripts\Gameplay\Objectives`, `Assets\FPS\Scripts\Gameplay\Objectives\ObjectivePickupItem.cs`
- [Horror Prototype](horror-prototype-cd3a583.md) — `Assets\Scripts\GamePlay\Objectives`, `Assets\Scripts\GamePlay\Objectives\ObjectivePickupItem.cs`
- [OmniFetch](omnifetch-24b43df.md) — `test_item_failure.py`
- [Project-X](project-x-b090314.md) — `Assets\Scripts\Components\ActorInventory`, `Assets\Scripts\Components\ActorInventory\InventoryComponent.cs`, `Assets\Scripts\Components\GameItems`, `Assets\Scripts\Components\GameItems\ItemComponent.cs`
- [Prototype RGP](prototype-rgp-460bbba.md) — `Assets\Scripts\Actors\Components\Inventory`, `Assets\Scripts\Actors\Components\Inventory\InventoryComponent.cs`, `Assets\Scripts\Items`, `Assets\Scripts\Items\ItemData.cs`
- [store-rbk](store-rbk-b6977e3.md) — `src\components\admin`, `src\components\admin\InventoryLog.tsx`, `src\lib\queries`, `src\lib\queries\inventory.ts`

## AI and pathfinding

- [2DRPG](2drpg-527efb7.md) — `Assets\Scripts\AI\Pathfinding`, `Assets\Scripts\AI\Pathfinding\Pathfinding.cs`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\Magic Pig Games (Infinity PBR)\Northstar Tracking System\Editor`, `Assets\Magic Pig Games (Infinity PBR)\Northstar Tracking System\Editor\NavigationBarEditor.cs`, `Assets\Magic Pig Games (Infinity PBR)\Northstar Tracking System\Scripts`, `Assets\Magic Pig Games (Infinity PBR)\Northstar Tracking System\Scripts\NavigationBar.cs`
- [3D Prototype Template](3d-prototype-template-e080560.md) — `Assets\Scripts\AI`, `Assets\Scripts\AI\NavigationModule.cs`, `Assets\Scripts\Gameplay`, `Assets\Scripts\Gameplay\OverheatBehavior.cs`
- [Downloads](downloads-3d079a9.md) — `ReferenceArchives\Cowsins\Scripts\Behaviours\Movement Behaviours`, `ReferenceArchives\Cowsins\Scripts\Behaviours\Movement Behaviours\BasicMovementBehaviour.cs`, `ReferenceArchives\Cowsins\Scripts\Behaviours\Movement Behaviours\CameraLookBehaviour.cs`, `ReferenceArchives\Cowsins\Scripts\Behaviours\Movement Behaviours\ClimbLadderBehaviour.cs`
- [Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator](enterprise-ai-crm-human-in-the-loop-orchestra-0da98e5.md) — `test_ai_conn.py`, `client\src\components\admin\tabs`, `client\src\components\admin\tabs\BehaviorTab.tsx`, `server\services`
- [FPS Template](fps-template-c3b3e54.md) — `Assets\FPS\Scripts\AI`, `Assets\FPS\Scripts\AI\NavigationModule.cs`, `Assets\FPS\Scripts\Gameplay`, `Assets\FPS\Scripts\Gameplay\OverheatBehavior.cs`
- [Horror Prototype](horror-prototype-cd3a583.md) — `Assets\Scripts\AI`, `Assets\Scripts\AI\NavigationModule.cs`, `Assets\Scripts\GamePlay`, `Assets\Scripts\GamePlay\OverheatBehavior.cs`
- [Jafeth Web](jafeth-web-8efbff7.md) — `src\components\shared`, `src\components\shared\NavigationHeader.tsx`
- [Mod Translator](mod-translator-2b84074.md) — `src\ModTranslator.AiGateway`, `src\ModTranslator.AiGateway\AiBatchCoordinator.cs`, `src\ModTranslator.AiGateway\AiBatchModels.cs`, `src\ModTranslator.AiGateway\AiConnectionDetector.cs`
- [nebula-view](nebula-view-f1e7e4f.md) — `src\lib`, `src\lib\navigation.ts`
- [Night Shift](night-shift-ab9dd42.md) — `Assets\Scripts\Interaction System\Behaviours`, `Assets\Scripts\Interaction System\Behaviours\TransformBehaviour.cs`, `Assets\Scripts\Interaction System\Core`, `Assets\Scripts\Interaction System\Core\IInteractionBehaviour.cs`
- [Project-X](project-x-b090314.md) — `Assets\Behavior Designer Movement\Editor\Object Drawers`, `Assets\Behavior Designer Movement\Scripts`, `Assets\Behavior Designer Movement\Scripts\BehaviorSelection.cs`, `Assets\Behavior Designer Movement\Scripts\Tasks`
- [VNSoldier](vnsoldier-caae60a.md) — `Unity Project\design-system-src\Assets\DesignSystem\Runtime\Behaviour`, `Unity Project\design-system-src\Assets\DesignSystem\Runtime\Behaviour\DesignSystemBehaviourBase.cs`, `Unity Project\design-system-src\Assets\DesignSystem\Runtime\Behaviour\PanelRenderer`, `Unity Project\design-system-src\Assets\DesignSystem\Runtime\Behaviour\PanelRenderer\DesignSystemBehaviour.cs`

## Procedural generation and levels

- [1DayGame](1daygame-9349fa3.md) — `Assets\Scripts\Level`, `Assets\Scripts\Level\MazeCell.cs`, `Assets\Scripts\Level\MazeGenerator.cs`, `Assets\Scripts\Level\MazeTile.cs`
- [2D_RPG-master](2d-rpg-master-d2aad63.md) — `Assets\Data\Global`, `Assets\Data\Global\LevelStat.cs`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\GSpawn - Level Designer\Scripts`, `Assets\GSpawn - Level Designer\Scripts\Camera`, `Assets\GSpawn - Level Designer\Scripts\Commands`, `Assets\GSpawn - Level Designer\Scripts\Core`
- [AetherForge](aetherforge-50aff6d.md) — `tests\AetherForge.Tests\Mutagen`, `tests\AetherForge.Tests\Mutagen\PluginGenerationTests.cs`
- [ai-research-agent](ai-research-agent-effb82f.md) — `core`, `core\doc_generator.py`, `core\report_generator.py`
- [Character Companion Game](character-companion-game-8f20a98.md) — `Assets\Scripts`, `Assets\Scripts\PlaceholderSpriteGenerator.cs`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `RPG 2026\Assets\Scripts\Domain\WorldGeneration`, `RPG 2026\Assets\Scripts\Domain\WorldGeneration\Events`, `RPG 2026\Assets\Scripts\Domain\WorldGeneration\Types`, `RPG 2026\Assets\Scripts\Infrastructure\WorldGeneration`
- [Downloads](downloads-3d079a9.md) — `ReferenceArchives\Cowsins\Scripts\Effects`, `ReferenceArchives\Cowsins\Scripts\Effects\ProceduralShot.cs`, `ReferenceArchives\Cowsins\Scripts\Effects\ProceduralShot_SO.cs`
- [local-ai-companion-agentic-version](local-ai-companion-agentic-version-96d1dd0.md) — `scripts\reporting`, `scripts\reporting\summary_generator.py`
- [Maze](maze-2323a02.md) — `Assets\Level\Data\Scripts`, `Assets\Level\Data\Scripts\MazeCell.cs`, `Assets\Level\Detection\Scripts`, `Assets\Level\Lighting\Scripts`
- [MazePrototype](mazeprototype-c122452.md) — `Assets\Scripts\Level`, `Assets\Scripts\Level\MazeCell.cs`, `Assets\Scripts\Level\MazeGenerator.cs`, `Assets\Scripts\Level\MazeTile.cs`
- [nebula-view](nebula-view-f1e7e4f.md) — `src\lib\utils`, `src\lib\utils\slug-generator.ts`, `src\lib\utils\url-generation.ts`
- [Night Shift](night-shift-ab9dd42.md) — `Assets\Scripts\Interaction System\Generation`, `Assets\Scripts\Interaction System\Generation\CabinetGenerator.cs`
- [Project-X](project-x-b090314.md) — `Assets\InteliMap Pro\Scripts\Core`, `Assets\InteliMap Pro\Scripts\Core\InteliMapGenerator.cs`, `Assets\InteliMap Pro\Scripts\Editor`, `Assets\InteliMap Pro\Scripts\Editor\GeneratorDataEditor.cs`
- [Prototype RGP](prototype-rgp-460bbba.md) — `Assets\Scripts\Actors\Components\Stats`, `Assets\Scripts\Actors\Components\Stats\ActorLevelProgressionComponent.cs`
- [signal-breacher](signal-breacher-991ce2d.md) — `src\domain`, `src\domain\proceduralWeapons.ts`
- [SlowLifeFarmingSim](slowlifefarmingsim-4ffe4b2.md) — `Assets\Scripts\Gameplay\VoxelEngine\Debug`, `Assets\Scripts\Gameplay\VoxelEngine\Debug\TestWorldGenerator.cs`, `Assets\Scripts\Gameplay\VoxelEngine\Generation`, `Assets\Scripts\Gameplay\VoxelEngine\Generation\IWorldGenerator.cs`
- [snake-prototype](snake-prototype-ae59d56.md) — `Assets\Scripts\Systems\Level`, `Assets\Scripts\Systems\Level\LevelConfig.cs`, `Assets\Scripts\Systems\Level\LevelFlowManager.cs`, `Assets\Scripts\Systems\Level\LevelGenerator.cs`
- [the-vault](the-vault-f9a7e33.md) — `frontend\src\components`, `frontend\src\components\GenerationProgress.tsx`, `frontend\src\hooks`, `frontend\src\hooks\useGenerationStatus.ts`

## Saving and persistence

- [2DRPG](2drpg-527efb7.md) — `Assets\Game Managers\Data Manager`, `Assets\Game Managers\Data Manager\SaveData.cs`, `Assets\Scripts\GameUI`, `Assets\Scripts\GameUI\LoadingProgress.cs`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\Data\Databases`, `Assets\Data\Databases\Database.cs`, `Assets\Data\Databases\DatabaseLookup.cs`, `Assets\HypertonicGames\GridPlacement\Samples\Basic Grid Demo\Scripts\SavingAndLoading`
- [3D Learning](3d-learning-1c7183a.md) — `Assets\Scripts\Serialization`, `Assets\Scripts\Serialization\ActorSaveData.cs`, `Assets\Scripts\Serialization\SaveData.cs`, `Assets\Scripts\Serialization\SaveGame.cs`
- [3d learning prototyoe old backup only](3d-learning-prototyoe-old-backup-only-3acf7ce.md) — `Scripts\Serialization`, `Scripts\Serialization\ActorSaveData.cs`, `Scripts\Serialization\SaveData.cs`, `Scripts\Serialization\SaveGame.cs`
- [3D Prototype Template](3d-prototype-template-e080560.md) — `Assets\Scripts\UI`, `Assets\Scripts\UI\LoadSceneButton.cs`
- [AetherForge](aetherforge-50aff6d.md) — `tests\AetherForge.Tests\Manifest`, `tests\AetherForge.Tests\Manifest\ManifestSerializationTests.cs`, `tests\AetherForge.Tests\Plans`, `tests\AetherForge.Tests\Plans\ModPlanSerializationTests.cs`
- [Character Companion Game](character-companion-game-8f20a98.md) — `Assets\Scripts`, `Assets\Scripts\SaveSystem.cs`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `RPG 2026\Assets\Scripts\Domain\PersistenceSystem`, `RPG 2026\Assets\Scripts\Domain\PersistenceSystem\PersistenceEvents.cs`, `RPG 2026\Assets\Scripts\Editor\PersistenceSystem`, `RPG 2026\Assets\Scripts\Editor\PersistenceSystem\PersistenceSettingsCreator.cs`
- [Downloads](downloads-3d079a9.md) — `Assets unity v2\08_Terrain\Proland_v3\Assets\Proland\Scripts\Core\Exceptions`, `Assets unity v2\08_Terrain\Proland_v3\Assets\Proland\Scripts\Core\Exceptions\InvalidStorageException.cs`, `Assets unity v2\08_Terrain\Proland_v3\Assets\Proland\Scripts\Core\Producer`, `Assets unity v2\08_Terrain\Proland_v3\Assets\Proland\Scripts\Core\Producer\CBTileStorage.cs`
- [Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator](enterprise-ai-crm-human-in-the-loop-orchestra-0da98e5.md) — `server`, `server\database.py`
- [gamedevagent](gamedevagent-9a729b0.md) — `src\gamedevagent`, `src\gamedevagent\storage.py`
- [Horror Prototype](horror-prototype-cd3a583.md) — `Assets\Scripts\UserInterface`, `Assets\Scripts\UserInterface\LoadSceneButton.cs`
- [HubSpot-Opera](hubspot-opera-9743dbe.md) — `src\Opera.Integration.Infrastructure\Persistence`, `src\Opera.Integration.Infrastructure\Persistence\DatabaseMigrator.cs`, `tests\Opera.Integration.UnitTests\Persistence`
- [HubSpot-Opera Middleware Integration Technical Demo](hubspot-opera-middleware-integration-technica-e5abb86.md) — `HubSpotOpera.Infrastructure\Persistence`
- [Jafeth Web](jafeth-web-8efbff7.md) — `src\app\[locale]\dashboard`, `src\app\[locale]\dashboard\loading.tsx`, `src\app\[locale]\dashboard\day\[id]`, `src\app\[locale]\dashboard\day\[id]\loading.tsx`
- [Mod Translator](mod-translator-2b84074.md) — `src\ModTranslator.Persistence.Sqlite`, `src\ModTranslator.Persistence.Sqlite\Dictionaries`
- [nebula-view](nebula-view-f1e7e4f.md) — `src\app\[locale]\anime\[id]`, `src\app\[locale]\anime\[id]\loading.tsx`, `src\app\[locale]\movie\[id]`, `src\app\[locale]\movie\[id]\loading.tsx`
- [Neighborly Sim](neighborly-sim-7a908fd.md) — `Assets\Scripts\Data\Database`, `Assets\Scripts\Data\Database\ActorDatabase.cs`, `Assets\Scripts\Data\Database\DialogueDatabase.cs`, `Assets\Scripts\Data\Database\EventDatabase.cs`
- [portfolio-site](portfolio-site-e1f9bcc.md) — `api`, `api\save-content.js`
- [Project-X](project-x-b090314.md) — `Assets\Scripts\GameDebug`, `Assets\Scripts\GameDebug\DebugLoadGame.cs`, `Assets\Scripts\GameDebug\DebugSaveGame.cs`, `Assets\Scripts\GameManagers`
- [signal-breacher](signal-breacher-991ce2d.md) — `src\persistence`, `src\persistence\cloudSaveBridge.ts`, `src\persistence\persistence.test.ts`, `src\utils`
- [SlowLifeFarmingSim](slowlifefarmingsim-4ffe4b2.md) — `Assets\Scripts\Gameplay\VoxelEngine\Persistence`, `Assets\Scripts\Gameplay\VoxelEngine\Persistence\FileWorldPersistence.cs`, `Assets\Scripts\Gameplay\VoxelEngine\Persistence\IWorldPersistence.cs`
- [the-vault](the-vault-f9a7e33.md) — `.backup\.back-pre-phase-two\backend\tests`, `.backup\.back-pre-phase-two\backend\tests\test_storage.py`, `.backup\.back-pre-phase-two\backend\vault\storage`, `.backup\.back-pre-phase-two\backend\vault\storage\database.py`
- [VisualNovelEngine](visualnovelengine-69a0f4a.md) — `Assets\Databases`, `Assets\Databases\Database.cs`, `Assets\Databases\DatabaseLookup.cs`, `Assets\Systems\SaveSystem`
- [YARVIS](yarvis-667c8e7.md) — `backend\db`, `backend\db\database.py`

## Dialogue and narrative

- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\GSpawn - Level Designer\Scripts\UI`, `Assets\GSpawn - Level Designer\Scripts\UI\PluginProgressDialog.cs`, `Assets\Scripts\Domain\Dialogue`, `Assets\Scripts\Gameplay\UI`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `v1\Assets\Data\Dialogues`, `v1\Assets\Data\Dialogues\DialogueData.cs`, `v1\Assets\Editor\Drawers`, `v1\Assets\Editor\Drawers\DialogueChoiceDrawer.cs`
- [Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator](enterprise-ai-crm-human-in-the-loop-orchestra-0da98e5.md) — `client\@\components\ui`, `client\@\components\ui\dialog.tsx`, `client\src\components`, `client\src\components\ConversationList.tsx`
- [local-ai-companion](local-ai-companion-97488a0.md) — `core`, `core\conversation_manager.py`, `tests`, `tests\test_conversation_manager.py`
- [Mod Translator](mod-translator-2b84074.md) — `src\ui-workbench\src\components\phase4`, `src\ui-workbench\src\components\phase4\DialogueAudioPlayer.tsx`
- [nebula-view](nebula-view-f1e7e4f.md) — `src\components`, `src\components\AuthDialog.tsx`
- [Neighborly Sim](neighborly-sim-7a908fd.md) — `Assets\Scripts\Core`, `Assets\Scripts\Core\DebugDialogueUI.cs`, `Assets\Scripts\Core\DialogueManager.cs`, `Assets\Scripts\Data\Database`
- [signal-breacher](signal-breacher-991ce2d.md) — `src\domain`, `src\domain\storyAndSwarm.test.ts`, `src\domain\storyContent.ts`, `src\ui`
- [VisualNovelEngine](visualnovelengine-69a0f4a.md) — `Assets\Data\Dialogues`, `Assets\Data\Dialogues\DialogueData.cs`, `Assets\Editor\Drawers`, `Assets\Editor\Drawers\DialogueChoiceDrawer.cs`

## UI and input

- [1DayGame](1daygame-9349fa3.md) — `Assets\Scripts\Input`, `Assets\Scripts\Input\InputHandler.cs`, `Assets\Scripts\Input\PlayerInputActions.cs`
- [2D_RPG-master](2d-rpg-master-d2aad63.md) — `Assets\Data\Actors\Player`, `Assets\Data\Actors\Player\PlayerInputManager.cs`, `Assets\Misc\UI`, `Assets\Misc\UI\PauseMenu.cs`
- [2DRPG](2drpg-527efb7.md) — `Assets\Game Managers`, `Assets\Game Managers\GameInputManager.cs`, `Assets\Scripts\GameUI`, `Assets\Scripts\GameUI\InGameMenuController.cs`
- [3 Way Inventory Reconciliation backup](3-way-inventory-reconciliation-backup-6450a7f.md) — `src`, `src\ui_helpers.py`
- [3-way-inventory-reconciliation-main](3-way-inventory-reconciliation-main-45691c9.md) — `src`, `src\ui_helpers.py`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets`, `Assets\InputSystem_Actions.cs`, `Assets\CodeMonkey\Toolkit\Prototypes\Prototype_ShopSimulator\Scripts`, `Assets\CodeMonkey\Toolkit\Prototypes\Prototype_ShopSimulator\Scripts\PlayerInteractSingleUI.cs`
- [3D Learning](3d-learning-1c7183a.md) — `Assets\Input`, `Assets\Input\InputSystem_Actions.cs`, `Assets\Scripts`, `Assets\Scripts\InputEventsPlayer.cs`
- [3d learning prototyoe old backup only](3d-learning-prototyoe-old-backup-only-3acf7ce.md) — `Scripts`, `Scripts\InputEventsPlayer.cs`, `Scripts\InputEventsUI.cs`, `Scripts\InputHandler.cs`
- [3D Prototype Template](3d-prototype-template-e080560.md) — `Assets\Scripts\Gameplay\Managers`, `Assets\Scripts\Gameplay\Managers\PlayerInputHandler.cs`, `Assets\Scripts\Input`, `Assets\Scripts\Input\InputHandler.cs`
- [Character Companion Game](character-companion-game-8f20a98.md) — `Assets\Scripts`, `Assets\Scripts\InputActionHandler.cs`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Templates`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Templates\InterfaceTemplate.cs`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\Events`, `RPG 2026\Assets\Scripts\Domain\ActorSystem\Events\MovementInputEvent.cs`
- [Downloads](downloads-3d079a9.md) — `Assets unity v2\07_Effects & Particle Systems & Shaders\03_Water\Water 2D Tool\Water2D_Tool\Editor`, `Assets unity v2\07_Effects & Particle Systems & Shaders\03_Water\Water 2D Tool\Water2D_Tool\Editor\Water2D_Menu.cs`, `Assets unity v2\07_Effects & Particle Systems & Shaders\03_Water\Water 2D Tool\Water2D_Tool\Examples\Scripts`, `Assets unity v2\07_Effects & Particle Systems & Shaders\03_Water\Water 2D Tool\Water2D_Tool\Examples\Scripts\SceneMenu.cs`
- [Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator](enterprise-ai-crm-human-in-the-loop-orchestra-0da98e5.md) — `client\@\components\ui`, `client\@\components\ui\dropdown-menu.tsx`, `client\@\components\ui\input.tsx`, `client\src\components\ui`
- [FPS Template](fps-template-c3b3e54.md) — `Assets\FPS\Scripts\Gameplay\Managers`, `Assets\FPS\Scripts\Gameplay\Managers\PlayerInputHandler.cs`, `Assets\FPS\Scripts\UI`, `Assets\FPS\Scripts\UI\FeedbackFlashHUD.cs`
- [Horror Prototype](horror-prototype-cd3a583.md) — `Assets\Scripts\GamePlay\Managers`, `Assets\Scripts\GamePlay\Managers\PlayerInputHandler.cs`, `Assets\Scripts\UserInterface`, `Assets\Scripts\UserInterface\FeedbackFlashHUD.cs`
- [Jafeth Web](jafeth-web-8efbff7.md) — `src\components\ui`, `src\data`, `src\data\ui-content.ts`
- [Management Prototype](management-prototype-9170237.md) — `Assets\Input`, `Assets\Input\InputSystem_Actions.cs`, `Assets\Scripts\InputHandlers`, `Assets\Scripts\InputHandlers\CameraInputUtils.cs`
- [Maze](maze-2323a02.md) — `Assets\Input`, `Assets\Input\InputHandler.cs`, `Assets\Input\PlayerInputActions.cs`, `Assets\UIMenu`
- [MazePrototype](mazeprototype-c122452.md) — `Assets\Scripts\Input`, `Assets\Scripts\Input\InputHandler.cs`, `Assets\Scripts\Input\PlayerInputActions.cs`, `Assets\Scripts\UIMenu`
- [Mod Translator](mod-translator-2b84074.md) — `scripts`, `scripts\verify-ui-playwright.py`, `src\ui-workbench`, `src\ui-workbench\src`
- [nebula-view](nebula-view-f1e7e4f.md) — `src\components`, `src\components\SearchInput.tsx`, `src\components\UserMenu.tsx`, `src\components\ui`
- [Neighborly Sim](neighborly-sim-7a908fd.md) — `Assets\Scripts\Core`, `Assets\Scripts\Core\DebugDialogueUI.cs`, `Assets\Scripts\Core\IDialogueUI.cs`, `Assets\Scripts\Editor\Tests`
- [portfolio-site](portfolio-site-e1f9bcc.md) — `src\components\ui`
- [Project-X](project-x-b090314.md) — `Assets\Scripts\Components\ActorInput`, `Assets\Scripts\Components\ActorInput\PlayerInputComponent.cs`, `Assets\Scripts\Components\GameUI`, `Assets\Scripts\Components\GameUI\ContainerUserInterface.cs`
- [Prototype RGP](prototype-rgp-460bbba.md) — `Assets\Scripts\Actors\Components\Player\Input`, `Assets\Scripts\Actors\Components\Player\Input\IMovementInputProvider.cs`, `Assets\Scripts\Actors\Components\Player\Input\PlayerInputComponent.cs`
- [signal-breacher](signal-breacher-991ce2d.md) — `src\input`, `src\input\touchControlController.ts`, `src\ui`, `src\ui\GameMenusOverlay.tsx`
- [SlowLifeFarmingSim](slowlifefarmingsim-4ffe4b2.md) — `Assets`, `Assets\InputSystem_Actions.cs`, `Assets\Scripts\Core\Input`, `Assets\Scripts\Core\Input\InputEvents.cs`
- [snake-prototype](snake-prototype-ae59d56.md) — `Assets\Scripts\Systems\Input`, `Assets\Scripts\Systems\Input\InputManager.cs`, `Assets\Scripts\Systems\UI`, `Assets\Scripts\Systems\UI\HighscoreUI.cs`
- [TrackA_Tourism_Rebuild](tracka-tourism-rebuild-b123373.md) — `src\components\ui`
- [VNSoldier](vnsoldier-caae60a.md) — `Unity Project\design-system-src\Assets\Showcase\Runtime`, `Unity Project\design-system-src\Assets\Showcase\Runtime\ShowcaseModeHud.cs`
- [YARVIS](yarvis-667c8e7.md) — `frontend\src\lib\stores`, `frontend\src\lib\stores\ui-store.ts`

## Managers and services

- [2D_RPG-master](2d-rpg-master-d2aad63.md) — `Assets\Data\Actors\Player`, `Assets\Data\Actors\Player\PlayerInputManager.cs`, `Assets\Misc\Manager`, `Assets\Misc\Manager\ContainerManager.cs`
- [2DRPG](2drpg-527efb7.md) — `Assets\Game Managers`, `Assets\Game Managers\GameActorsManager.cs`, `Assets\Game Managers\GameCombatManager.cs`, `Assets\Game Managers\GameCoroutineManager.cs`
- [3-way-inventory-reconciliation-main](3-way-inventory-reconciliation-main-45691c9.md) — `src\dotnet\Acr.Core\Services`, `src\dotnet\Acr.Core\Services\BomAllocationService.cs`, `src\dotnet\Acr.Infrastructure\Excel`, `src\dotnet\Acr.Infrastructure\Excel\DailyLogService.cs`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\CodeMonkey\Toolkit\Prototypes\Prototype_ShopSimulator\Scripts`, `Assets\CodeMonkey\Toolkit\Prototypes\Prototype_ShopSimulator\Scripts\CustomerManager.cs`, `Assets\CodeMonkey\Toolkit\Prototypes\Prototype_ShopSimulator\Scripts\PriceManager.cs`, `Assets\DamageNumbersPro\Demo\Scripts`
- [3D Learning](3d-learning-1c7183a.md) — `Assets\Scripts`, `Assets\Scripts\GameEventManager.cs`, `Assets\Scripts\GameManager.cs`, `Assets\Scripts\SpawnManager.cs`
- [3d learning prototyoe old backup only](3d-learning-prototyoe-old-backup-only-3acf7ce.md) — `Scripts`, `Scripts\GameEventManager.cs`, `Scripts\GameManager.cs`, `Scripts\SpawnManager.cs`
- [3D Prototype Template](3d-prototype-template-e080560.md) — `Assets\Scripts\AI`, `Assets\Scripts\AI\EnemyManager.cs`, `Assets\Scripts\Game\Managers`, `Assets\Scripts\Game\Managers\ActorsManager.cs`
- [AetherForge](aetherforge-50aff6d.md) — `src\AetherForge.Domain\Contracts`, `src\AetherForge.Domain\Contracts\IBackupManager.cs`, `src\AetherForge.Infrastructure\Staging`, `src\AetherForge.Infrastructure\Staging\TimestampedBackupManager.cs`
- [Character Companion Game](character-companion-game-8f20a98.md) — `Assets\Scripts`, `Assets\Scripts\CharacterManager.cs`
- [commerce-studio](commerce-studio-35849d5.md) — `src\components\admin`, `src\components\admin\CategoryManager.tsx`, `src\components\admin\ImageManager.tsx`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Runtime\Core`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Runtime\Core\GameEventManager.cs`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Runtime\Core\ServiceLocator.cs`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Runtime\Interfaces`
- [Downloads](downloads-3d079a9.md) — `Assets unity v2\08_Terrain\Proland_v3\Assets\Proland\Scripts\Core\Utilities`, `Assets unity v2\08_Terrain\Proland_v3\Assets\Proland\Scripts\Core\Utilities\Manager.cs`, `ReferenceArchives\Cowsins\Scripts\Editor`, `ReferenceArchives\Cowsins\Scripts\Editor\TagLayerInitializationManager.cs`
- [Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator](enterprise-ai-crm-human-in-the-loop-orchestra-0da98e5.md) — `server\services`, `server\services\auth_service.py`, `server\services\knowledge_service.py`, `server\services\whatsapp_service.py`
- [filantea-rbk](filantea-rbk-f4738f8.md) — `src\server\services`, `src\server\services\financeService.ts`
- [FPS Template](fps-template-c3b3e54.md) — `Assets\FPS\Scripts\AI`, `Assets\FPS\Scripts\AI\EnemyManager.cs`, `Assets\FPS\Scripts\Game\Managers`, `Assets\FPS\Scripts\Game\Managers\ActorsManager.cs`
- [Horror Prototype](horror-prototype-cd3a583.md) — `Assets\Scripts\AI`, `Assets\Scripts\AI\EnemyManager.cs`, `Assets\Scripts\Game\Managers`, `Assets\Scripts\Game\Managers\ActorsManager.cs`
- [HubSpot-Opera](hubspot-opera-9743dbe.md) — `src\Opera.Integration.Domain\Contracts`, `src\Opera.Integration.Domain\Contracts\IDeduplicationService.cs`, `src\Opera.Integration.Domain\Contracts\IMonitoringService.cs`, `src\Opera.Integration.Domain\Contracts\INotificationService.cs`
- [HubSpot-Opera Middleware Integration Technical Demo](hubspot-opera-middleware-integration-technica-e5abb86.md) — `HubSpotOpera.Core\Interfaces`, `HubSpotOpera.Core\Interfaces\IMapperService.cs`, `HubSpotOpera.Core\Services`, `HubSpotOpera.Core\Services\MapperService.cs`
- [local-ai-companion](local-ai-companion-97488a0.md) — `core`, `core\conversation_manager.py`, `core\memory_manager.py`, `tests`
- [local-ai-companion-agentic-version](local-ai-companion-agentic-version-96d1dd0.md) — `scripts`, `scripts\project_manager.py`, `src\agent`, `src\agent\profile_manager.py`
- [Lumina Automated Context-Aware Engagement & Compliance Engine](lumina-automated-context-aware-engagement-com-a58ebc2.md) — `frontend\src\services`
- [LuminaEngine](luminaengine-d3e15b2.md) — `frontend\src\services`
- [Management Prototype](management-prototype-9170237.md) — `Assets\Scripts\Manager`, `Assets\Scripts\Manager\GameManager.cs`, `Assets\Scripts\Manager\Events`, `Assets\Scripts\Manager\Events\GameEventManager.cs`
- [Maze](maze-2323a02.md) — `Assets\GameManagement\Scripts`, `Assets\GameManagement\Scripts\GameStateManager.cs`, `Assets\Misc\RGB`, `Assets\Misc\RGB\RGBSyncManager.cs`
- [MazePrototype](mazeprototype-c122452.md) — `Assets\Scripts\Misc\RGB`, `Assets\Scripts\Misc\RGB\RGBSyncManager.cs`
- [Mod Translator](mod-translator-2b84074.md) — `src\ui-workbench\src\components\dictionaries`, `src\ui-workbench\src\components\dictionaries\DictionaryManagerPanel.tsx`
- [nebula-view](nebula-view-f1e7e4f.md) — `src\lib\services`, `src\lib\services\anime-service.test.ts`, `src\lib\services\anime-service.ts`, `src\lib\services\AnimeProviderService.ts`
- [Neighborly Sim](neighborly-sim-7a908fd.md) — `Assets\Scripts\Actors`, `Assets\Scripts\Actors\ActorManager.cs`, `Assets\Scripts\Core`, `Assets\Scripts\Core\ActorManager.cs`
- [OmniFetch](omnifetch-24b43df.md) — `core`, `core\job_manager.py`
- [Project-X](project-x-b090314.md) — `Assets\Scripts\GameManagers`, `Assets\Scripts\GameManagers\GameManager.cs`, `Assets\Scripts\GameManagers\GameProgressManager.cs`, `Assets\Scripts\GameManagers\GameSceneManager.cs`
- [Prototype RGP](prototype-rgp-460bbba.md) — `Assets\Scripts\Managers`, `Assets\Scripts\Managers\GameManager.cs`
- [resourcemanager1](resourcemanager1-a6ab375.md) — `src\lib`, `src\lib\resourceService.ts`
- [signal-breacher](signal-breacher-991ce2d.md) — `src\effects`, `src\effects\effectsManager.ts`
- [SlowLifeFarmingSim](slowlifefarmingsim-4ffe4b2.md) — `Assets\Scripts\Core`, `Assets\Scripts\Core\GameEventManager.cs`, `Assets\Scripts\Core\ServiceLocator.cs`, `Assets\Scripts\Gameplay\VoxelEngine`
- [SlowLifeFarmingSim - Copy](slowlifefarmingsim-copy-51d7bc2.md) — `Assets\Scripts\Core`, `Assets\Scripts\Core\GameEventManager.cs`, `Assets\Scripts\Core\ServiceLocator.cs`
- [snake-prototype](snake-prototype-ae59d56.md) — `Assets\Scripts\Core`, `Assets\Scripts\Core\GameEventManager.cs`, `Assets\Scripts\Core\IGameService.cs`, `Assets\Scripts\Core\PauseService.cs`
- [store-rbk](store-rbk-b6977e3.md) — `src\components\admin`, `src\components\admin\CategoryManager.tsx`, `src\components\admin\ImageManager.tsx`
- [the-vault](the-vault-f9a7e33.md) — `.backup\.back-pre-phase-two\backend\tests`, `.backup\.back-pre-phase-two\backend\tests\test_parsing_service.py`, `.backup\.bak-phase-one\backend\tests`, `.backup\.bak-phase-one\backend\tests\test_parsing_service.py`
- [VisualNovelEngine](visualnovelengine-69a0f4a.md) — `Assets\Core`, `Assets\Core\ServiceLocator.cs`, `Assets\Core\Interfaces`, `Assets\Core\Interfaces\IGameService.cs`
- [VNSoldier](vnsoldier-caae60a.md) — `Unity Project\design-system-src\Assets\DesignSystem\Runtime\Fx`, `Unity Project\design-system-src\Assets\DesignSystem\Runtime\Fx\DsFxManager.cs`, `Unity Project\Slot Machine\Assets\Scripts\Core`, `Unity Project\Slot Machine\Assets\Scripts\Core\GameEventManager.cs`
- [YARVIS](yarvis-667c8e7.md) — `backend\services`, `backend\services\health_service.py`, `backend\services\llm_service.py`, `backend\services\memory_service.py`

## Audio and visuals

- [1DayGame](1daygame-9349fa3.md) — `Assets\Scripts\Mechanics`, `Assets\Scripts\Mechanics\CameraFollow.cs`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\DamageNumbersPro\Demo\Scripts`, `Assets\DamageNumbersPro\Demo\Scripts\DNP_Camera.cs`, `Assets\GSpawn - Level Designer\Scripts\Camera`, `Assets\GSpawn - Level Designer\Scripts\Camera\PluginCamera.cs`
- [3D Prototype Template](3d-prototype-template-e080560.md) — `Assets\Scripts\Cameras`, `Assets\Scripts\Cameras\CameraController.cs`, `Assets\Scripts\CustomEditor_Ext`, `Assets\Scripts\CustomEditor_Ext\ShaderBuildStripping.cs`
- [android-mobile-game-audit-studio](android-mobile-game-audit-studio-a6c56ba.md) — `src\harness`, `src\harness\AudioSynth.ts`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `RPG 2026\Assets\Scripts\Infrastructure\ActorSystem`, `RPG 2026\Assets\Scripts\Infrastructure\ActorSystem\CameraFollowView.cs`, `RPG 2026\Assets\Scripts\Infrastructure\CameraSystem`, `RPG 2026\Assets\Scripts\Infrastructure\CameraSystem\CameraController.cs`
- [Downloads](downloads-3d079a9.md) — `Assets unity v2\08_Terrain\Proland_v3\Assets\Proland\Scripts\Core\Utilities`, `Assets unity v2\08_Terrain\Proland_v3\Assets\Proland\Scripts\Core\Utilities\PostRender.cs`, `ReferenceArchives\Cowsins\Scripts\Behaviours\Movement Behaviours`, `ReferenceArchives\Cowsins\Scripts\Behaviours\Movement Behaviours\CameraLookBehaviour.cs`
- [FPS Template](fps-template-c3b3e54.md) — `Assets\FPS\Scripts\Editor`, `Assets\FPS\Scripts\Editor\ShaderBuildStripping.cs`, `Assets\FPS\Scripts\Game`, `Assets\FPS\Scripts\Game\AudioUtility.cs`
- [Horror Prototype](horror-prototype-cd3a583.md) — `Assets\Scripts\EditorExtended`, `Assets\Scripts\EditorExtended\ShaderBuildStripping.cs`, `Assets\Scripts\Game`, `Assets\Scripts\Game\AudioUtility.cs`
- [Management Prototype](management-prototype-9170237.md) — `Assets\Scripts\Camera`, `Assets\Scripts\Camera\CameraController2D.cs`, `Assets\Scripts\InputHandlers`, `Assets\Scripts\InputHandlers\CameraInputUtils.cs`
- [Maze](maze-2323a02.md) — `Assets\Mechanics\Scripts`, `Assets\Mechanics\Scripts\CameraFollow.cs`
- [MazePrototype](mazeprototype-c122452.md) — `Assets\Scripts\Mechanics`, `Assets\Scripts\Mechanics\CameraFollow.cs`
- [Mod Translator](mod-translator-2b84074.md) — `src\ModTranslator.Binary.Bethesda\Audio`, `src\ModTranslator.Binary.Bethesda\Audio\FuzAudioReader.cs`, `src\ui-workbench\src\components\phase4`, `src\ui-workbench\src\components\phase4\DialogueAudioPlayer.tsx`
- [nebula-view](nebula-view-f1e7e4f.md) — `src\components\dev`, `src\components\dev\RenderWatchdog.tsx`
- [Project-X](project-x-b090314.md) — `Assets\TextMesh Pro\Examples & Extras\Scripts`, `Assets\TextMesh Pro\Examples & Extras\Scripts\CameraController.cs`, `Assets\TextMesh Pro\Examples & Extras\Scripts\ShaderPropAnimator.cs`
- [signal-breacher](signal-breacher-991ce2d.md) — `src\audio`, `src\audio\audioAssetBank.ts`, `src\audio\musicEngine.ts`, `src\audio\synthAudio.ts`
- [SlowLifeFarmingSim](slowlifefarmingsim-4ffe4b2.md) — `Assets\Scripts\Gameplay\VoxelEngine\Camera`, `Assets\Scripts\Gameplay\VoxelEngine\Camera\CameraController.cs`
- [snake-prototype](snake-prototype-ae59d56.md) — `Assets\Scripts\Core`, `Assets\Scripts\Core\CameraSetup.cs`, `Assets\Scripts\Systems\Environment`, `Assets\Scripts\Systems\Environment\AudioManager.cs`
- [VisualNovelEngine](visualnovelengine-69a0f4a.md) — `Assets\Data\Game`, `Assets\Data\Game\VisualMappingData.cs`, `Assets\Editor\Drawers`, `Assets\Editor\Drawers\VisualMappingEditor.cs`
- [VNSoldier](vnsoldier-caae60a.md) — `Unity Project\design-system-src\Assets\Editor`, `Unity Project\design-system-src\Assets\Editor\FxRenderProbe.cs`, `Unity Project\Slot Machine\Assets\Scripts\Infrastructure\Audio`, `Unity Project\Slot Machine\Assets\Scripts\Infrastructure\Audio\AudioController.cs`

## Networking and integration

- [3-way-inventory-reconciliation-main](3-way-inventory-reconciliation-main-45691c9.md) — `src\dotnet\Acr.Core\Models`, `src\dotnet\Acr.Core\Models\HistoricalSyncModels.cs`, `src\dotnet\Acr.Infrastructure\Sync`, `src\dotnet\Acr.Tests\Infrastructure`
- [AetherForge](aetherforge-50aff6d.md) — `tests\AetherForge.Tests\Cli`, `tests\AetherForge.Tests\Cli\DoctorCommandIntegrationTests.cs`, `tests\AetherForge.Tests\Cli\ProjectCommandIntegrationTests.cs`
- [commerce-studio](commerce-studio-35849d5.md) — `src\app\api\cloudinary-sign`, `src\app\api\email\order-confirmation`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `RPG 2026\Assets\Tests\PlayMode\specs\003-resource-system`, `RPG 2026\Assets\Tests\PlayMode\specs\003-resource-system\ResourceIntegrationTests.cs`, `RPG 2026\Assets\Tests\PlayMode\specs\004-combat-system`, `RPG 2026\Assets\Tests\PlayMode\specs\004-combat-system\CombatIntegrationTests.cs`
- [Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator](enterprise-ai-crm-human-in-the-loop-orchestra-0da98e5.md) — `client\src\components`, `client\src\components\SimulateWebhookModal.tsx`, `client\src\hooks`, `client\src\hooks\useApi.ts`
- [filantea-rbk](filantea-rbk-f4738f8.md) — `src\app\api\assets`, `src\app\api\categories`, `src\app\api\config`, `src\app\api\finance`
- [HubSpot-Opera](hubspot-opera-9743dbe.md) — `src\Opera.Integration.Api`, `src\Opera.Integration.Api\Controllers`, `src\Opera.Integration.Api\Controllers\WebhookController.cs`, `src\Opera.Integration.Api\Models`
- [HubSpot-Opera Middleware Integration Technical Demo](hubspot-opera-middleware-integration-technica-e5abb86.md) — `HubSpotOpera.Api`, `HubSpotOpera.Core\Models`, `HubSpotOpera.Core\Models\SyncOperation.cs`, `HubSpotOpera.Infrastructure\Clients`
- [Jafeth Web](jafeth-web-8efbff7.md) — `src\app\api\checkout`, `src\app\api\webhooks\lemon-squeezy`, `src\app\api\webhooks\stripe`
- [la-mente-del-guerrero-main](la-mente-del-guerrero-main-0dc7834.md) — `src\lib`, `src\lib\api.ts`, `tests`, `tests\e2e-platform-integration.test.ts`
- [local-ai-companion](local-ai-companion-97488a0.md) — `core`, `core\api_connector.py`, `tests`, `tests\test_integration_conversation_api.py`
- [Lumina Automated Context-Aware Engagement & Compliance Engine](lumina-automated-context-aware-engagement-com-a58ebc2.md) — `backend\app\api`, `backend\app\api\v1`, `backend\app\api\v1\endpoints`, `backend\tests`
- [LuminaEngine](luminaengine-d3e15b2.md) — `backend\app\api`, `backend\app\api\v1`, `backend\app\api\v1\endpoints`, `backend\tests`
- [MerchSalesBusiness](merchsalesbusiness-d11abe2.md) — `sync_assets.py`
- [Mod Translator](mod-translator-2b84074.md) — `src\ui-workbench\src\rpc`, `src\ui-workbench\src\rpc\popoutSync.ts`
- [nebula-view](nebula-view-f1e7e4f.md) — `src\app\api\anime`, `src\app\api\health`, `src\app\api\movies`, `src\app\api\redis\status`
- [portfolio-site](portfolio-site-e1f9bcc.md) — `api`, `api\sync-projects.js`, `e2e`, `e2e\github-sync.spec.js`
- [snake-prototype](snake-prototype-ae59d56.md) — `Assets\Tests\PlayMode`, `Assets\Tests\PlayMode\DetectionIntegrationTests.cs`
- [store-rbk](store-rbk-b6977e3.md) — `src\app\api\cloudinary-sign`, `src\app\api\email\order-confirmation`
- [the-vault](the-vault-f9a7e33.md) — `.backup\.back-pre-phase-two\backend\tests`, `.backup\.back-pre-phase-two\backend\tests\test_api.py`, `.backup\.back-pre-phase-two\backend\vault\api`, `.backup\.bak-phase-one\backend\tests`
- [YARVIS](yarvis-667c8e7.md) — `backend\api`, `backend\tests`, `backend\tests\test_api.py`, `backend\tests\test_phase2_api.py`

## Data and configuration

- [2D_RPG-master](2d-rpg-master-d2aad63.md) — `Assets\Data\Actors\Player`, `Assets\Data\BaseClasses`, `Assets\Data\BaseClasses\Scriptable`, `Assets\Data\Global`
- [2DRPG](2drpg-527efb7.md) — `Assets\Data`, `Assets\Data\EntityData.cs`, `Assets\Data\Actors`, `Assets\Data\Actors\ActorData.cs`
- [3 Way Inventory Reconciliation backup](3-way-inventory-reconciliation-backup-6450a7f.md) — `src`, `src\config.py`, `src\models.py`
- [3-way-inventory-reconciliation-main](3-way-inventory-reconciliation-main-45691c9.md) — `src`, `src\config.py`, `src\models.py`, `src\dotnet\Acr.Core\Models`
- [3D 2D World](3d-2d-world-74e7778.md) — `Assets\DamageNumbersPro\Demo\Scripts`, `Assets\DamageNumbersPro\Demo\Scripts\DNP_PrefabSettings.cs`, `Assets\DamageNumbersPro\Scripts\Settings`, `Assets\DamageNumbersPro\Scripts\Settings\CollisionSettings.cs`
- [3D Learning](3d-learning-1c7183a.md) — `Assets\Scripts`, `Assets\Scripts\ActionData.cs`, `Assets\Scripts\EffectData.cs`, `Assets\Scripts\Actors`
- [3d learning prototyoe old backup only](3d-learning-prototyoe-old-backup-only-3acf7ce.md) — `Scripts`, `Scripts\ActionData.cs`, `Scripts\EffectData.cs`, `Scripts\Actors`
- [AetherForge](aetherforge-50aff6d.md) — `src\AetherForge.Application\Models`, `src\AetherForge.Application\Models\BuildReportData.cs`, `src\AetherForge.Application\Models\PlanApplyData.cs`, `src\AetherForge.Application\Models\PlanPreviewData.cs`
- [ai-research-agent](ai-research-agent-effb82f.md) — `config`, `config\settings.py`
- [android-mobile-game-audit-studio](android-mobile-game-audit-studio-a6c56ba.md) — `vite.config.ts`
- [commerce-studio](commerce-studio-35849d5.md) — `next.config.ts`, `src\components\admin`, `src\components\admin\AdminSettingsWidget.tsx`
- [DatingSimEngine](datingsimengine-c7d8875.md) — `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Core`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Core\SpecToolkitConfig.cs`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Templates`, `New Test Project Debug Mode ON\Assets\Sped Driven Dev Tool B\Editor\Templates\ModelTemplate.cs`
- [Downloads](downloads-3d079a9.md) — `ReferenceArchives\Cowsins\Scripts\Extra\SettingsSystem`, `ReferenceArchives\Cowsins\Scripts\Extra\SettingsSystem\SettingsCategories.cs`, `ReferenceArchives\Cowsins\Scripts\Extra\SettingsSystem\SettingsMenuController.cs`, `ReferenceArchives\Cowsins\Scripts\Extra\SettingsSystem\SettingsUI.cs`
- [Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator](enterprise-ai-crm-human-in-the-loop-orchestra-0da98e5.md) — `client`, `client\eslint.config.js`, `client\playwright.config.ts`, `client\postcss.config.js`
- [FanvueOperation](fanvueoperation-1a90540.md) — `scripts\utils`, `scripts\utils\download_models.py`
- [filantea-rbk](filantea-rbk-f4738f8.md) — `next.config.ts`, `src\app\admin\settings`, `src\app\api\config`, `src\components\providers`
- [Fulcrum](fulcrum-8ae9f88.md) — `apps\web`, `apps\web\next.config.js`, `apps\web\playwright.config.ts`, `apps\web\postcss.config.js`
- [HubSpot-Opera](hubspot-opera-9743dbe.md) — `src\Opera.Integration.Api\Controllers`, `src\Opera.Integration.Api\Controllers\ConfigurationController.cs`, `src\Opera.Integration.Api\Models`, `src\Opera.Integration.Domain\Contracts`
- [HubSpot-Opera Middleware Integration Technical Demo](hubspot-opera-middleware-integration-technica-e5abb86.md) — `HubSpotOpera.Core\Models`, `HubSpotOpera.Tests\Specs`, `HubSpotOpera.Tests\Specs\OracleDataTypesTests.cs`, `HubSpotOpera.Tests\Specs\OracleSchemaComplianceTests.cs`
- [Jafeth Web](jafeth-web-8efbff7.md) — `next.config.ts`, `src\data`, `src\data\curriculumData.ts`
- [la-mente-del-guerrero-main](la-mente-del-guerrero-main-0dc7834.md) — `vite.config.ts`
- [local-ai-companion-agentic-version](local-ai-companion-agentic-version-96d1dd0.md) — `scripts\validation`, `scripts\validation\schema_validator.py`
- [Lumina Automated Context-Aware Engagement & Compliance Engine](lumina-automated-context-aware-engagement-com-a58ebc2.md) — `backend\app\core`, `backend\app\core\config.py`, `frontend`, `frontend\eslint.config.js`
- [LuminaEngine](luminaengine-d3e15b2.md) — `backend\app\core`, `backend\app\core\config.py`, `frontend`, `frontend\eslint.config.js`
- [Management Prototype](management-prototype-9170237.md) — `Assets\Scripts\Misc`, `Assets\Scripts\Misc\SettingsManager.cs`
- [Maze](maze-2323a02.md) — `Assets\Level\Data\Scripts`, `Assets\Misc\RGB`, `Assets\Misc\RGB\RGBEffectSettings.cs`
- [MazePrototype](mazeprototype-c122452.md) — `Assets\Scripts\Misc\RGB`, `Assets\Scripts\Misc\RGB\RGBEffectSettings.cs`
- [Mod Translator](mod-translator-2b84074.md) — `src\ModTranslator.AiGateway`, `src\ModTranslator.AiGateway\AiBatchModels.cs`, `src\ModTranslator.Binary.Bethesda\Config`, `src\ModTranslator.Binary.Bethesda\Pex`
- [nebula-view](nebula-view-f1e7e4f.md) — `commitlint.config.js`, `playwright.config.ts`, `tailwind.config.ts`, `src`
- [Neighborly Sim](neighborly-sim-7a908fd.md) — `Assets\Scripts\Data`, `Assets\Scripts\Data\ActorData.cs`, `Assets\Scripts\Data\EventData.cs`, `Assets\Scripts\Data\FlagData.cs`
- [Night Shift](night-shift-ab9dd42.md) — `Assets\Scripts\Interaction System\Data`, `Assets\Scripts\Interaction System\Data\IInteractionData.cs`, `Assets\Scripts\Interaction System\Data\TransformInteractionData.cs`
- [OmniFetch](omnifetch-24b43df.md) — `core`, `core\config.py`
- [portfolio-site](portfolio-site-e1f9bcc.md) — `eslint.config.js`, `playwright.config.js`, `postcss.config.js`, `tailwind.config.js`
- [Project-X](project-x-b090314.md) — `Assets\InteliMap Pro\Scripts\Connectivity`, `Assets\InteliMap Pro\Scripts\Connectivity\ConnectivityData.cs`, `Assets\InteliMap Pro\Scripts\Editor`, `Assets\InteliMap Pro\Scripts\Editor\GeneratorDataEditor.cs`
- [Prototype RGP](prototype-rgp-460bbba.md) — `Assets\Scripts`, `Assets\Scripts\EntityData.cs`, `Assets\Scripts\Actors`, `Assets\Scripts\Actors\ActorData.cs`
- [resourcemanager](resourcemanager-b8eeb19.md) — `next.config.ts`, `tailwind.config.js`
- [resourcemanager1](resourcemanager1-a6ab375.md) — `next.config.ts`
- [signal-breacher](signal-breacher-991ce2d.md) — `capacitor.config.ts`, `vite.config.ts`, `src\persistence`, `src\persistence\runConfigStore.ts`
- [SlowLifeFarmingSim](slowlifefarmingsim-4ffe4b2.md) — `Assets\Scripts\Gameplay\VoxelEngine\Core`, `Assets\Scripts\Gameplay\VoxelEngine\Core\ChunkData.cs`, `Assets\Scripts\Gameplay\VoxelEngine\Core\VoxelEngineConfig.cs`, `Assets\Scripts\Gameplay\VoxelEngine\Meshing`
- [snake-prototype](snake-prototype-ae59d56.md) — `Assets\Scripts\Systems\Grid`, `Assets\Scripts\Systems\Grid\GridConfiguration.cs`, `Assets\Scripts\Systems\Level`, `Assets\Scripts\Systems\Level\LevelConfig.cs`
- [store-rbk](store-rbk-b6977e3.md) — `capacitor.config.ts`, `next.config.ts`, `src\components\providers`, `src\components\providers\StoreConfigProvider.tsx`
- [the-vault](the-vault-f9a7e33.md) — `.backup\.back-pre-phase-two\backend\vault`, `.backup\.back-pre-phase-two\backend\vault\config.py`, `.backup\.back-pre-phase-two\backend\vault\storage`, `.backup\.back-pre-phase-two\backend\vault\storage\models.py`
- [TrackA_Tourism_Rebuild](tracka-tourism-rebuild-b123373.md) — `jest.config.js`, `next.config.ts`, `src\config`, `src\data`
- [VisualNovelEngine](visualnovelengine-69a0f4a.md) — `Assets\Data\Actors`, `Assets\Data\Actors\ActorData.cs`, `Assets\Data\Dialogues`, `Assets\Data\Dialogues\DialogueData.cs`
- [VNSoldier](vnsoldier-caae60a.md) — `reasoning`, `reasoning\models.py`, `Unity Project\design-system-src\Assets\DesignSystem\Editor\Theme`, `Unity Project\design-system-src\Assets\DesignSystem\Editor\Theme\ThemeDataEditor.cs`
- [YARVIS](yarvis-667c8e7.md) — `backend\config`, `backend\config\settings.py`, `frontend`, `frontend\next.config.ts`

