# Unity Game Template — Architecture Blueprint

**Document version**: 3.0
**Architecture baseline**: version 2 blueprint (internal 4.0)
**Philosophy**: Design-Guided Development (DGD)
**Audience**: Solo Developer, Indie, AI-Assisted Workflows

---

## Core Philosophy

> "Design discovers the game. Architecture supports the design.
> Code expresses behavior. Documentation clarifies intent."

This template exists for indie realities:

- rapid iteration
- evolving mechanics
- changing direction
- small teams
- AI-assisted development

The architecture's job is to:

- maintain clarity as complexity grows
- reduce chaos without adding ceremony
- accelerate iteration, not protect it from happening
- help both humans and AI understand the project at any point

This is **Design-Guided Development (DGD)**:

- behavior is explored before implementation
- logic is reasoned before coding
- gameplay discovery is allowed to shape architecture
- documentation clarifies intent, not creates bureaucracy

**The final principle**: Architecture should help you finish the game — not become the game itself.

---

## Development Phases

Not every feature requires the same process. The phase determines which rules apply.

---

### Phase 1 — Exploration

**Goal**: Discover if the mechanic is fun and understand its behavior.

Everything is allowed here:

- direct references
- temporary systems
- tightly coupled code
- quick experiments
- disposable prototypes
- ugly code that works

**Preferred tools for thinking before coding**:

- state diagrams
- event flow sketches
- UML (sequence, class, activity)
- flowcharts
- pseudocode
- gameplay loop diagrams
- markdown behavior notes
- AI discussions and iteration

Questions to explore:

- What should happen?
- Why does this mechanic exist?
- How does the player interact with it?
- What other systems react to it?
- What feels wrong?

The goal is **behavioral clarity**, not architectural perfection.

**Phase transition trigger**: Move to Phase 2 when you touch the same code three times, when another system starts depending on it, or when a bug takes more than 30 minutes to find.

---

### Phase 2 — Stabilization

**Goal**: Turn proven mechanics into maintainable systems.

Once a mechanic proves its value:

- modularize it
- document it
- decouple it where it matters
- register it in the ServiceLocator if it is shared
- add it to EVENTS.md if it publishes events
- write a DECISIONS.md entry if the architecture choice is non-obvious

Architecture follows **validated gameplay**, not hypothetical gameplay.

**Phase transition trigger**: Move to Phase 3 when a system is stable, widely depended on, or risky enough that a silent failure would be expensive.

---

### Phase 3 — Production Hardening

**Goal**: Prepare long-term systems for stability.

Now stronger practices matter:

- automated tests for risky systems
- event contracts documented
- save compatibility guaranteed
- data validation
- performance profiling
- AI governance context updated

Only stable, proven systems reach this phase.

---

## Constitutional Articles

These are guiding principles. They have weight. They are not rigid dogma.

The one meta-rule that governs all others: **if following a rule consistently slows iteration, adds friction without value, or discourages experimentation, reconsider the rule.** Process serves the game.

---

### Article I — Intent Before Implementation

Every meaningful system should have a clearly understood purpose before large-scale implementation begins.

That understanding may live as:

- markdown notes
- state diagrams
- event flow sketches
- pseudocode
- gameplay loop descriptions
- UML diagrams

The goal is **behavioral clarity**. Not paperwork. Not a formal spec pipeline.

---

### Article II — Prototype First, Extract Later

Prototype systems may begin tightly coupled. Reusable architecture should emerge from proven needs, not assumptions.

When a system is:

- reused in two or more places
- stable enough to depend on
- hard to understand due to coupling
- widely interconnected

refactor it into a cleaner modular design.

Avoid **premature architecture**. Do not design for imaginary future requirements.

---

### Article III — Risk-Based Testing

Testing effort should match failure cost.

**High priority** — write tests before or immediately after implementation:

- save/load systems
- inventory integrity
- procedural generation
- economy and stat calculations
- utility libraries reused across systems
- serialization
- AI decision systems

**Lower priority** — playtesting and manual verification are sufficient:

- experimental gameplay feel
- UI experimentation
- early prototype mechanics

**Regression rule**: if fixing a bug in a system takes more than 30 minutes, write a regression test before moving on. The test documents what broke and prevents repeat failures.

Automated testing is a **tool**, not a religion.

---

### Article IV — Practical Domain Separation

Pure C# systems are encouraged where they provide real value.

Good candidates for pure domain logic:

- stats and attribute calculations
- dialogue logic
- economy systems
- procedural generation algorithms
- utility libraries
- simulation systems

Engine-bound gameplay does not need forced purity. Unity types may be used directly when abstraction provides no meaningful benefit. Unnecessary wrapper layers are prohibited by Article VII.

