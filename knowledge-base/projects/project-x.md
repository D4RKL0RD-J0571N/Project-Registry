# Project-X — source-grounded RPG system notes

- **Candidate:** [Project-X](../../handoff/projects/project-x-b090314.md)
- **Source root:** `Game Development\Project-X`
- **Reviewed scope:** skill progression, inventory pooling, player save record, and JSON save/load manager
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Use-based skill progression

`SkillsCollection` creates 18 named combat, crafting, stealth, and magic skills at level 1. Each `BaseSkill` stores its own level, XP, threshold tuning, and XP-from-use tuning. `UpdateSkill()` recalculates the threshold and performs one level-up when enough XP is stored; level-up subtracts the rounded threshold, increments skill level, and awards actor XP using the new skill level. `SkillsCollection.Update()` polls every skill each Unity frame.

Source: `Assets\Scripts\Skills\BaseSkill.cs` and `Assets\Scripts\Components\ActorSkills\SkillsCollection.cs`.

```csharp
public void UpdateSkill(BaseActor actor)
{
    XpNeeded = CalculateXpRequiredForLevel(Level);
    if (Experience >= XpNeeded)
        LevelUpSkill(actor);
}

public void LevelUpSkill(BaseActor actor)
{
    Experience -= Mathf.Round(XpNeeded);
    Level++;
    actor.Stats.GainExperience(Level);
}
```

### Boundary to resolve

The code declares `MaxSkillLevel = 100`, but the inspected level-up method does not enforce that constant. A large stored XP balance can be consumed at most one level per frame because the collection polls in `Update()`; that can produce multiple rapid level-ups over successive frames.

The 18 startup records use level 1, XP multiplier 1, and XP base offset 0. With the formula shown in `BaseSkill`, that makes the initial threshold 0; `UpdateSkill()` uses `Experience >= XpNeeded`, so the first collection update grants each skill one level even when XP is 0. This is a direct inference from the initialization values and threshold comparison.

## Inventory and pooling

`InventoryComponent` identifies matching items by item ID and increments the existing stack, or adds the incoming `ItemComponent` to the list. It then returns the incoming GameObject to the item pool. `SetInventory()` updates items found in the current list or retrieves matching pooled items, but the `InventoryList.Clear()` call is commented out, so the inspected restore path merges into existing contents instead of replacing the list.

Source: `Assets\Scripts\Components\ActorInventory\InventoryComponent.cs`.

## Save record and file behavior

`GameSaveData` contains player position, state, stats, attributes, skills, and inventory. NPC and current-scene save fields are commented out. `SaveLoadManager` serializes with Unity `JsonUtility`; it refuses to save when the target file already exists, while loading returns `null` for missing or unreadable data.

Source: `Assets\Scripts\Utils\GameSaveData.cs` and `Assets\Scripts\GameManagers\SaveLoadManager.cs`.

## Reuse inference

This copy combines use-based skill records with a separate actor XP award, which can support skill-by-skill growth plus overall character progression. The save DTO makes the intended player fields visible, while the incomplete scene/NPC fields and inventory restore behavior need decisions before using it as a persistence model.

## Test evidence

Test source was not read; tests were not run in this review.
