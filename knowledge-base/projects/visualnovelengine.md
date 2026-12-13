# VisualNovelEngine — source-grounded narrative system notes

- **Candidate:** [VisualNovelEngine](../../handoff/projects/visualnovelengine-69a0f4a.md)
- **Source root:** `Game Development\VisualNovelEngine`
- **Reviewed scope:** dialogue graph traversal, choice/event conditions, flags, and save-state integration
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Dialogue graph and choice flow

`DialogueData` is a ScriptableObject with an entry node and a list of dialogue nodes. Each node contains a speaker alias, localized text key, choices, enter actions, and a declared conditions list. `DialogueManager` loads the graph, resolves the speaker through an `EventContext` role mapping and actor service, executes node-enter actions, filters choices using event conditions, and sends the visible node to an `IDialogueUI`. Selecting a choice runs its actions before moving to the next node.

Source: `Assets\Data\Dialogues\DialogueData.cs` and `Assets\Systems\Dialogues\DialogueManager.cs`.

```csharp
var validChoices = node.choices?.FindAll(c =>
    eventMgr.CheckConditions(c.conditions, _currentContext)) ?? new List<DialogueChoice>();

_ui?.DisplayNode(actorData, node.textKey, validChoices);
```

## Conditions and narrative actions

`EventManager` can evaluate stat thresholds, global or actor flags, time stage, and current location. Actions can start a dialogue, modify a stat, set an actor flag, travel, advance time, set an actor's stage position, or trigger another event. Empty condition lists are treated as satisfied. `FlagManager` distinguishes daily and permanent flags and removes daily flags on a new-day event.

Source: `Assets\Systems\Events\EventManager.cs` and `Assets\Systems\Flags\FlagManager.cs`.

## Persistence boundary

The save service persists time, location, flags, stats, and actor data to JSON save slots. `DialogueManager` also exposes a `DialogueSaveData` snapshot, but the inspected `GameSaveData` and `SaveManager` do not include or call it, so active dialogue node persistence is not wired into the main save flow.

Additional boundary: `DialogueNode.conditions` is declared as a visibility requirement, but the inspected `ShowNode()` checks conditions for choices only. Verify whether node-level gating is intended before reusing it.

## Reuse inference

This is a useful narrative structure for RPG conversations: dialogue content is data-driven, choices can depend on world state, and choice actions can update that state. Pair it with explicit quest/relationship history if later conversations need to reason about more than current flags and stat values.

## Test evidence

The project contains a `DialogueTestTrigger` script that injects a temporary two-node conversation. Its source was not read during this review and no tests were run.