---

### Article V — Explicit Dependency Access

Hidden dependencies create chaos. Be explicit about how systems find each other.

**Decision rule**:

- **Direct reference**: use when the dependency is internal to a single feature or tightly coupled by nature.
- **ServiceLocator**: use when a system is consumed by two or more other systems, or when it is a shared runtime service (audio, save, UI, state machine, input).
- **Serialized reference**: use for Unity components that are wired in the Inspector and do not need runtime resolution.

Avoid:

- `FindObjectOfType`
- deep singleton chains (`Manager.Instance.SubSystem.Thing`)
- hidden scene load-order dependencies

Architecture should reduce confusion, not increase indirection.

---

### Article VI — Event-Driven Communication

Use events when systems benefit from decoupling.

Excellent use cases:

- UI reacting to game state changes
- combat notifications
- quest and achievement triggers
- inventory changes
- AI reactions to world events
- simulation system updates
- gameplay triggers crossing system boundaries

Not every interaction needs an event. Use **direct calls** when simpler and clearer. Use **events** when relationships become interconnected or when adding a direct call would create an unwanted dependency.

---

### Article VII — Complexity Must Justify Itself

Start simple. Only introduce abstractions, interfaces, generic systems, or architectural layers when a real, existing requirement justifies them.

Prohibited without justification:

- speculative scalability
- future-proofing for imaginary problems
- abstraction without two concrete use cases already existing
- wrapper layers that add indirection without adding value

Ask before adding complexity: _does this solve a real problem I have right now?_

---

### Article VIII — Use the Engine

Unity provides physics, transforms, ScriptableObjects, animation, coroutines, serialization, and scene management.

Use built-in systems directly unless abstraction creates meaningful, demonstrated value.

Do not wrap engine features that do not need wrapping.

---

### Article IX — Architecture Must Accelerate Iteration

Architecture exists to help development move faster and safer.

If a rule consistently slows experimentation, increases friction, creates ceremony, or discourages iteration, the rule should be reconsidered. This article grants explicit permission to override any other article with documented justification.

---

## Folder Structure

```
Assets/
├── Scripts/
│   ├── Core/                      ← Foundation. ServiceLocator, EventBus, Bootstrapper.
│   │   ├── ServiceLocator.cs
│   │   ├── GameEventManager.cs
│   │   ├── GameBootstrapper.cs
│   │   ├── IGameService.cs
│   │   └── ITickable.cs
│   │
│   ├── Domain/                    ← Pure C# logic. Convention, not enforced by compiler.
│   │   ├── Entities/              ← EntityInstance (runtime state, pure C#)
│   │   ├── StateMachine/          ← IGameState, GameStateMachine
│   │   ├── Attributes/            ← AttributeCollection, stat calculations
│   │   └── Events/                ← GameEvent subclass definitions
│   │
│   ├── Gameplay/                  ← Feature systems. Phase 1 code lives here.
│   │   ├── Combat/
│   │   ├── Dialogue/
│   │   ├── Inventory/
│   │   ├── World/
│   │   └── [Feature]/
│   │
│   ├── Systems/                   ← Stable shared IGameService implementations.
│   │   ├── Input/
│   │   ├── Audio/
│   │   ├── UI/
│   │   ├── Pooling/
│   │   └── Save/
│   │
│   ├── Infrastructure/            ← Unity-dependent wiring. Views and Adapters.
│   │   ├── Views/                 ← MonoBehaviours that render Domain/System state
│   │   └── Adapters/              ← Input adapters, physics bridges
│   │
│   ├── Utilities/
│   └── Editor/                    ← Custom Unity Editor tools only
│
├── Data/                          ← All ScriptableObjects
│   ├── Config/
│   ├── Databases/
│   └── Definitions/
│
├── Tests/
│   ├── EditMode/                  ← Domain unit tests, utility tests
│   └── PlayMode/                  ← Integration and gameplay tests
│
└── Docs/
    ├── GDD.md
    ├── ARCHITECTURE.md
    ├── EVENTS.md
    ├── STATES.md
    ├── DECISIONS.md
    ├── CONTEXT.md
    └── Features/
        └── [feature-name]/
            ├── behavior.md        ← What it does and why. State diagrams, flow maps.
            └── notes.md           ← Decisions, known issues, future considerations.
```

**Note on `Domain/`**: This folder is a convention that signals intent — pure C# logic that could theoretically run without Unity. The compiler does not enforce this. You enforce it when it matters. For complex logic systems (voxel meshing, simulation, stat calculations), keeping them Unity-free makes them easier to test and reason about. For gameplay systems, use judgment.

