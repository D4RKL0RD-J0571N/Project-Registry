# Neighborly Sim — source-grounded social simulation notes

- **Candidate:** [Neighborly Sim](../../handoff/projects/neighborly-sim-7a908fd.md)
- **Source root:** `Test Workflow\Neighborly Sim`
- **Reviewed scope:** time stages, actor schedules, event eligibility, dialogue branching, and trigger tracking
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Time and NPC schedules

`TimeManager` advances through Morning, Noon, Afternoon, Evening, Night, and Midnight. Wrapping back to Morning increments the day and publishes `OnNewDay`. `ScheduleManager` caches each actor's default schedule and can return an actor's location at a time stage or all actors scheduled at a location.

Source: `Assets\Scripts\Core\TimeManager.cs` and `ScheduleManager.cs`.

## Event eligibility and state changes

`InteractionTriggerSystem` builds an event context when an actor is clicked, a location is entered, or a stat changes. `EventTriggerSystem` also reevaluates events whenever time changes. It checks each event's conditions, skips already-triggered nonrepeatable event IDs, executes eligible actions, and records the event ID. `EventManager` supports stat, flag, time-stage, and location conditions; actions can modify stats, set flags, start dialogue, travel, advance time, or trigger a follow-up event.

Source: `Assets\Scripts\Core\InteractionTriggerSystem.cs`, `EventTriggerSystem.cs`, `EventManager.cs`, and `TriggeredEventTracker.cs`.

```csharp
foreach (var evt in EventDatabase.GetAllEvents())
{
    if (!evt.isRepeatable && tracker.HasTriggered(evt.eventID))
        continue;

    if (eventMgr.AreConditionsMet(evt.conditions, ctx))
    {
        eventMgr.ExecuteActions(evt, ctx);
        tracker.MarkTriggered(evt.eventID);
    }
}
```

## Dialogue branching

Dialogue nodes and choices each carry condition arrays. `DialogueManager` checks node conditions before display and filters visible choices by their conditions. With no valid choices, it automatically follows `nextNodeID` when one is present, otherwise ends the conversation. The dialogue data model has no per-choice action list; dialogue choices select the next node, while state changes come from the separate event system.

### Boundary to verify

The UI receives only filtered choices, but `SelectChoice(index)` indexes the original unfiltered `_currentNode.choices` array. If a hidden choice precedes a visible one, the displayed index can resolve to a different source choice. Also, `AreConditionsMet()` iterates the supplied conditions without a null guard; confirm serialized assets always provide arrays.

## Persistence and tests

`TriggeredEventTracker` keeps nonrepeatable event IDs in an in-memory `HashSet`; persistence was not found in the reviewed files. An editor dialogue harness runs named conversations such as `intro_conversation`, `confession_branch`, and two condition cases. This is a debug runner, not an automated assertion suite, and it was not run in this review.

## Reuse inference

This prototype combines time-of-day schedules, contextual event triggers, one-shot event tracking, and conditional dialogue. It is a useful foundation for NPC routines and social/quest events, provided choices map to the filtered option list correctly and world progress is persisted.
