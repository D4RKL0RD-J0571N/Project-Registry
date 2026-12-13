# Character Companion Game — source-grounded relationship notes

- **Candidate:** [Character Companion Game](../../handoff/projects/character-companion-game-8f20a98.md)
- **Source root:** `Game Development\Character Companion Game`
- **Evidence level:** Source checked for interaction, mood, reaction, and save behavior.
- **Human keep/document decision:** Pending.

## Interaction to relationship state

`InteractionSystem` identifies pointer hits on character zones and forwards a `TouchZone` to `CharacterManager`. The manager enforces a two-second reaction cooldown, maps each zone to a configurable affection change and reaction pool, clamps affection to 0–100, saves the affection value, displays reaction text, and starts a temporary expression before restoring the mood expression.

Mood thresholds are Neutral 0–19, Happy 20–39, Friendly 40–59, Affectionate 60–79, and Love 80–100. Positive interactions choose a happy reaction expression; negative interactions choose angry. Reaction text pools are selected by both interaction zone and current mood.

Source: `Assets\Scripts\InteractionSystem.cs`, `CharacterManager.cs`, `MoodSystem.cs`, and `SaveSystem.cs`.

```csharp
characterState.affection += affectionChange;
characterState.affection = Mathf.Clamp(characterState.affection, 0, 100);
SaveSystem.SaveAffection(characterState.affection);
```

## Persistence boundary

`SaveSystem` stores a single integer in `PlayerPrefs`: affection. The other runtime state in `CharacterState` is not established as persisted by the scripts reviewed. The GDD's optional dialogue/TTS/local-AI ideas remain planning text, not confirmed implementations.

## Reuse inference

This is a compact relationship loop for a companion: interaction category → bounded relationship value → mood tier → contextual response. It provides a reusable pattern for lightweight NPC affinity, but does not model dialogue choice history, schedules, quest flags, or long-term relationship events.