---

## Core Patterns

---

### 1. Service Locator

The single source of dependency resolution for shared runtime systems.

```csharp
public interface IGameService
{
    void Initialize();
    void Shutdown();
}

public static class ServiceLocator
{
    private static readonly Dictionary<Type, IGameService> _services = new();

    public static void Register<T>(T service) where T : IGameService
    {
        var type = typeof(T);
        if (_services.ContainsKey(type))
        {
            _services[type].Shutdown();
        }
        _services[type] = service;
        service.Initialize();
    }

    public static T Get<T>() where T : class, IGameService
    {
        if (_services.TryGetValue(typeof(T), out var service)) return service as T;
        Debug.LogError($"Service {typeof(T).Name} not found.");
        return null;
    }

    public static void ShutdownAll()
    {
        foreach (var service in _services.Values) service.Shutdown();
        _services.Clear();
    }
}
```

Register here: AudioManager, SaveManager, DialogueManager, GameStateMachine, InputManager, UIManager.

Do not over-register. Local features that are not shared do not need the ServiceLocator.

---

### 2. Typed Event Bus

Decoupled gameplay communication. Generic and typed — no per-event static fields.

```csharp
public abstract class GameEvent { }

public static class GameEventManager
{
    private static readonly Dictionary<Type, List<Delegate>> _listeners = new();

    public static void AddListener<T>(Action<T> listener) where T : GameEvent
    {
        var type = typeof(T);
        if (!_listeners.ContainsKey(type)) _listeners[type] = new List<Delegate>();
        _listeners[type].Add(listener);
    }

    public static void RemoveListener<T>(Action<T> listener) where T : GameEvent
    {
        if (_listeners.TryGetValue(typeof(T), out var list))
            list.Remove(listener);
    }

    public static void Publish<T>(T gameEvent) where T : GameEvent
    {
        if (_listeners.TryGetValue(typeof(T), out var list))
            foreach (var listener in list.ToArray())
                ((Action<T>)listener)?.Invoke(gameEvent);
    }

    public static void Clear()
    {
        _listeners.Clear();
    }
}
```

**Why generic, not per-event statics**: per-event static fields (`public static event Action<X> OnX`) scatter across the codebase with no central clear, no single subscription point, and no way to audit what events exist. The generic bus centralizes this. EVENTS.md catalogs everything that passes through it.

---

### 3. Async State Machine

Each state is a standalone module with clean async enter/exit transitions.

```csharp
// Lives in Domain/StateMachine/ — pure C#
public interface IGameState
{
    Task OnEnterAsync();
    Task OnExitAsync();
    void OnTick(float deltaTime);
}

public class GameStateMachine : IGameService
{
    private IGameState _currentState;

    public async Task TransitionToAsync(IGameState newState)
    {
        if (_currentState != null) await _currentState.OnExitAsync();
        _currentState = newState;
        await _currentState.OnEnterAsync();
    }

    public void Tick(float deltaTime) => _currentState?.OnTick(deltaTime);
    public void Initialize() { }
    public void Shutdown() { }
}
```

Standard states: `BootState`, `MainMenuState`, `GameplayState`, `PauseState`, `GameOverState`.

Each state entry in `Docs/STATES.md` should note: enter condition, exit conditions, events published, events consumed.

---

### 4. Data / Instance Separation

ScriptableObjects are blueprints. Runtime objects are pure C# instances holding live state. They are never mixed.

```csharp
// Blueprint — ScriptableObject. Lives in Data/. Configuration only, never runtime state.
[CreateAssetMenu(menuName = "Game/EntityData")]
public class EntityData : ScriptableObject
{
    public string Id;
    public string DisplayName;
    // stats, configuration — never runtime mutable state
}

// Runtime instance — pure C#. Lives in Domain/Entities/.
public class EntityInstance
{
    public EntityData Data { get; }
    public AttributeCollection Attributes { get; }

    public EntityInstance(EntityData data)
    {
        Data = data;
        Attributes = new AttributeCollection(data);
    }
}
```

---

### 5. Centralized Bootstrapper

Single entry point. Explicit initialization phases. No scene order magic.

```csharp
[DefaultExecutionOrder(-100)]
public class GameBootstrapper : MonoBehaviour
{
    private void Awake()
    {
        if (FindObjectsOfType<GameBootstrapper>().Length > 1) { Destroy(gameObject); return; }
        DontDestroyOnLoad(gameObject);
        InitializeServices();
    }

    private void InitializeServices()
    {
        GameEventManager.Clear();

        // Phase 1 — Core Logic
        ServiceLocator.Register(new GameStateMachine());
        ServiceLocator.Register(new InputManager());

        // Phase 2 — Domain Systems
        // [game-specific managers]

        // Phase 3 — World / Gameplay
        // [pooling, level management, world systems]

        // Phase 4 — Presentation (always last)
        ServiceLocator.Register(new AudioManager());
        ServiceLocator.Register(new UIManager());
    }

    private void Update()
    {
        ServiceLocator.Get<GameStateMachine>()?.Tick(Time.deltaTime);
        ServiceLocator.Get<InputManager>()?.Tick();
    }
}
```

