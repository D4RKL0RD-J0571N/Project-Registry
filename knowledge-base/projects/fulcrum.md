# Fulcrum — source-grounded warehouse planning notes

- **Candidate:** [Fulcrum](../../handoff/projects/fulcrum-8ae9f88.md)
- **Source root:** `Software Development\Fulcrum`
- **Reviewed scope:** TypeScript order allocation, stock observation resolution, and simulation engine entry point
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Stock observation resolution

`resolveCurrentObservations()` keeps the newest observation for each normalized SKU and physical identity. Containerized stock keys use manipulation-unit ID plus SKU; loose stock keys use location plus SKU. A later timestamp wins, with observation ID as a deterministic tie-breaker.

Source: `packages\domain\src\planning.ts`.

```typescript
const compoundKey = muKey.length > 0
  ? `CONTAINER::${muKey}::${skuKey}`
  : `LOOSE::${locKey}::${skuKey}`;

if (!existing || obs.observedAt > existing.observedAt ||
    (obs.observedAt === existing.observedAt && obs.observationId > existing.observationId)) {
  currentMap.set(compoundKey, { ...obs });
}
```

## Order allocation and operational constraints

`OrderMaterialPlanner.calculatePlan()` filters to selected orders, copies their lines, orders them by priority then creation time and ID, resolves active observations, and creates an allocation snapshot. Its documented invariants prefer already-selected manipulation units and known locations, consolidate multiple SKUs into one physical pick task, and never allocate more than the observed quantity. The result includes allocations, pick tasks, shortages, warnings, and an executable/readiness summary; unresolved location conflicts or access restrictions can make the plan non-executable.

Source: `packages\domain\src\planning.ts`.

## Simulation entry point

The TypeScript simulation engine consumes a versioned input snapshot and supports baseline, batch-wave, and congestion-aware routing branches. In the inspected implementation, batch-wave routing tracks visited manipulation units to avoid a second trip when the next order can be picked at the same unit; the baseline branch models separate trips. This review did not inspect all metrics or compare the TypeScript engine with the C# worker.

Source: `packages\sim-engine\src\index.ts`.

## Reuse inference

Fulcrum provides patterns for stale-data resolution, deterministic allocation order, explicit shortages, and surfacing physical conflicts instead of silently guessing. These may transfer to RPG inventory/crafting or simulation systems only after adapting their business meaning; they are currently warehouse-planning behavior.

## Test evidence

Test filenames are present in the tree, but test source was not read and tests were not run in this review.
