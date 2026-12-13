# 1DayGame — source-grounded maze and echo mechanic notes

- **Candidate:** [1DayGame](../../handoff/projects/1daygame-9349fa3.md)
- **Source root:** `Game Development\1DayGame`
- **Reviewed scope:** maze generation, player input/movement, echo reveal mechanic, and exit event
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Maze generation

`MazeGenerator` initializes every grid cell as a wall, then uses a randomized Prim-style frontier: it selects a frontier cell, joins it to a visited neighbor two cells away, and opens both cells plus the corridor between them. A nonnegative seed calls Unity's global `Random.InitState`; generated grid coordinates are instantiated as tile or wall prefabs. The inspector recommends odd dimensions but does not enforce them.

Source: `Assets\Scripts\Level\MazeGenerator.cs`.

## Echo reveal loop

The player connects the input handler's attack event to `OnEcho()`. That calls `EchoSystem.EmitEcho()` at the player's position. The echo queries colliders inside a configured radius on a selected layer and calls `Reveal(duration)` on every component implementing `IEchoRevealable`; the default reveal duration is two seconds.

Source: `Assets\Scripts\Player\PlayerController.cs`, `Assets\Scripts\Mechanics\EchoSystem.cs`, and `IEchoRevealable.cs`.

```csharp
var hits = Physics2D.OverlapCircleAll(origin, echoRadius, mazeLayer);
foreach (var hit in hits)
{
    if (hit.TryGetComponent(out IEchoRevealable revealable))
        revealable.Reveal(revealDuration);
}
```

The same controller listens for a static exit event and disables input when it fires. Movement itself is applied to `Rigidbody2D.linearVelocity` during `FixedUpdate()`.

## Boundaries visible in source

- The generator exposes `playerPrefab`, but `PlaceStartAndEnd()` instantiates `endMarker` where the player should spawn; it then instantiates another end marker. The player prefab field is unused in that path.
- `ClearMaze()` destroys generated tiles but not the player or marker references. Repeated generation relies on the marker-placement path to replace some objects.
- Seeded generation resets Unity's global random stream, so unrelated systems using `UnityEngine.Random` can be affected.

## Reuse inference

The echo loop is a compact gameplay pattern: spatial query → capability interface → time-limited reveal. It can transfer to RPG scouting, detection, or perception abilities if reveal duration, target visibility, and repeated hits are given explicit rules.

## Test evidence

Test source was not read; tests were not run in this review.
