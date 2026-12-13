# Signal Breacher — source-grounded progression and combat patterns

- **Candidate:** [signal-breacher](../../handoff/projects/signal-breacher-991ce2d.md)
- **Source root:** `Game Development\signal-breacher`
- **Evidence level:** Source checked for selected swarm, generated-weapon, skill, configuration, and persistence systems.
- **Human keep/document decision:** Pending.

Signal Breacher is an arcade roguelite rather than a traditional RPG. Its systems are included because progression, deterministic generation, and combat patterns may transfer to other game work.

## Run skill tree

The code defines 28 nodes across four branches. Rank checks clamp ranks to each node's maximum; unlock checks use parent ranks and minimum branch-point thresholds; `canUpgradeTacticalSkill` also requires an unspent point. A separate aggregator turns ranks into runtime bonuses.

Source: `src\domain\skillTreeRegistry.ts`.

## Procedural weapon composition

An injected random function chooses a compatible chassis and delivery, then a payload, zero to two allowed modifiers, and bounded stat variance. The returned record combines combat values with a visual recipe, so gameplay and layered weapon art share one generated definition.

Source: `src\domain\proceduralWeapons.ts`.

```typescript
const chassis = WEAPON_CHASSIS_DEFS[Math.floor(nextRandom() * WEAPON_CHASSIS_DEFS.length)];
const delivery = chassis.allowedDeliveries[
  Math.floor(nextRandom() * chassis.allowedDeliveries.length)
];
const pattern = DELIVERY_PATTERN_STATS[delivery];
```

## Deterministic swarm movement

Pure helpers compute formation slots, cubic Bezier entry curves, and dive velocities. The simulation uses fixed capacities for nodes, pending spawns, and armada groups. Source constants define 0.85-second dive telegraphs and 1.4-second sniper charges.

Source: `src\domain\swarmPatterns.ts` and `src\engine\swarmSimulation.ts`.

## Reuse inference

Potential transfers include injected random sources for reproducible content, parent-gated progression, and fixed-capacity simulation data. These examples require translating the arcade's run-based progression and combat pacing to the target RPG instead of copying them unchanged.
