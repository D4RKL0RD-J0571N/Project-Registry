# Android Mobile Game Audit Studio — source-grounded notes

- **Candidate:** [android-mobile-game-audit-studio](../../handoff/projects/android-mobile-game-audit-studio-a6c56ba.md)
- **Source root:** `Game Development\android-mobile-game-audit-studio`
- **Reviewed scope:** Shared audit harness, persistent audit data, comparison/export, and all four pure TypeScript game domains and module bridges.
- **Evidence level:** Source checked; test source read, not run.
- **Human keep/document decision:** Pending.

This project combines a five-bay audit harness with four separate prototypes. The game rules below are recorded independently so the LLM can retrieve the relevant domain without treating this as one shared game.

## Audit harness workflow

`App.tsx` registers Volt Jam, Relic March, Pack & Clash, and Reel Rogue as `PrototypeModule`s and passes them to `AuditStudio`. Each module owns its game state and provides telemetry, presets, tunable values, reset methods, and a subscription bridge. The harness selects one module at a time and offers five review bays:

1. Play the core loop and inspect monetization hooks.
2. Sample FPS, frame time, DOM nodes, and particle load.
3. Switch the palette and inspect the asset/juice gallery.
4. Preview thumb reach, safe areas, and muted clip mode.
5. Change live domain tuning and jump to named state presets.

The audit board records performance, art, design, UI, and UX gate statuses and notes. Gate statuses are `UNREVIEWED`, `PASS`, `PIVOT`, or `FAIL`; the overall verdict is `PASS`, `PIVOT`, or `KILL`. Compare All adds a monetization score, ranks all four modules, and downloads a Markdown case study. The six comparison weights are performance 0.20, art 0.15, design 0.20, UI 0.15, UX 0.15, and monetization 0.15. Ranking sorts by verdict first (`PASS`, then `PIVOT`, then `KILL`) and weighted score second.

Source: `src\App.tsx`, `src\harness\types.ts`, `src\harness\AuditStudio.tsx`, `src\harness\auditStore.ts`, and `src\harness\components\CompareAllView.tsx`.

```typescript
for (const dim of COMPARE_DIMENSIONS) {
  total += (scores[dim.key] ?? 0) * dim.weight;
}
```

Audit records use `localStorage` under `audit_studio_records_v1`. A fresh store seeds all five audit gates as `UNREVIEWED`, but also seeds prototype scores and verdicts: Volt Jam, Relic March, and Reel Rogue start as `PASS`; Pack & Clash starts as `PIVOT`. These are initial data values, not completed human audits, so rankings and exported case studies show examples until someone records findings.

## Volt Jam — sliding-block puzzle

The domain uses a 6×6 board of colored blocks, neutral blockers, and edge gates. A block moves along one axis within its obstacle-bounded range. A colored block can exit only through an unlocked gate of the same color when it reaches that board edge and fits the gate span. Clearing a block unlocks any locked-fuse gates of that color. Each successful slide costs one move; the level wins when no colored blocks remain and loses when moves reach zero. Neutral blockers do not prevent a win.

Gate clears earn batteries, with extra payout from overload gates, consecutive clears, upgrades, and reward tuning. Workshop upgrades add starting moves, battery payout, hint charges, or combo payout. Upgrade cost grows by the configured cost exponent. After a successful slide, clearing the last colored block wins before the zero-moves loss check. The hint solver performs a bounded breadth-first search (450 board states), considers each block's movement-range endpoints, and falls back to an endpoint for the first colored block when it finds no solution within that search. The fallback is not guaranteed to solve the board and can be a no-op if that block has no movement range.

Source: `src\games\volt-jam\domain.ts` (`findMatchingGateAtBoundary`, `slideVoltBlock`, `purchaseVoltUpgrade`, and `computeVoltHint`). Test source read: the first-level clear, fuse unlock, upgrades, hint, and extra-moves reward have assertions in `tests\domains.test.ts`; they were not run.

```typescript
if (!gate.unlocked || gate.color !== block.color) continue;
```

## Relic March — event expedition and auto-battler

The run tracks a day, hero stats, relic stacks, and phases for marching, events, relic drafts, battles, victory, and defeat. Day 1 opens a relic chest for a fast first reward; days 15 and 30 use boss events; other days draw a seeded non-boss event. Choices adjust gold and hero stats, grant relics, open a relic draft, or begin a normal/elite/boss fight. Hero current health, attack, shield, and critical chance are bounded when choices resolve.

Battles advance in deterministic seeded ticks. The hero attacks first, with critical damage and relic synergies such as extra strikes, low-health execution damage, lightning every third attack, and crit-based healing. A defeated enemy pays gold and normally opens a three-choice relic draft; if the hero survives the retaliation, shield absorbs damage before health. Thorns can reflect damage and Phoenix Ash can revive once. Boss health scales with day and tuning; final victory is reached on the day-30 fight.

**Source-level progression concern:** `stepBattleTick` advances `day` on a battle win before entering `relic_draft`, and `pickDraftRelic` advances `day` again after a selection. That sequence appears to move the expedition forward two days after a battle; a normal battle after day 14 could therefore skip the day-15 boss check. This is an inference from the two functions, not a runtime result.

Source: `src\games\relic-march\domain.ts` (`tapMarchDay`, `resolveEventChoice`, `pickDraftRelic`, `stepBattleTick`, and `applyRelicAdReward`). Test source read: it describes event/draft flow, a battle tick, a revive reward, and four presets; not run.

```typescript
day: isFinalVictory ? 30 : state.day + 1,
phase: isFinalVictory ? 'victory' : 'relic_draft',
```

