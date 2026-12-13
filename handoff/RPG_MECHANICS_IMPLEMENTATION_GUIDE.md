# RPG Mechanics Implementation Guide for LLMs

## Purpose

Use this guide when implementing an RPG mechanic in a target project. It is written for an LLM that may receive the Markdown corpus but have no access to the developer's physical files. The guide explains how to turn source-grounded examples into a working mechanic without treating every prototype as correct or copying unrelated architecture.

This is an implementation guide, not a universal RPG design. The human chooses the intended game behavior and decides whether any past project or mechanic is worth preserving.

## Operating rules

1. **Use the supplied corpus as evidence.** Project source paths may be included for provenance, but assume the target LLM cannot open those files unless they are explicitly attached or accessible through tools.
2. **Separate three things:** behavior verified in a source note, a clean reference adaptation in the architecture blueprint, and new choices proposed for the target game.
3. **Do not copy observed bugs as intended design.** Preserve a behavior only when the user asks for it; otherwise identify the bug and implement a safer rule with the change stated.
4. **Do not merge conflicting examples silently.** The projects use different XP curves, level-up cadence, equipment ownership, dialogue action models, and save formats. Present the tradeoff or ask which model to use when it changes the player experience.
5. **Keep scope narrow.** Implement the requested mechanic and its necessary integration. Do not redesign the entire RPG architecture to add one feature.
6. **Keep project decisions human-owned.** Recommendations about keeping or documenting an old project are never treated as approval to reuse it.
7. **Be honest about evidence.** If the LLM only has Markdown, say that the implementation is based on the supplied notes and has not been verified against the original source.

## Inputs to establish

Before coding, identify these from the task or target project:

- The mechanic and desired player-facing behavior.
- Target engine, language, engine version, and current project structure.
- The state that must persist and the state that may reset.
- Existing APIs, events, data models, tests, and conventions that the mechanic must fit.
- Constraints such as single-player/multiplayer, deterministic simulation, save compatibility, and performance.
- Which source example the user wants adapted, if they named one.

Inspect the target project when access is available. Prefer its existing conventions over the old project's architecture. If information is missing but does not change the mechanic's behavior, state a reasonable assumption and proceed. Ask a concise question only when a missing choice would produce a materially different mechanic or break integration.

## Implementation workflow

### 1. Find and summarize the mechanic

Read the relevant portable project note and, when useful, the RPG architecture blueprint. Summarize:

- Input or trigger.
- State owned by the mechanic.
- Rules and formulas.
- State transitions and outputs.
- Events or systems that consume the result.
- Edge cases and unfinished behavior.
- What is source-observed, what is a clean adaptation, and what remains unknown.

Do this before editing so the user can see which rule is being implemented.

### 2. Define a small behavior contract

Write a short contract for the target mechanic:

~~~text
Name:
Trigger/input:
State owned:
Rules/formulas:
Valid and invalid cases:
Outputs/events:
Persistence:
Related systems:
Out of scope:
Source example and evidence level:
Adaptations or assumptions:
~~~

State invariants explicitly. Examples: health stays between zero and maximum; inventory weight never exceeds the limit after an accepted add; skill level never exceeds its cap; negative harvest requests do not create resources; a one-shot world event runs once per save.

### 3. Choose a domain boundary

Keep calculation and state transitions in a small domain service or component that can be reasoned about independently from animation and UI. Use engine components where they are useful; do not wrap Unity features without a concrete need.

- The mechanic owns its state and validates its own transitions.
- UI asks for an action and displays the result; it does not own gameplay rules.
- Data definitions describe authored starting values. Runtime instances own mutable play state.
- Use direct calls for local feature relationships. Use events when multiple independent systems need to react.
- Add a shared service only when the target project has a real shared consumer or lifecycle requirement.
- Keep IDs stable anywhere saves, authored content, or cross-system references depend on identity.

### 4. Implement the core rule first

Build the smallest domain API that can perform the rule and reject invalid actions. Do not start by wiring menus, animations, VFX, audio, or persistence.

Prefer explicit results over silent failure. A result can report success, actual amount changed, reason for rejection, and emitted events. Do not let invalid input partially mutate state.

For multi-step actions, choose and document ordering. For example, validate inventory capacity before removing an item from equipment; resolve weapon data before applying damage; apply a choice's actions before moving a dialogue pointer; record a one-shot event only according to the chosen failure/retry contract.

### 5. Integrate adjacent systems

Connect only the systems the contract names:

