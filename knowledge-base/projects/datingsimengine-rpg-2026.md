# DatingSimEngine — RPG 2026 source-grounded system notes

- **Candidate:** [DatingSimEngine](../../handoff/projects/datingsimengine-c7d8875.md)
- **Reviewed nested project:** `Game Development\DatingSimEngine\RPG 2026`
- **Evidence level:** Source checked for combat, inventory, and world-generation pipeline; test source read, not run.
- **Human keep/document decision:** Pending.

This root contains multiple nested projects and versions. Findings here apply only to the `RPG 2026` folder reviewed below.

## Combat flow

`CombatService` owns dictionaries of combatants, combat statistics, and weapon definitions. `PerformAttack()` exits if either combatant is missing or dead, resolves the weapon by ID, calculates damage, applies health loss, records both sides' totals, and publishes a damage event. `ApplyDamage()` delegates to `HealthManager`, publishes health changes when available, and routes a zero-health target to death handling. Death handling records a killer's defeat and publishes a death event; unregistering the dead combatant is currently commented out.

`DamageCalculator` uses `max(1, weaponDamage − max(0, defense))`; a missing weapon uses base damage 1. Critical-hit inputs are accepted but ignored in this MVP. Damage-over-time is a direct multiply cast to integer.

Source: `RPG 2026\Assets\Scripts\Domain\CombatSystem\CombatService.cs`, `DamageCalculator.cs`, `Combatant.cs`, and `HealthManager.cs`.

```csharp
int weaponDamage = weapon?.Damage ?? BASE_DAMAGE;
int calculatedDamage = weaponDamage - Math.Max(0, targetDefense);
return Math.Max(MINIMUM_DAMAGE, calculatedDamage);
```

Test source read: `RPG 2026\Assets\Tests\PlayMode\specs\004-combat-system\CombatIntegrationTests.cs` expects a 5-damage weapon against 3 defense to deal 2 damage, unarmed attacks to deal 1, and five such hits to defeat a 10-health target. These expectations were not executed in this pass.

## Inventory

`InventoryService` has a default limit of 20 total item units. `AddItem()` throws when the limit is reached. Removal can target an instance ID or consume a quantity across instances with matching data IDs. `ItemInstance` stores an instance ID, item data, quantity, stack size, and stackability. Quantity is clamped to `0..StackSize`; stack compatibility requires both items to be stackable and share the data ID.

Source: `RPG 2026\Assets\Scripts\Domain\InventorySystem\InventoryService.cs` and `ItemInstance.cs`.

**Open boundary:** `HasSpaceForItem()` only checks whether the current quantity for that data ID is below its stack maximum. It does not check whether the overall inventory has a free slot. Callers need to apply the slot rule too.

## Seeded world-generation pipeline

`WorldGenPipeline` executes six ordered steps: seed, terrain, biome, resources, spawn, and structures. `SeedSystem` derives separate `System.Random` instances for terrain, biome, resources, spawn, and structures from one master seed. This prevents one subsystem's random draws from consuming another subsystem's stream.

Source: `RPG 2026\Assets\Scripts\Domain\WorldGeneration\WorldGenPipeline.cs` and `SeedSystem.cs`.

**Observed implementation detail:** `Run()` executes the seed step once before the loop and again as the first loop step. No generation step runs between those calls, so the streams are reset before use. The duplicate execution is present in source; its runtime impact was not tested.

## Reuse inference

Separate combat rules, health state, event publication, and per-system random streams into narrow services if they fit the target game's scope. This project currently labels critical hits and damage-over-time as MVP/future behavior; do not ask an LLM to describe those as implemented systems.