## Pack & Clash — spatial inventory auto-battler

The player starts with 12 gold, 90 health, and a 4×4 unlocked region inside a 6×6 backpack. A three-offer shop supplies eight item types. During preparation, items can be placed, rotated, or merged with an overlapping item of the same type and tier; merges increase tier up to 3. Non-final wave wins award gold and two pending cell unlocks. New cells must be orthogonally adjacent to the unlocked area. The run has ten waves.

Item placement creates combat synergies from adjacency. Weapons attack on cooldown; Frost Gems add damage and slow, Fire Runes add burn, and Mana Batteries speed adjacent cooldowns. Bucklers build shield, potions heal only below 40% health, and Gold Coins add wave income. Tier multipliers are 1.0, 1.85, and 3.2. Wave combat advances by elapsed seconds and stops enemy retaliation when the enemy is defeated. The hero starts each wave at maximum health with no shield.

**Boundary:** `stepPackBattle` subtracts at most one cooldown event per item and at most one burn tick per call, even if a large `dtSec` crosses multiple intervals. This can undercount actions during large simulation steps; the ordinary UI tick was not measured in this review.

Source: `src\games\pack-and-clash\domain.ts` (`buyShopOffer`, `moveOrMergeBagItem`, `computeAdjacencyBeams`, and `stepPackBattle`). Test source read: it covers purchase, rotation, tier merging, adjacency beams, a battle step, and an ad reroll; not run.

```typescript
if (Math.abs(ax - bx) + Math.abs(ay - by) === 1) return true;
```

## Reel Rogue — symbol-synergy deckbuilder

The deck begins with five symbols on a 3×3 board. Each spin randomly places up to one board's capacity from the deck and scores base symbol values plus board synergies. Adjacency includes diagonal neighbors. Examples include Thief gaining points per adjacent Coin, Bee per adjacent Flower, Bomb destroying adjacent Rocks or Chests, Key opening Chests, Magnet scoring for every Coin anywhere, and Crown scoring for each unique symbol type. A Seed matures into a Flower after two spins; Sun can also grow an adjacent Seed during a spin. Bombed or unlocked tokens are removed from the persistent deck.

Rent quotas progress through 25, 75, 180, 400, and 900 before tuning scales them. Each non-final spin leads to a three-symbol draft; clearing a quota resets spins to five, and the board expands to 4×4 from the third quota. Falling short at zero spins enters `quota_failed`, where the rewarded-ad action can add two spins. Clearing the last quota wins. State is stored separately under `audit_studio_reel_rogue_v1`.

Source: `src\games\reel-rogue\domain.ts` (`spinAndResolveCascade`, `draftReelSymbol`, and `applyReelAdReward`). Test source read: it checks a first spin and draft, a mid-run cascade, an extra-spin reward, and a 4×4 endgame preset; not run.

```typescript
Math.abs(c.row - row) <= 1 &&
Math.abs(c.col - col) <= 1 &&
!(c.row === row && c.col === col)
```

## Shared implementation boundaries

- Each game has its own `domain.ts`, `GameView.tsx`, `AssetGallery.tsx`, and `module.ts`. Domain transitions are pure functions and each game has its own `localStorage` key. The isolation test source checks for no cross-game imports, no React/DOM/harness imports in domain files, no harness runtime imports in views, and no external asset URLs; those assertions were not run.
- Bay 2's 3×/10× setting changes the stress particle overlay (160 or 540 canvas particles). The module records the selected multiplier; this is a browser-rendering stress overlay, not a multiplied game simulation.
- Rewarded ads and purchases are mock flows: the ad overlay uses a three-second timer before the reward callback, and the purchase sheet grants an instant sandbox entitlement. `package.json` includes Capacitor app/core/Android packages but no AdMob or Play Billing package, despite the generated case study naming those integrations as a target.
- Prototype hook contracts map to Volt Jam (+5 moves or remove a blocker; remove-ads purchase), Relic March (reroll a relic draft or revive at half health; permanent 2× purchase), Pack & Clash (free shop reroll or unlock a bag cell; starter-bag purchase), and Reel Rogue (+2 spins or reroll a draft; turbo/no-ads purchase). These actions are simulated by the harness overlays.
- Game state helpers use separate local-storage keys: `audit_studio_volt_jam_v1`, `audit_studio_relic_march_v1`, `audit_studio_pack_clash_v1`, and `audit_studio_reel_rogue_v1`.
- FPS and frame time are sampled from `requestAnimationFrame` in the current browser/WebView, and DOM nodes are counted in the phone frame. No Android profiling run or device benchmark was performed here.
- The case-study report calls the top ranked module the “Top Capacitor Candidate.” Because rankings initially contain seeded verdicts and scores, that label is not an independent recommendation until the audit record is reviewed and updated.

## Build and distribution path

`package.json` declares a Vite development server, TypeScript typecheck, production web build, Capacitor Android sync/APK packaging, and portable/all-format release scripts. The README describes the Android package plus portable, web, and checksum artifacts. These scripts were read but not run in this registry review.

## Reuse inference

The project offers a clean pattern for hosting independent prototypes behind a shared telemetry, tuning, and review contract. Its domain engines preserve separate rules while the harness compares them with the same scorecard. For future use, keep seeded sample verdicts visibly distinct from measured human decisions and label browser stress results separately from device measurements.

## Test evidence

`tests\domains.test.ts` and `tests\isolation.test.ts` were read. They specify puzzle clears, event progression, merges, cascades, monetization rewards, and source-isolation rules. **Tests were not run in this review.**
