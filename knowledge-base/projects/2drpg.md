# 2DRPG — source-grounded system notes

- **Candidate:** [2DRPG](../../handoff/projects/2drpg-527efb7.md)
- **Source root:** `Game Development\2DRPG`
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Per-skill progression

`SkillData` stores each skill's level, XP, next threshold, usage multiplier/base offset, and XP multiplier/base offset. Level is clamped to 0–100; XP and tuning values are clamped nonnegative. `Skill.UpdateSkill()` recalculates the next threshold, then performs one level-up when XP is sufficient. The `SkillsController` owns a list of 18 skills and polls `UpdateSkill()` once per second through a managed coroutine.

The threshold formula is `xpMultiplier × (level − 1)^1.95 + xpBaseOffset`. XP from an action can be computed as `useMultiplier × baseXP + useBaseOffset`. A level-up subtracts the rounded threshold and raises a static event.

Source: `Game Development\2DRPG\Assets\Scripts\Skills\Skill.cs` and `Assets\Scripts\Skills\SkillsController.cs`.

```csharp
protected float CalculateXpRequired(int currentLevel)
{
    if (currentLevel <= 0)
        return 1;

    return Data.XpMultiplier * Mathf.Pow(currentLevel - 1, 1.95f)
        + Data.XpBaseOffset;
}

public void UpdateSkill()
{
    Data.XpNeeded = CalculateXpRequired(Data.Level);
    if (Data.Experience >= Data.XpNeeded)
        LevelUp();
}
```

### Boundaries visible in source

- A call to `UpdateSkill()` grants at most one level, even if stored XP exceeds several thresholds. The leftover XP is retained for a later poll.
- `SkillData.Level` clamps to 100, but `Skill.UpdateSkill()` does not check the maximum before calling `LevelUp()`. This is a potential cap-edge case to verify before reuse.
- The controller polls all skills on a one-second interval, so XP-to-level latency depends on that polling loop.

## Save/load scope

`SaveData` declares lists for actors, attributes, items, magic effects, and skills. The current `DataManager.SaveData()` populates only `ActorsData`; `LoadData()` clears and repopulates only `AllActors`. The source comments also state that world state and object positions still need a save strategy.

Source: `Game Development\2DRPG\Assets\Game Managers\Data Manager\SaveData.cs` and `DataManager.cs`.

```csharp
SaveData dataToSave = new SaveData
{
    ActorsData = AllActors,
};

byte[] bytes = SerializationUtility.SerializeValue(dataToSave, DataFormat.JSON);
File.WriteAllBytes(filePath, bytes);
```

## Other inspected data

- `StatsData` clamps level, experience, XP tuning, XP requirement, and perk points to nonnegative values.
- `CombatData` is a broad configuration record for attack multipliers, stagger, dueling, flanking, strafing, and flying/ground attack chances. This pass did not trace those values through a runtime combat flow.
- `ActorAttributes` enumerates Health, Stamina, and Mana. This enum alone does not verify their complete runtime behavior.

## Reuse inference

A future game could reuse the separation between skill state, action-earned XP tuning, and aggregate character progression. The current source does not establish the desired pacing, skill cap, persistence contract, or player-facing level-up flow; those need design decisions before copying the pattern.