Presentation always Phase 4. Core always Phase 1. A new system's phase belongs in whatever note or behavior doc covers that feature.

---

### 6. Manager / View Separation

A reliable boundary that keeps logic testable and views dumb.

```
Manager  → pure C#, IGameService — owns logic, state, rules
View     → MonoBehaviour — reads manager state, renders it, never owns logic
```

Views call no business logic. Managers hold no GameObjects. If testing a manager requires launching a Unity scene, the logic is in the wrong layer.

---

### 7. Generic Manager Base

For content-heavy systems: RPG actors, inventory, dialogue, skills, quests.

```csharp
public abstract class ManagerBase<TInstance, TData, TDatabase> : IGameService
    where TData     : ScriptableObject
    where TDatabase : ScriptableObject
{
    protected TDatabase Database { get; private set; }
    protected Dictionary<string, TInstance> ActiveInstances { get; } = new();

    public virtual void Initialize() => LoadDatabase();
    public virtual void Shutdown()   => ActiveInstances.Clear();

    protected abstract TInstance CreateInstance(TData data);
    protected abstract void LoadDatabase();
}
```

Use when you have a database of definitions and a runtime collection of instances. Do not use it for one-off systems.

---

### 8. Object Pooling

Any system spawning/destroying GameObjects at runtime should use a pool.

```
Systems/Pooling/
  ├── PoolingManager.cs    ← IGameService, registered Phase 3
  ├── IPoolable.cs         ← Contract for pooled objects
  └── ObjectPool<T>.cs     ← Generic typed pool
```

Register in Bootstrapper Phase 3. Direct `Instantiate` in gameplay code is acceptable in Phase 1 exploration. Migrate to pooling in Phase 2 if the system causes visible allocation spikes.

---

## Documentation Layer

Documentation clarifies intent, models interactions, tracks decisions, and reduces confusion. It does not duplicate obvious code.

---

### Core Docs

|File|Purpose|Updated When|
|---|---|---|
|`GDD.md`|Vision, core loop, mechanics, out-of-scope guard|Design decisions|
|`ARCHITECTURE.md`|High-level system map, folder conventions|Structural changes|
|`EVENTS.md`|Event catalog: publisher, subscriber, payload|Every new GameEvent|
|`STATES.md`|State catalog: enter/exit conditions, events|Every new game state|
|`DECISIONS.md`|Architecture decision log (ADR format)|Non-obvious choices|
|`CONTEXT.md`|Session continuity: done, pending, known issues|End of session|

---

### DECISIONS.md — Architecture Decision Records

The most valuable doc for AI-assisted work and future-you. When you make a non-obvious architecture choice, log it here.

Minimal format:

```markdown
## [Date] — [Short title]

**Decision**: What was chosen.
**Context**: What problem existed. What constraints applied.
**Alternatives considered**: What else was evaluated and why it was rejected.
**Why this**: The actual reason.
```

Example:

```markdown
## 2025-06-01 — Generic EventBus over per-event statics

**Decision**: GameEventManager<T> generic bus instead of per-event static Action fields.
**Context**: Per-event statics scatter across 40+ files with no central clear.
Impossible to audit all subscriptions. Memory leaks from forgotten unsubs.
**Alternatives considered**: Per-event static events (simpler per-site),
Unity's built-in UnityEvent (Inspector-friendly but slow and verbose).
**Why this**: Single Clear() on scene unload. Single place to audit all event types.
EVENTS.md becomes the complete catalog. AI sessions benefit from one source of truth.
```

---

### CONTEXT.md — Session Continuity

Written at the end of every meaningful session. Answers the question: "what was happening and what comes next?"

```markdown
## Session — [Date]

**Completed**: What was finished.
**In progress**: What was started but not finished.
**Pending**: What is next.
**Known issues**: What is broken or fragile.
**Decisions made**: Any architectural choices (reference DECISIONS.md).
```

---

### Features/ — Per-Feature Docs

Lightweight. Only what is not obvious from reading the code.

```
Docs/Features/combat/
  ├── behavior.md    ← State diagram, event flow, gameplay loop description
  └── notes.md       ← Known issues, deferred ideas, why it works this way
```

