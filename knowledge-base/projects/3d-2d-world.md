# 3D 2D World — source-grounded RPG system notes

- **Candidate:** [3D 2D World](../../handoff/projects/3d-2d-world-74e7778.md)
- **Source root:** `Game Development\3D 2D World`
- **Evidence level:** Source checked for selected skill, faction, and general service systems.
- **Human keep/document decision:** Pending.

## Learn-by-doing skills

`SkillProgressionService` stores skill records by extensible `ResourceId`, with compatibility access through legacy `SkyrimSkill` enum values. Initialization seeds default skills and imports registered custom skill definitions. XP awards publish an XP event, update the record, publish one level event for each level gained, and recompute character level when needed.

The inspected event mapping awards 6 XP to One-Handed for non-magic player-instigated damage, 6 XP to Destruction for magic damage, and 3 XP to Light Armor when the player is the damage target. Character level is `1 + floor(total gained skill levels / 10)`; each new character level grants one perk point and publishes an event.

Source: `Assets\Scripts\Systems\Skyrim\SkillProgressionService.cs`.

```csharp
int previousLevel = rec.Level;
int levelsGained = rec.AddXPCountLevels(amount);
if (levelsGained > 0)
{
    for (int lv = previousLevel + 1; lv <= rec.Level; lv++)
        GameEventManager.Publish(new SkillLeveledUpEvent(skillId, lv, rec.Skill));
    CheckCharacterLevelUp();
}
```

## Factions, reputation, and bounty

`FactionService` resolves directed faction-to-faction disposition from runtime overrides, then an optional legacy relationship matrix, then Neutral. Reputation is clamped to `-100..100`; values at or below `-50` set the faction's disposition toward the player to Hostile, and values at or above `50` set it to Friendly. A bounty of `1000` or more also sets Hostile. Reputation, bounty, and explicit dispositions are serialized by faction resource ID.

Source: `Assets\Scripts\Systems\Skyrim\FactionService.cs`.

**Boundary to verify:** values between the thresholds do not explicitly reset a prior disposition, and clearing bounty only sets the bounty to zero. Confirm whether another system resets disposition before copying the behavior.

## Related implementation note

The candidate's documentation describes procedural level generation, but the current C# tree did not contain the named generation and meshing classes described by those documents. See the mismatch report in the [project profile](../../handoff/projects/3d-2d-world-74e7778.md). This page records the systems found in code instead.

## Reuse inference

The `ResourceId` registry plus legacy enum overloads is a migration pattern for keeping old callers working while adding data-driven or mod-added skills/factions. It adds compatibility surface; use it only when extensibility or gradual migration is required.
