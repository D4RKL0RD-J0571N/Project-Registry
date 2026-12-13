# RPG systems index

This is the first RPG-focused slice of the code-grounded library. It records patterns found in existing projects; it does not prescribe one final RPG design. The sections below keep mechanics, implementation, unfinished areas, and reuse inferences separate so an LLM can answer from evidence without treating every prototype as finished or correct.

For an LLM tasked with implementing a mechanic, start with the [RPG mechanics implementation guide](../../handoff/RPG_MECHANICS_IMPLEMENTATION_GUIDE.md). Version 3 is optional architecture and mechanics background; the project-specific notes below preserve evidence and source caveats.

## Source-reviewed examples

| System | Project evidence | What the source shows |
|---|---|---|
| Use-based skill growth | [2DRPG](../projects/2drpg.md) | Skills have separate level/XP records, a tunable power curve, and use-based XP inputs. |
| Older 2D RPG stat and container model | [2D_RPG-master](../projects/2d-rpg-master.md) | Actor stats initialize from data assets; container count logic exists, while progression remains a partial model. |
| Skill and actor XP | [Project-X](../projects/project-x.md) | Use-based skills feed a separate actor XP award; save schema and inventory pooling have visible gaps. |
| Actor XP and perk points | [3D Learning](../projects/3d-learning.md) | A separate progression object computes thresholds and grants one perk point per successful level-up. |
| Character and perk progression | [3D 2D World](../projects/3d-2d-world.md) | Skill XP comes from events; aggregate skill-ups raise character level and perk points. |
| Actor XP and inventory | [Prototype RGP](../projects/prototype-rgp.md) | Linear XP configuration, explicit level-up operation, item stack/instance containers, weight and slot limits, equipment slots, and unfinished save hooks. |
| Combat and health | [DatingSimEngine — RPG 2026](../projects/datingsimengine-rpg-2026.md) | Attack validation, weapon lookup, minimum damage, health events, death events, and test expectations. |
| Passage-driven encounter loop | [SmutCombatDemo](../projects/smut-combat-demo.md) | Twine passages implement encounter modes, NPC action selection, player responses, shared meter calculations, and guard-break state. |
| Encounter score and unlocks | [SmutCombatDemo](../projects/smut-combat-demo.md) | Satisfaction accumulates during an encounter and transfers to a total used by upgrade and form-unlock passages. |
| Movement and stamina | [DatingSimEngine — RPG 2026](../projects/datingsimengine-rpg-2026.md) | Normalized movement and sprint speed use stamina as a gate, while stamina consumption remains a separate call. |
| Resource collection | [DatingSimEngine — RPG 2026](../projects/datingsimengine-rpg-2026.md) | Registered nodes can be harvested and regenerated; negative harvest requests and per-frame integer truncation expose edge cases. |
| Save architecture | [DatingSimEngine — RPG 2026](../projects/datingsimengine-rpg-2026.md) | Save envelopes and service are present, but reviewed gameplay systems are not registered as saveable. |
| Faction relationships | [3D 2D World](../projects/3d-2d-world.md) | Pairwise disposition overrides, bounded reputation, bounties, and persisted faction state. |
| Relationship and mood | [Character Companion Game](../projects/character-companion-game.md) | Interaction-zone affection changes map to mood tiers and short reactions. |
| Conditional dialogue and narrative state | [VisualNovelEngine](../projects/visualnovelengine.md) | Dialogue choices check flags/stats/time/location and can fire state-changing actions. |
| NPC schedules and social events | [Neighborly Sim](../projects/neighborly-sim.md) | Time stages, actor schedules, one-shot event triggers, and condition-filtered dialogue. |
| Exploration and perception ability | [1DayGame](../projects/1daygame.md) | A spatial echo query reveals objects through an interface for a configured duration. |
| Tactical run progression | [Signal Breacher](../projects/signal-breacher.md) | A separate run skill tree gates rank spending by parent nodes and branch investment. |

## Cross-project observations

- **Progression has distinct layers.** 2DRPG advances individual skills through use. Prototype RGP exposes actor XP and manual level-up. 3D 2D World aggregates skill-level gains into character levels and perk points. Signal Breacher uses in-run skill points and a gated tree. These are observed options with different pacing and persistence needs, not a universal rule.
- **Equipment rules belong at the boundary.** Prototype RGP validates slot compatibility with item tags and checks inventory count and carry weight. Its current equip/save paths also expose gaps that should be resolved before reuse.
- **Combat can be kept as a testable domain flow.** DatingSimEngine separates a damage calculator from a combat service, health manager, and event publication. Its current damage model is intentionally minimal and has no active critical-hit system.
- **Authored narrative can carry a real state machine.** SmutCombatDemo drives turns through named Twine passages and centralizes meter math, but mismatched passage references and a handover-to-source UI gap need to stay beside the mechanics summary.
- **Movement and resource loops need integration checks.** In DatingSimEngine, sprinting checks stamina but the reviewed movement flow does not drain it; resource harvesting accepts negative amounts, and small regeneration rates can be lost to per-frame integer truncation.
- **A save API is not the same as persisted gameplay.** DatingSimEngine has a save service and a game-state DTO, but the reviewed registration path only registers the test saveable system; no gameplay saveables were found.
- **World and social state can be data driven.** 3D 2D World resolves faction pairs and persists reputation/bounty state. DatingSimEngine uses ordered generation steps with per-system random streams.
- **The source base contains incomplete prototypes.** Notes explicitly identify stubs, missing persistence, simplified formulas, and implementation mismatches. Preserve these caveats alongside the reusable parts.

## Next RPG reviews

Review the remaining candidate sources for actor models, combat, items/equipment, skills, dialogue, world simulation, quests, saves, and test contracts. The next set is listed in [source review status](../review-status.md); all 81 projects will use the same evidence format.