- Progression may award skill XP, actor XP, and perk points, but each award source must be explicit.
- Combat applies health changes and death handling through the health owner.
- Inventory and equipment share one item ownership/capacity rule.
- Dialogue and world events evaluate conditions against a known snapshot of flags, stats, time, and location.
- Resource harvesting publishes the actual amount collected, not the requested amount.
- Random generation receives a seed or random source rather than consuming global randomness.
- Save/load includes the new state only after stable identity and restore behavior are defined.

### 6. Verify behavior and edge cases

Use existing project tests and conventions. Add focused tests when requested or required by the task; otherwise do not introduce tests automatically. At minimum, reason through:

- Lower and upper bounds.
- Zero, negative, null, missing-ID, and over-cap inputs.
- Repeated calls and large time steps.
- Multiple level-ups or action triggers in one update.
- Save → restart → restore when state should persist.
- Event ordering and duplicate event delivery.
- Failure during a multi-step operation.
- Whether two systems can mutate the same state.

If a test is run, report the exact command and result. If it is not run, say so.

### 7. Report the implementation clearly

Summarize:

- What mechanic was implemented and the chosen behavior.
- Files and systems changed.
- Which source example informed it.
- Differences from that source example.
- Tests or verification performed.
- Assumptions or remaining design choices.

## RPG mechanic selection notes

### Progression

Choose whether XP comes from repeated use, quests/rewards, or both. Decide whether skills level independently, whether skill levels award actor XP, and how actor levels grant perks. Choose a threshold curve and cap. Use a loop if one award can cross multiple thresholds; otherwise explain why progression is intentionally one level per update. Do not use a zero threshold that grants free levels.

### Combat and effects

Define validation, turn/action order, damage formula, mitigation, health clamping, defeat cleanup, and events. Critical hits, damage-over-time, statuses, and resistance are separate features; do not claim them based on placeholders. State who owns effect duration, stacking, and removal.

### Inventory and equipment

Define item definition versus unique instance, stack compatibility, count/weight limits, item transfer, equip-slot compatibility, and drop/removal semantics. Decide whether equipment remains in carried inventory or transfers to equipment storage; count its weight exactly once. Apply the change atomically.

### Dialogue, relationships, and factions

Define a shared condition context and the state actions can modify. Use stable choice IDs after filtering. Specify whether event flags and relationship thresholds are reversible, sticky, daily, or permanent. Keep presentation text and relationship logic separate.

### World time, schedules, and events

Choose the clock granularity and how time advances. Define schedule lookup, event eligibility, repeat rules, and persistence of triggered IDs. Prevent repeated actions when time updates, reloads, or retries evaluate the same event again.

### Exploration, resources, and procedural generation

Define query radius/layers and reveal duration for perception actions. Reject invalid harvest amounts and preserve fractional regeneration. Use independent seeded random streams when a change to one generation system should not reshuffle unrelated results.

### Persistence

List every state owner that participates in saves. Include stable IDs and a schema version. Test each system's round trip; the existence of a save service or DTO alone does not prove that gameplay state is connected.

## Ready-to-use prompt

~~~text
Implement [MECHANIC] in the current project.

Use the supplied RPG Mechanics Implementation Guide and the relevant project note(s) from the project backpack. You may not have access to the original development folders. Treat source paths as provenance only unless those files are explicitly available.

First summarize the mechanic's trigger, state, rules, outputs, edge cases, and source evidence. Distinguish source-observed behavior from the clean reference adaptation and from new choices for this project. Do not copy known bugs as intended behavior.

Inspect the target project and follow its conventions. State any assumption that does not materially change behavior. Ask one concise question if a missing design choice would materially change the mechanic or its integration. Otherwise proceed with the narrow implementation.

Implement the domain rule first, then only the required integration, persistence, UI, and tests. Keep state ownership clear, validate before mutation, and cover boundary and repeat-call behavior. Do not redesign unrelated systems.

Finish with a summary of behavior, changed files, source example used, differences from that example, tests run or not run, and remaining assumptions.
~~~

## Portable RPG reference

For self-contained mechanics, formulas, and code examples from the reviewed projects, see [UNITY_TEMPLATE_ARCHITECTURE 3](../UNITY_TEMPLATE_ARCHITECTURE%203.md). For project-specific evidence and source caveats, start at the [RPG systems index](../knowledge-base/rpg/index.md). These Markdown records are the input; the LLM should not depend on physical file access to understand the described rules.