Useful content:

- state diagrams (what states exist, transitions, conditions)
- event flow maps (what triggers what)
- gameplay loop descriptions (player action → system reaction → feedback)
- known problems
- intentional design constraints

Not useful: restating what the code already clearly says.

---

## AI Collaboration

AI works best when given intent, context, constraints, and behavioral expectations. It does not require a rigid formal specification pipeline to produce good output.

**Effective AI sessions look like**:

- describing the mechanic's behavior and purpose
- sharing the relevant state diagram or event flow sketch
- pointing to CONTEXT.md for current project state
- pointing to EVENTS.md and STATES.md for existing contracts
- discussing design options before committing to implementation

**Seed every AI session with**:

```
1. CONTEXT.md         → current state of the project and session
2. ARCHITECTURE.md    → system map and conventions
3. EVENTS.md          → existing event contracts
4. STATES.md          → existing state catalog
5. Feature behavior doc (if working on a specific feature)
```

AI does not need: fully planned task lists, mandatory test-first gates, or enterprise spec pipelines to be useful. It needs enough context to understand intent and constraints.

**Update after sessions**:

- CONTEXT.md with what was done and what is next
- EVENTS.md if new events were added
- STATES.md if new states were added
- DECISIONS.md if non-obvious choices were made

---

## Anti-Patterns

Extracted from real project failures. Mapped to the article each violates.

|Anti-Pattern|Violates|Consequence|
|---|---|---|
|`Manager.Instance` singleton chains|Article V|Untestable, hidden coupling|
|God class (400+ lines with mixed concerns)|Article VII|Breaks unrelated features, AI hallucinates scope|
|`FindObjectOfType`|Article V|Implicit, scene-order fragile|
|Logic in Views|Article IV / VI|Cannot reason about behavior without running Unity|
|Per-event static fields (`static event Action<X>`)|Article VI|No central clear, impossible to audit, memory leaks|
|Commented-out code left in project|Article I|AI inherits broken patterns, reads dead code as intent|
|`Old/` or `.TMP` folders in project|Article I|LLM works in stale or garbage context|
|Wrapping engine features that don't need wrapping|Article VIII|Indirection without value|
|Over-abstraction before requirements exist|Article VII|Architecture built for imaginary problems|
|Hardcoded magic values|Article I|Breaks on change, invisible to configuration|
|Runtime state stored in ScriptableObjects|Article IV|State bleeds between playtest sessions|
|Mocking real systems without reason|Article III|Tests pass, production breaks|
|Writing architecture before validating the mechanic is fun|Article II|Throws away work when direction changes|

---

## Quick Reference — Decision Heuristics

Before adding architecture:

```
Does this solve a real problem I have right now?
Does this improve iteration speed or safety?
Does this reduce confusion for me or an AI reading this later?
Will this still matter in 3 months?
```

If the answer is no — keep it simpler.

Before moving from Phase 1 to Phase 2:

```
Has this code been touched 3+ times?
Does another system depend on it?
Did a bug take more than 30 minutes to find?
```

If yes to any — stabilize it.

Before writing a test:

```
Would a silent failure in this system be expensive?
Is this logic reused in multiple places?
Did I just spend 30+ minutes debugging a regression?
```

If yes — write the test.

---

## Pattern Source Attribution

|Pattern|Origin|Article|
|---|---|---|
|ServiceLocator|`snake-prototype`|V|
|Typed Generic Event Bus|`snake-prototype` + `project_management_prototype`|VI|
|Async State Machine|`Prototype_RGP`|II|
|Data / Instance Split|`Prototype_RGP` + `3D_Learning_Prototype`|IV|
|Bootstrapper + Centralized Tick|`snake-prototype`|V + VII|
|Manager / View Separation|`snake-prototype`|IV + VI|
|Generic ManagerBase|`DatingSimEngine` / `VisualNovelEngine`|VII|
|Object Pooling|`Maze`|VII|
|Design-Guided Phases|v3.0 synthesis|IX|
|DECISIONS.md ADR format|New in v4.0|I|

---

# RPG Mechanics Synthesis — Portable Edition

This section synthesizes mechanics from the registry's reviewed RPG and adjacent game projects. It is designed to travel with this document: each recipe includes the rule, state, implementation shape, integration points, and limits. The code is a clean reference adaptation, not a claim that any single source project implemented it exactly.

The source projects disagree on progression cadence, inventory ownership, dialogue action ownership, and save completeness. Keep those choices explicit. This synthesis records alternatives; it does not decide which projects are worth keeping or which mechanic belongs in a future game.

## Progression: skills, actor levels, and perks

