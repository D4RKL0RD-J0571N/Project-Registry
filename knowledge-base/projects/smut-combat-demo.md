# SmutCombatDemo — source-grounded encounter notes

- **Candidate:** [SmutCombatDemo](../../handoff/projects/smutcombatdemo-05f4fd1.md)
- **Source root:** `DEV HELP\HTML Seeking feedback on text-based battle-fuck system\SmutCombatDemo`
- **Reviewed scope:** Twine/SugarCube encounter passages, shared turn and damage passages, score upgrades, diagnostic report, and project handover notes.
- **Evidence level:** Source checked in `Encounter Demo_Jostin_Edit.html`; supporting project documentation read. No game or test suite was run.
- **Human keep/document decision:** Pending.

## Encounter flow and state

The main game artifact is a SugarCube/Twine HTML story. Combat behavior is authored as named passages rather than implemented in separate engine classes. `Demo Turn Start` selects an NPC action passage based on `EncounterState` (`Normal`, `Player Lead`, or `Special`), includes the current action, then presents action buttons. A player choice sets response modifiers, runs the shared `Demo Combat Damage Calculations` passage, and advances through the turn-end passages. NPC action selection can choose variants such as Aggro, Sweet, or Slow and can transition the current grapple.

The opening passage initializes separate player and NPC meters. The player begins with two remaining climaxes. The state also tracks player anticipation, NPC passion and initiative, NPC frustration, and encounter satisfaction. The main HTML export contains 191 passages; several additional HTML files are labeled as original, edited, or backup versions, so findings here apply to the named Jostin edit only.

Source: `Encounter Demo_Jostin_Edit.html`, passages `Start`, `Demo Turn Start`, `Demo Neko Pick Action`, `Demo Combat Damage Calculations`, and `Demo Turn End`.

## Player action tradeoffs

The shared calculation combines NPC damage with the selected incoming-damage modifier and the player's anticipation pips. Each pip adds 50% to the incoming-damage multiplier. The resulting value advances the player's climax meter after any healing and is capped by the configured maximum. Separate modifiers change the NPC's passion gain and pleasure damage.

The standard responses create distinct risks and rewards in the source:

- **Guard:** incoming-damage and NPC pleasure modifiers are set to zero; frustration rises by the configured guard amount (25 at encounter start).
- **Resist:** incoming damage, passion gain, and pleasure damage use 0.5 multipliers.
- **Relax:** incoming damage uses a 2.0 multiplier and the player recovers half of the maximum climax meter.
- **Indulge:** incoming damage uses 1.25, passion gain 3.0, and pleasure damage 2.0.

When frustration reaches its configured maximum (100 at encounter start), the turn-end passage primes a guard break. Matching NPC action passages consume that flag and set the player's guard-broken state. This is a state transition driven by the frustration meter, not an independent random check.

Source: `Encounter Demo_Jostin_Edit.html`, passages `Start`, `Player Action Buttons`, `Demo Combat Damage Calculations`, `Turn End Buttons`, and NPC action passages.

```twine
<<set $PlayerDamageTaken = Math.clamp(($NPCDamage * Math.clamp($PCDamageMod + $PCDamageModTemp, 0, 10)) * (1 + (0.5 * $PlayerAnticipationPips)), 0, 999)>>
```

## Encounter score and unlocks

The encounter accumulates `Satisfaction` through shared turn calculations and special cash-out passages. NPC passion pips increase the per-turn score formula. At the end of the Neko encounter, the earned score is added to `SatisfactionTotal`. Upgrade passages spend that total on character upgrades, form unlocks, or materialization. A debug button in the upgrade passage can also add 100 points directly, so that button should not be treated as the normal reward path.

Source: `Encounter Demo_Jostin_Edit.html`, passages `Demo Combat Damage Calculations`, `Demo Materialize Cashout`, `Demo Neko End of Combat`, `Anika Catgirl Upgrades`, `Tired Elf Upgrades`, and `Demo Satisfaction Upgrades`.

## Boundaries and source mismatches

- The Neko action passages contain references whose names do not match available passage names. The checked-in `missing_report.txt` lists examples such as `Demo Neko Tribbing Start` and `Demo Neko Cowgirl Vag Climax End`; the HTML contains suffixed or differently named versions. The diagnostic script was not run in this review.
- `Tired Elf Pick Action` is empty in the reviewed export, so the documentation's broader archetype description does not mean that this action flow is complete.
- `GuardianSoul_Report.md` claims the edited build displays a “GUARD WEAK” indicator above 75% frustration. That indicator text is absent from the reviewed Jostin edit and the other checked HTML exports; this reported UI change is not confirmed in source.
- The project handover discusses a more complete system than the checked closed-combat demo. The game-level loop outside encounters is described as future work in `Readme.txt`.

## Reuse inference

The prototype demonstrates how authored narrative passages can act as a state machine while a shared calculation passage centralizes meter updates. If adapting this pattern, keep the numeric state transitions and action modifiers separate from authored text, and validate passage references as data links. These are reuse ideas, not proof that the current prototype is complete or balanced.

## Test evidence

`missing_report.txt` and the development handover were read as supporting evidence; their checks were not executed here. No runtime playthrough or test suite was run.
