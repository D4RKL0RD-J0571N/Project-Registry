# Prototype RGP — source-grounded system notes

- **Candidate:** [Prototype RGP](../../handoff/projects/prototype-rgp-460bbba.md)
- **Source root:** `Game Development\Prototype RGP`
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Actor XP and level-up

`ProgressionData` holds inspector-configured XP tuning. The threshold is `baseXP + level × multiplier`; XP gain is `max(skillLevel × xpPerSkillRank, 0)`. `ActorLevelProgressionComponent` initializes at level 1 with zero XP and perk points. `GainExperience()` adds XP and raises an event. `LevelUp()` is a separate operation that increments the level, resets current XP to zero, recalculates the next threshold, grants one perk point, and raises a level-up event.

Source: `Game Development\Prototype RGP\Assets\Scripts\Actors\Components\Stats\ActorLevelProgressionComponent.cs` and `ProgressionData.cs`.

```csharp
public float CalculateXpRequired(int level)
{
    return xpLevelUpBase + (level * xpLevelUpMultiplier);
}

public float CalculateXpGain(int skillLevel)
{
    return Mathf.Max(skillLevel * xpPerSkillRank, 0f);
}
```

**Observed gap:** `GainExperience()` does not compare current XP with the requirement or call `LevelUp()`. The current scripts expose the threshold and level-up operation, but a caller-driven leveling flow is not confirmed.

## Item containers, weight, and equipment

`BaseContainer` groups stackable items by `ItemData` and keeps stack quantities in lists. Nonstackable items are stored as cloned `ItemInstance` objects. Add/remove operations publish events. `InventoryComponent` adds a 30-item count limit and 50-unit carry-weight limit; it validates equipment slots with item tags and publishes equipped/unequipped events.

Source: `Assets\Scripts\Containers\BaseContainer.cs`, `Assets\Scripts\Actors\Components\Inventory\InventoryComponent.cs`, `Assets\Scripts\Items\ItemData.cs`, and `Assets\Scripts\Items\Components\ItemInstance.cs`.

```csharp
private bool HasRoom(int amount, float addedWeight) =>
    TotalItemCount() + amount <= maxItemCount &&
    TotalCarryWeight() + addedWeight <= maxCarryWeight;
```

### Boundaries visible in source

- Equipping stores an item in a separate equipment-slot dictionary. The inspected equip path does not remove that item from the base inventory, while total carry weight adds inventory weight and equipped weight. Confirm intended ownership before reusing this flow.
- `GetSaveData()` currently returns an empty `EquippedItems` dictionary, and `LoadFromSaveData()` contains only a comment about resolving item instances by ID. Inventory/equipment persistence is unfinished.

## Effects

`EffectData` stores base magnitude, duration, target stat, effect type, and whether it stacks. The abstract runtime contract is `Apply(AttributeComponent target, ref float value)`, leaving each concrete effect responsible for transforming a value. The inspected files do not establish duration ticking, stacking policy, or removal behavior.

Source: `Assets\Scripts\Magic\Effects\Effect.cs` and `EffectData.cs`.

## Reuse inference

The data/runtime split and explicit item limits may be useful for a small RPG inventory. The current code also demonstrates why capacity accounting, equipped-item ownership, item identity, and save/load rules need to be designed together. Treat the gaps above as unresolved work, not as desired behavior.