A skill owns its level and accumulated XP. Actions award XP to the relevant skill. One observed threshold is multiplier × max(0, level − 1)^1.95 + base offset. XP from use is use multiplier × action base XP + use base offset. Clamp XP to nonnegative, enforce the cap inside the leveling operation, and define whether a large award can grant several levels.

~~~csharp
public sealed class SkillProgress
{
    public int Level { get; private set; } = 1;
    public float Experience { get; private set; }

    public int AddExperience(float amount, float multiplier, float offset, int cap)
    {
        Experience += Math.Max(0f, amount);
        int gained = 0;
        while (Level < cap)
        {
            float need = multiplier *
                (float)Math.Pow(Math.Max(0, Level - 1), 1.95) + offset;
            if (need <= 0f || Experience < need) break;
            Experience -= need;
            Level++;
            gained++;
        }
        return gained;
    }
}
~~~

Actor progression is a separate design choice. Reviewed projects award actor XP after skill level-ups, derive character level from aggregate skill levels, or expose XP and manual LevelUp as separate calls. Decide whether actor XP is awarded per action or per skill level, whether excess XP carries forward, and whether each level grants a perk point. Do not silently reset surplus XP unless that is the intended rule.

**Observed source cautions:** 2DRPG and Project-X can award at most one skill level per update and do not enforce their declared cap in the leveling method. Project-X's startup threshold can be zero, causing an initial level-up at zero XP. These are source behaviors to verify, not defaults to copy.

## Combat, health, and effects

A small combat pipeline validates the attacker and target, resolves weapon data, calculates damage, applies health loss, updates statistics, then publishes damage, health, and death events. DatingSimEngine RPG 2026's MVP rule is max(1, weapon damage − max(0, defense)); its critical inputs are accepted but unused.

~~~csharp
public static int Damage(int weapon, int defense) =>
    Math.Max(1, weapon - Math.Max(0, defense));

public bool TryAttack(Combatant a, Combatant b, Weapon weapon)
{
    if (a == null || b == null || a.IsDead || b.IsDead) return false;
    int amount = Damage(weapon == null ? 1 : weapon.Damage, b.Defense);
    int previous = b.Health;
    b.Health = Math.Max(0, b.Health - amount);
    events.Publish(new DamageApplied(a.Id, b.Id, amount));
    events.Publish(new HealthChanged(b.Id, previous, b.Health));
    if (b.Health == 0) events.Publish(new ActorDied(b.Id, a.Id));
    return true;
}
~~~

Specify armor, resistance, critical hits, damage-over-time, turn order, death cleanup, and event ordering separately. The reviewed service publishes death but leaves combatant unregistering commented out. Its test source expects a 5-damage weapon against 3 defense to deal 2 and unarmed damage to deal 1; tests were not run.

Prototype RGP defines effect data with magnitude, duration, target stat, type, and stacking flag plus a runtime Apply contract. Duration ticking, stacking resolution, and removal were not verified. A usable effect system needs an active instance with remaining time and an explicit duplicate policy: refresh, extend, stack magnitude, or reject.

## Inventory, item instances, equipment, and capacity

Separate item definitions from runtime instances. Stackable items can group by definition ID; unique items need instance identity. Validate slot capacity and weight before changing inventory. Equipment ownership must be explicit: either transfer the item out of inventory or count it exactly once.

~~~csharp
public bool TryAdd(ItemInstance item)
{
    if (item == null || item.Quantity <= 0) return false;
    bool merges = item.IsStackable && stacks.ContainsKey(item.DefinitionId);
    float addedWeight = item.UnitWeight * item.Quantity;
    if (!merges && stacks.Count >= MaxSlots) return false;
    if (CurrentWeight + addedWeight > MaxWeight) return false;

    if (merges) stacks[item.DefinitionId].Quantity += item.Quantity;
    else stacks.Add(item.DefinitionId, item.Clone());

    CurrentWeight += addedWeight;
    events.Publish(new ItemAdded(OwnerId, item.DefinitionId, item.Quantity));
    return true;
}
~~~

For equipment, verify slot tags and ownership, transfer from inventory into one equipment slot, recalculate derived stats, then publish. On unequip, validate capacity before transferring it back. Prototype RGP has item tags, slot checks, stack/instance containers, a 30-item limit, and 50-unit weight limit, but its inspected equip path leaves items in base inventory while also counting equipped weight. Its save hooks are incomplete. DatingSimEngine's HasSpaceForItem checks stack room but not a free overall slot. Project-X restore merges into existing contents because its clear call is commented out.

## Movement, sprint, and stamina

Normalize directional input before applying speed so diagonal travel is not faster. Sprint permission and stamina use must belong to one coherent action.

