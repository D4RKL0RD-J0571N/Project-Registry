# 2D_RPG-master — source-grounded prototype notes

- **Candidate:** [2D_RPG-master](../../handoff/projects/2d-rpg-master-d2aad63.md)
- **Source root:** `Game Development\2D_RPG-master`
- **Reviewed scope:** actor/stat records, skill data, container behavior, player movement, and level-threshold code
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

This candidate was initially suspected to be a backup based on its folder name. The code has not been compared with another version, so these notes preserve what this copy contains without deciding whether it is unique.

## Actor state and initialization

`BaseActor` composes actor data, runtime variables, `ActorStats`, an actor container, and stat modifiers. `InitializeActorStats()` initializes level, health, stamina, and magic from the actor's ScriptableObject data. `BaseSkill` binds a `ScriptableSkill` definition and a `SkillStat`, but the inspected files did not show a runtime skill-use or XP-award flow.

Source: `Assets\Data\BaseClasses\BaseActor.cs` and `BaseSkill.cs`.

```csharp
BaseStat.InitializeStat(Stats.ActorLevel, baseActor.ActorData.initialLevel);
BaseStat.InitializeStat(Stats.HealthData, baseActor.ActorData.initialHealth);
BaseStat.InitializeStat(Stats.StaminaData, baseActor.ActorData.initialStamina);
BaseStat.InitializeStat(Stats.MagicData, baseActor.ActorData.initialMagic);
```

## Container and movement patterns

`BaseContainer` stores `BaseItem` references in a list and adjusts each item's `ItemCount` when adding or removing. It publishes an add/remove event. The inspected player movement helper applies horizontal velocity, sustains jump force while a jump-time counter remains, and adds extra downward gravity while falling.

Source: `Assets\Data\BaseClasses\BaseContainer.cs` and `Assets\Data\Actors\Player\PlayerMovementLogic.cs`.

## Progression boundary

`LevelStat.GetExperienceToLevelUp()` currently calculates `base + multiplier × currentExperience`. In the inspected subtree, `LevelStat` exposes the experience value and threshold getter but no experience-award, threshold-consumption, or level-up operation was found. Treat this as an early data model, not a complete progression loop.

Source: `Assets\Data\Global\LevelStat.cs`.

```csharp
public float GetExperienceToLevelUp()
{
    return experienceToLevelUpBase + (experienceToLevelUpMultiplier * GetCurrentExperience());
}
```

## Reuse inference

The useful pattern is a ScriptableObject definition paired with per-actor runtime stat records. Before reuse, define stat ownership and a complete XP/level transition; this copy alone does not show how progression is advanced or saved.

## Test evidence

Test source was not read; tests were not run in this review.
