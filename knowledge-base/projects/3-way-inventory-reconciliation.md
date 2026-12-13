# 3-way Inventory Reconciliation — source-grounded workflow notes

- **Candidate:** [3-way-inventory-reconciliation-main](../../handoff/projects/3-way-inventory-reconciliation-main-45691c9.md)
- **Source root:** `Software Development\3-way-inventory-reconciliation-main`
- **Reviewed scope:** active .NET core quantity parsing, discrepancy classification, and BOM receipt allocation
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

This repository contains desktop, web, and legacy editions. These notes cover the .NET core services inspected here; they do not claim every edition has identical implementation details.

## Three-source reconciliation

`DiscrepancyClassifier.CompareMerchandise()` groups declared and physical receipt lines by material code, compares the union of those codes, and builds one auditable discrepancy item per material. It carries declared units/cartons, physical units/cartons, differences, damaged units, PO breakdown, flags, and an explanation into the output summary. The project rule is that shortages and overages remain separate by material rather than canceling across unrelated SKUs.

Source: `src\dotnet\Acr.Core\Services\DiscrepancyClassifier.cs`.

```csharp
Dictionary<string, List<DeclaredItem>> declaredGroups = GroupDeclaredByMaterial(declaredItems);
Dictionary<string, List<PhysicalItem>> physicalGroups = GroupPhysicalByMaterial(physicalItems);

List<string> allCodes = declaredGroups.Keys
    .Union(physicalGroups.Keys, StringComparer.Ordinal)
    .OrderBy(k => k, StringComparer.Ordinal)
    .ToList();
```

## Packaging and physical-count rules

`QuantityEngine` parses packaging expressions such as `50*12` and `6*192 +48`, then routes carton calculations through special-case handlers for loose variants and shared cartons before the standard carton path. The loose-variant case records physical units without adding physical cartons. The shared-carton case assigns the physical carton to the primary item and avoids counting it again for the secondary item.

Source: `src\dotnet\Acr.Core\Services\QuantityEngine.cs`.

```csharp
if (TryHandleVarianteSuelta(input) is { } varianteResult)
    return varianteResult;

if (TryHandleSharedCarton(input) is { } sharedResult)
    return sharedResult;

return CalculateStandardCartons(input);
```

## BOM receipt distribution

`BomAllocationService.AllocateChildSkus()` allocates parent received units across child SKUs by proportional ratio. It floors each share, then distributes remaining units by descending fractional remainder; ties retain original BOM order. The service documents the invariant that child received units sum exactly to the parent receipt.

Source: `src\dotnet\Acr.Core\Services\BomAllocationService.cs`.

```csharp
var sorted = allocList.OrderByDescending(a => a.Frac)
                      .ThenBy(a => a.OriginalIndex)
                      .ToList();

for (int i = 0; i < sorted.Count && remainder > 0; i++)
{
    sorted[i].Floor++;
    remainder--;
}
```

## Boundaries and reuse inference

- These are business reconciliation rules, not RPG mechanics. The same review depth captures quantities, invariants, workflows, and human-facing audit output in the project's own domain.
- For an RPG inventory import or loot distribution system, the largest-remainder allocation could be considered when splitting a fixed quantity among recipients. That is a reuse inference, not an existing game feature.
- The project README describes 221 automated desktop tests, but their source was not reviewed or run in this registry pass.

## Test evidence

Test source was not read; tests were not run in this review.