~~~csharp
Vector2 direction = input.sqrMagnitude > 1f ? input.normalized : input;
bool sprinting = wantsSprint && stamina.Current > 0f;
float speed = baseSpeed * (sprinting ? sprintMultiplier : 1f);
position += new Vector3(direction.x, 0f, direction.y) * speed * deltaTime;
if (sprinting) stamina.Spend(staminaPerSecond * deltaTime);
~~~

DatingSimEngine's movement checks stamina to allow sprint speed but does not call its stamina service to drain it; another caller would have to enforce that cost. Its stamina event can report an incorrect previous value because it computes that value after clamping. Test the integration between movement and stamina, not just the individual services.

## Resource harvesting and regeneration

A resource node owns ID, type, current/max amount, and regeneration rate. Reject nonpositive harvest requests, clamp to available stock, publish the actual amount removed, and retain fractional regeneration across updates.

~~~csharp
public int Harvest(int requested)
{
    if (requested <= 0 || Current <= 0) return 0;
    int actual = Math.Min(requested, Current);
    Current -= actual;
    events.Publish(new ResourceHarvested(Id, Type, actual));
    return actual;
}

public void Regenerate(float rate, float dt)
{
    remainder += Math.Max(0f, rate) * Math.Max(0f, dt);
    int units = (int)remainder;
    if (units == 0) return;
    Current = Math.Min(Maximum, Current + units);
    remainder -= units;
}
~~~

The reviewed node accepts negative harvest amounts, which can increase stored resources above maximum. Per-frame integer truncation loses small regeneration rates. Treat both as bugs, not desired rules.

## Seeded generation and procedural content

Use one master seed and derive independent random streams for terrain, biome, resources, spawn, and structures. Run generation stages in a declared order. Independent streams prevent new random draws in one subsystem from changing every later system's output.

~~~csharp
public Random Stream(int masterSeed, string name)
{
    unchecked
    {
        int hash = 17;
        foreach (char ch in name) hash = hash * 31 + ch;
        return new Random(masterSeed ^ hash);
    }
}
~~~

DatingSimEngine RPG 2026 runs an ordered seed/terrain/biome/resource/spawn/structure pipeline with separate streams. Its seed step is called once before and again as the first pipeline step. 1DayGame uses a randomized Prim-style frontier maze, but reseeds Unity's global random stream. Prefer injected per-system sources. Signal Breacher's compatible chassis → delivery → payload → modifiers → stat variance pipeline is an adjacent procedural weapon pattern; it returns gameplay stats and visual recipe together.

## Factions, relationships, and moods

Disposition is directed by faction pair: runtime override, authored relationship table, then Neutral. Reputation can be clamped to -100..100 and mapped to relationship tiers. The reviewed 3D 2D World uses -50 for Hostile, +50 for Friendly, and bounty >= 1000 for Hostile. Its intermediate range does not reset an earlier disposition, so decide whether thresholds are sticky or reversible.

A companion loop can map interaction zone to affinity change, clamp the result, derive a mood tier, and select a response by zone and mood. Character Companion Game uses Neutral 0–19, Happy 20–39, Friendly 40–59, Affectionate 60–79, Love 80–100, plus a two-second reaction cooldown.

~~~csharp
affection = Math.Clamp(affection + changeByZone[zone], 0, 100);
Mood mood = affection switch
{
    < 20 => Mood.Neutral, < 40 => Mood.Happy, < 60 => Mood.Friendly,
    < 80 => Mood.Affectionate, _ => Mood.Love
};
Reaction reaction = reactions[(zone, mood)].Pick(random);
~~~

The companion source persists affection only. Do not assume all mood, reaction, dialogue, or social history survives restart.

## World time, NPC schedules, events, and dialogue

Use a single world clock as the time source. Neighborly Sim uses Morning, Noon, Afternoon, Evening, Night, and Midnight; schedules map actor and time stage to a location. Event context can include actor, location, time, and stats. Conditions gate actions, and nonrepeatable event IDs prevent replay.

~~~csharp
foreach (WorldEvent evt in events)
{
    if (!evt.Repeatable && tracker.HasTriggered(evt.Id)) continue;
    if (!conditions.AllMatch(evt.Conditions, context)) continue;
    actions.ExecuteAll(evt.Actions, context);
    tracker.MarkTriggered(evt.Id);
}
~~~

Define whether the event ID is recorded before or after actions. If an action can fail or cause reevaluation, execution needs an idempotent contract. Neighborly Sim keeps trigger IDs in memory only, so events can repeat after restart unless saved.

