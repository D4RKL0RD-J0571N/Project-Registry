# 3D Learning — source-grounded actor and progression notes

- **Candidate:** [3D Learning](../../handoff/projects/3d-learning-1c7183a.md)
- **Source root:** `Game Development\3D Learning`
- **Reviewed scope:** actor progression, progression data, actor wrapper, and save stub
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Character progression

`Progression` stores level, experience, and perk points in a separate `ProgressionData` record. Its XP threshold is `75 + level × 25`. `GainExperience()` adds XP, while `TryLevelUp()` checks the threshold and performs one level-up per call: subtract the current threshold, increment level, and grant one perk point. It does not loop to consume enough XP for several levels in one call.

Source: `Assets\Scripts\Leveling\Progression.cs` and `ProgressionData.cs`.

```csharp
public float ExperienceToLevelUp => BaseXpToLevelUp + _data.Level * XpMultiplierPerLevel;
public bool CanLevelUp => _data.Experience >= ExperienceToLevelUp;

public bool TryLevelUp()
{
    if (!CanLevelUp)
        return false;

    PerformLevelUp();
    return true;
}
```

## Actor integration and persistence boundary

`Actor` owns a `Progression` instance and exposes getters/setters for level, XP, and perk points. In the inspected code it does not expose `GainExperience()` or `TryLevelUp()`, and a search found no calls to those progression methods outside `Progression.cs`; the progression loop is therefore not confirmed as wired into gameplay. `ProgressionData` clamps level, XP, and perk points to zero or above.

`Serialization.SaveSystem.Save()` currently only creates a directory. Its static path is uninitialized in the inspected source, and it does not serialize the supplied entity data yet.

Source: `Assets\Scripts\Actors\Actor.cs` and `Assets\Scripts\Serialization\SaveSystem.cs`.

## Reuse inference

The progression service is a clean small example of a threshold check with one perk point per level. It is a pattern to adapt only after connecting gameplay XP sources, exposing a level-up operation, deciding how overflow should work, and implementing persistence.

## Test evidence

Test source was not read; tests were not run in this review.