Dialogue is a graph: node entry actions run, visible choices pass conditions against flags/stats/time/location, and selecting a choice executes actions before moving to the next node. VisualNovelEngine keeps choices and actions together. Neighborly Sim keeps state-changing actions in its event system. Select one authoring contract. Pass stable IDs or filtered choice objects to the UI; the Neighborly Sim source indexes the original unfiltered list after filtering, which can select a different choice. VisualNovelEngine declares node conditions but its inspected display path filters choices only. Its dialogue snapshot is not wired into the primary save flow.

## Exploration and temporary perception

A perception ability can query nearby targets through a layer mask and reveal those implementing a capability interface. Each target owns its reveal duration.

~~~csharp
foreach (Collider2D hit in Physics2D.OverlapCircleAll(origin, radius, revealMask))
{
    if (hit.TryGetComponent(out IRevealable target))
        target.Reveal(revealDuration);
}
~~~

1DayGame emits an echo at the player position and defaults to a two-second reveal. This pattern can support scouting, traps, or tracking. Specify whether repeated hits refresh duration and what happens when a target leaves range. Its exposed player prefab is unused by maze start placement, an observed bug.

## Encounters, guard-break, reward, and unlock loops

Represent the encounter as explicit phases: Setup, ChooseAction, ResolveAction, OpponentAction, TurnEnd, Victory, Defeat, Reward. Centralize action costs and meter changes. A maximum shared meter may arm a guard-break that the next eligible action consumes. On victory, transfer encounter score to persistent currency before upgrades or form unlocks.

SmutCombatDemo implements this through Twine passages. Its mechanics include authored encounter phases, NPC action selection, player response modifiers, shared meter calculations, maximum frustration priming guard-break, satisfaction totals, and spending for upgrades/unlocks. The source contains passage-name mismatches; validate graph links. This blueprint records the abstract state machine only.

~~~csharp
public void AddMeter(Encounter state, int amount)
{
    state.Meter = Math.Clamp(state.Meter + amount, 0, state.MeterMaximum);
    if (state.Meter == state.MeterMaximum) state.GuardBreakArmed = true;
}
~~~

Signal Breacher's 28-node run skill tree gates rank spending by parent nodes, branch investment, rank cap, and available points. Keep eligibility checks pure and separate from spending. Run upgrades are distinct from permanent character perks.

## Persistence and save integration

A save system should register every participating runtime system, capture stable IDs and schema version, validate before restore, and report missing or incompatible payloads. A service existing in source does not prove gameplay state is saved.

~~~csharp
public interface ISaveable
{
    string SaveKey { get; }
    string CaptureJson();
    bool RestoreJson(string json, int sourceVersion);
}

public sealed record SaveEnvelope(
    string GameId, int SchemaVersion, int Seed,
    Dictionary<string, string> Systems);
~~~

DatingSimEngine has a per-system ISaveable service, but its reviewed runtime registers only a test runner; its GameState DTO is not referenced by runtime logic found. 2DRPG declares multiple save lists but populates/restores actors only. Project-X omits NPC/scene fields and its inventory restore merges. VisualNovelEngine does not wire its dialogue snapshot into the primary save. Signal Breacher's separate save pattern uses canonical payload, checksum, identity, schema version, sanitization, and v1 migration. Test a full save → restart → restore round trip for every system.

## Source coverage map

|Mechanic family|Bundled source-grounded evidence|
|---|---|
|Skill XP curves, skill-to-actor XP, perk points|2DRPG; Project-X; 3D Learning; 3D 2D World|
|Actor/stat/container foundations, equipment, effects|2D_RPG-master; Prototype RGP|
|Combat and health|DatingSimEngine RPG 2026; SmutCombatDemo|
|Movement, stamina, harvesting, seeded world generation|DatingSimEngine RPG 2026|
|Faction disposition, reputation, bounty|3D 2D World|
|Relationship tiers, mood, reaction cooldown|Character Companion Game|
|Conditional dialogue, narrative actions, flags and time|VisualNovelEngine; Neighborly Sim|
|NPC schedules and one-shot social events|Neighborly Sim|
|Maze generation and temporary perception|1DayGame|
|Run skill tree, procedural weapons, deterministic simulation, versioned saves|Signal Breacher|

The code examples here are self-contained reference adaptations. The linked project notes in the sibling knowledge-base provide exact source excerpts and additional caveats, but the LLM can understand the recipes without opening the original development folders.

## Replicating one mechanic with an LLM

Provide this document and the relevant project note. Ask the model to state inputs, owned state, transition rules, outputs, edge cases, and integration points; distinguish source-observed behavior from this clean adaptation; preserve balancing values only when requested; implement the domain rule before UI and engine wiring; and list assumptions and differences for human review.
