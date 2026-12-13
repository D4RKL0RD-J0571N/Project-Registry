# Unity Game Template — Architecture Blueprint
**Version**: 2.0 | **Based on**: Full Portfolio Audit (14 projects) + Spec-Driven Development  
**Gold Standard Reference**: `snake-prototype` + `Prototype_RGP` + `Maze`  
**Methodology**: Spec-Driven Development (SDD) with SpecKit

---

## 🧬 Design Philosophy

> "Specifications are the source of truth. Code is their expression.  
> Explicit over Implicit. Services over Singletons. Events over Direct Calls. Data over Hardcode."

This template is the synthesis of every architectural lesson extracted from the full portfolio audit, unified under **Spec-Driven Development**. Under SDD, the specification is not scaffolding — it is the permanent primary artifact. Every system, every manager, every event in this project exists because a spec required it. Code is regenerated from specs. Specs never fall behind code.

This makes the project **AI-Ready from Day 1**: any LLM reads the specs and governance layer, understands intent, and executes without hallucinating structure.

---

## ⚡ SDD Workflow for This Project

Every new feature follows this exact sequence — no exceptions:

```
1. /speckit.constitution  → Establish or update project principles (once per project, evolves over time)
2. /speckit.specify       → Define WHAT and WHY. No tech stack. No implementation details.
3. /speckit.plan          → Define HOW. Architecture choices, rationale, phase gates.
4. /speckit.tasks         → Break the plan into atomic, AI-executable tasks.
5. /speckit.implement     → Execute. Code is generated from spec, not before it.
```

**The inversion**: You do not write code and then document it. You write the spec, and the code is its output. If code needs to change, the spec changes first.

### SDD Command Reference

| Command                 | Input                          | Output                                          | When                                    |
| ----------------------- | ------------------------------ | ----------------------------------------------- | --------------------------------------- |
| `/speckit.constitution` | Project principles             | `constitution.md`                               | Project start + on architecture changes |
| `/speckit.specify`      | Feature description (WHAT/WHY) | `specs/[N]-[feature]/spec.md`                   | Start of every feature                  |
| `/speckit.plan`         | Tech choices + rationale       | `specs/[N]-[feature]/plan.md` + supporting docs | After spec is approved                  |
| `/speckit.tasks`        | `plan.md` + design docs        | `specs/[N]-[feature]/tasks.md`                  | After plan is approved                  |
| `/speckit.implement`    | `tasks.md`                     | Working code, green tests                       | After tasks are reviewed                |

---

## 🏛️ Constitutional Articles

These nine articles govern every implementation generated from a spec. They are immutable. Every AI agent working on this project must read and follow them. They are enforced through Phase Gates in every implementation plan.

### Article I — Spec-First Imperative
**No code exists without a spec that requires it.**  
Every system, class, and method traces back to an acceptance criterion in a `spec.md`. If you cannot point to the spec that requires a piece of code, that code should not exist.

### Article II — Library-First Design
**Every feature begins as a standalone, independently-testable module.**  
No feature is implemented directly inside application infrastructure. Domain systems are pure C# libraries with zero Unity dependency. Unity is Infrastructure — it calls the domain, not the other way around.

### Article III — Test-First Imperative (NON-NEGOTIABLE)
**No implementation code is written before tests are written, reviewed, and confirmed to FAIL.**

```
Red      → Tests written from spec acceptance criteria. Confirmed failing.
Green    → Minimum implementation to pass tests. Nothing more.
Refactor → Clean up. Tests stay green.
```

SpecKit specs in `Tests/EditMode/` are the executable form of acceptance criteria. Every spec generates at least one failing test before a single line of game logic is written.

### Article IV — Domain Purity
**`Domain/` contains zero Unity imports. Zero.**  
`UnityEngine`, `MonoBehaviour`, `GameObject` — none of these appear in `Domain/`. Domain is pure C#. This is what makes it testable in EditMode without a running Unity instance. Infrastructure (Views, Adapters) depends on Domain. Domain never depends on Infrastructure.

### Article V — Service Registration
**All runtime systems are registered via `ServiceLocator`. No exceptions.**  
No `FindObjectOfType`. No `Manager.Instance`. No static fields holding system references. If a system needs another system, it calls `ServiceLocator.Get<T>()`. This is non-negotiable.

### Article VI — Event-Driven Communication
**Systems communicate via `GameEventManager`. Never via direct method calls.**  
When System A needs to tell System B something happened, it publishes a `GameEvent`. System B subscribes. System A has zero knowledge of System B. This is how the portfolio's best projects achieve clean separation.

### Article VII — Simplicity Gate
**Start with the minimum. Add complexity only when a spec requires it.**  
- Maximum 3 systems for initial implementation of any feature
- No future-proofing ("we might need this later" is forbidden)
- No abstraction without a second concrete use case to justify it
- Functions under 50 lines. Split if longer.

### Article VIII — Anti-Abstraction Gate
**Use framework features directly. Do not wrap what does not need wrapping.**  
Unity has a physics engine — use it directly in Infrastructure. C# has collections — use them directly in Domain. Every wrapper layer must justify its existence against a spec requirement.

	### Article IX — Integration-First Testing
	**Tests use real systems, not mocks, wherever possible.**  
	- EditMode tests: pure Domain logic, no mocks needed (it is pure C#)
	- PlayMode tests: real scene loading, real service registration, real event flow
	- Mocks are permitted only for external dependencies (network, file system)
	- Contract tests are mandatory before implementation of any service boundary

---

## 📁 Canonical Folder Structure

```
Assets/
├── Scripts/
│   ├── Core/                      ← Foundation. Never modified per-game.
│   │   ├── ServiceLocator.cs
│   │   ├── GameEventManager.cs
│   │   ├── GameBootstrapper.cs
│   │   ├── IGameService.cs
│   │   └── ITickable.cs
│   │
│   ├── Domain/                    ← Pure C#. Zero Unity imports. (Article IV)
│   │   ├── Entities/              ← EntityData (SO blueprint) + EntityInstance (runtime)
│   │   ├── StateMachine/          ← IGameState, IAsyncGameState, GameStateMachine
│   │   ├── Attributes/            ← AttributeCollection, Attribute<T>
│   │   └── Events/                ← All GameEvent subclasses defined here
│   │
│   ├── Systems/                   ← Modular IGameService implementations. (Article II)
│   │   ├── Input/
│   │   ├── Audio/
│   │   ├── UI/
│   │   ├── Pooling/
│   │   ├── Save/
│   │   └── [GameSpecific]/        ← e.g. Combat/, Detection/, LevelGen/
│   │
│   ├── Infrastructure/            ← Unity-dependent wiring only. (Article IV)
│   │   ├── Views/                 ← MonoBehaviours that render Domain state
│   │   └── Adapters/              ← Input adapters, Physics result bridges
│   │
│   └── Editor/                    ← Custom Unity Editor tools only
│
├── Data/                          ← All ScriptableObjects
│   ├── Config/                    ← Per-system configuration SOs
│   ├── Databases/                 ← Registries (ItemDatabase, ActorDatabase)
│   └── Instances/                 ← Specific game content instances
│
├── Tests/
│   ├── EditMode/                  ← SpecKit specs + Domain unit tests (Article III)
│   │   └── specs/                 ← Mirrors Docs/specs/ structure
│   └── PlayMode/                  ← Integration + gameplay tests (Article IX)
│
└── Docs/                          ← The Specification Layer (source of truth)
    ├── constitution.md            ← The nine articles. Immutable principles.
    ├── GDD.md                     ← Vision, mechanics, out-of-scope guard
    ├── AGENTS.md                  ← AI skill definitions
    ├── STATES.md                  ← State catalog with enter/exit conditions
    ├── EVENTS.md                  ← Event catalog: publisher, subscriber, payload
    ├── CONTEXT_SNAPSHOT.md        ← End-of-session continuity record
    ├── DEVELOPMENT_PROMPT.md      ← Master context-seeding prompt
    ├── CHANGELOG.md               ← AI updates after every completed task
    └── specs/                     ← One folder per feature (generated by SpecKit)
        └── [NNN]-[feature-name]/
            ├── spec.md            ← WHAT + WHY. Acceptance criteria.
            ├── plan.md            ← HOW. Architecture, rationale, phase gates.
            ├── tasks.md           ← Atomic task list with [P] parallelization markers.
            ├── data-model.md      ← Entity/SO definitions
            ├── research.md        ← Technical investigation notes
            ├── contracts/         ← Service boundaries, event contracts
            └── quickstart.md      ← Key validation scenarios
```

---

## 🏗️ Core Pattern Stack

### 1. Service Locator ← `snake-prototype` (Gold Standard)
The single source of dependency resolution. Enforces Article V.

```csharp
// IGameService.cs — Every service must implement this
public interface IGameService
{
    void Initialize();
    void Shutdown();
}

// ServiceLocator.cs
public static class ServiceLocator
{
    private static readonly Dictionary<Type, IGameService> _services = new();

    public static void Register<T>(T service) where T : IGameService
    {
        var type = typeof(T);
        if (_services.ContainsKey(type))
        {
            Debug.LogWarning($"Service {type.Name} already registered. Overwriting.");
            _services[type].Shutdown();
        }
        _services[type] = service;
        service.Initialize();
    }

    public static T Get<T>() where T : class, IGameService
    {
        if (_services.TryGetValue(typeof(T), out var service)) return service as T;
        Debug.LogError($"Service {typeof(T).Name} not found!");
        return null;
    }

    public static void ShutdownAll()
    {
        foreach (var service in _services.Values) service.Shutdown();
        _services.Clear();
    }
}
```

**Spec Gate**: A spec that introduces a new system MUST include a registration step in its `plan.md` under the correct Bootstrapper phase. No spec approves a system that bypasses the ServiceLocator.

---

### 2. Typed Event Bus ← `snake-prototype` + `project_management_prototype`
Enforces Article VI. The complete input-to-response chain:

```
Raw Input → InputAdapter → Domain Event → System Handler → Response Event
```

```csharp
public abstract class GameEvent { }

public static class GameEventManager
{
    public static void AddListener<T>(Action<T> listener) where T : GameEvent { ... }
    public static void RemoveListener<T>(Action<T> listener) where T : GameEvent { ... }
    public static void Publish(GameEvent gameEvent) { ... }
    public static void Clear() { ... }
}
```

**Spec Gate**: Every new `GameEvent` must be catalogued in `Docs/EVENTS.md` as part of its feature spec. The `plan.md` must document publisher and all known subscribers. Adding an event without updating EVENTS.md fails the documentation quality gate.

---

### 3. Async State Machine ← `Prototype_RGP` (Best-in-Portfolio)
The most architecturally complete pattern in the full portfolio. Each state is a standalone module (Article II) with async enter/exit for clean transition handling.

```csharp
// IGameState.cs — Lives in Domain/StateMachine/
public interface IGameState
{
    Task OnEnterAsync();
    Task OnExitAsync();
    void OnTick(float deltaTime);
}

// GameStateMachine.cs — Registered in Bootstrapper Phase 1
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

**Standard states per game**: `BootState`, `MainMenuState`, `GameplayState`, `PauseState`, `GameOverState`  
**Spec Gate**: Each game state must have its own entry in `Docs/STATES.md` with enter conditions, exit conditions, and which events it publishes/consumes. No state is implemented without this doc entry.

---

### 4. Data / Instance Separation ← `Prototype_RGP` + `3D_Learning_Prototype`
All game content is defined as ScriptableObjects (blueprints). Runtime objects are pure C# instances that hold live state. Enforces Articles IV and VIII.

```csharp
// EntityData.cs — ScriptableObject. Lives in Data/. Never holds runtime state.
[CreateAssetMenu(menuName = "Game/EntityData")]
public class EntityData : ScriptableObject, IIdentifiable
{
    public string Id;
    public string DisplayName;
    // Configuration only — never runtime state
}

// EntityInstance.cs — Pure C#. Lives in Domain/Entities/. Fully SpecKit-testable.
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

**Spec Gate**: The `data-model.md` for any feature involving game entities must define the SO blueprint shape and the runtime instance shape separately. Mixing them fails the Phase -1 gate.

---

### 5. Centralized Bootstrapper ← `snake-prototype`
Single entry point. Explicit initialization phases. No scene order magic. Enforces Articles V and VII.

```csharp
[DefaultExecutionOrder(-100)]
public class GameBootstrapper : MonoBehaviour
{
    private void Awake()
    {
        if (Instance != null) { Destroy(gameObject); return; }
        Instance = this;
        DontDestroyOnLoad(gameObject);
        InitializeServices();
    }

    private void InitializeServices()
    {
        GameEventManager.Clear();

        // ── Phase 1: Core Logic ──────────────────────────────────
        ServiceLocator.Register(new GameStateMachine());
        ServiceLocator.Register(new InputManager());

        // ── Phase 2: Domain Systems ──────────────────────────────
        // [game-specific domain managers registered here]

        // ── Phase 3: World / Gameplay ────────────────────────────
        // [world systems, pooling, level management registered here]

        // ── Phase 4: Presentation — ALWAYS LAST ─────────────────
        ServiceLocator.Register(new AudioManager(...));
        ServiceLocator.Register(new UIManager(...));
    }

    private void Update()
    {
        // Centralized tick. Services do NOT manage their own Update().
        ServiceLocator.Get<GameStateMachine>()?.Tick(Time.deltaTime);
        ServiceLocator.Get<InputManager>()?.Tick();
    }
}
```

**Rule**: Presentation always Phase 4. Core always Phase 1. A new system's phase is declared in its `plan.md` before any code is written.

---

### 6. Manager / View Separation ← `snake-prototype`
Enforces Articles II and IV simultaneously. The boundary that makes Domain testable.

```
[Manager]  pure C#, IGameService — owns logic, state, rules. Tested in EditMode via SpecKit.
[View]     MonoBehaviour         — reads manager state, renders it. Never owns logic.
```

Views call no business logic. Managers hold no GameObjects. If a test requires launching a Unity scene, the logic is in the wrong layer.

---

### 7. Generic Manager Base ← `DatingSimEngine` / `VisualNovelEngine`
For content-heavy features (RPG, VN, Inventory, Dialogue). Reduces boilerplate. Enforces Article VII.  
**Note**: This was commented-out in DatingSimEngine — it is restored and active here.

```csharp
// ManagerBase.cs — Lives in Core/. Active and enforced.
public abstract class ManagerBase<TInstance, TData, TDatabase> : IGameService
    where TData    : ScriptableObject
    where TDatabase: ScriptableObject
{
    protected TDatabase Database { get; private set; }
    protected Dictionary<string, TInstance> ActiveInstances { get; } = new();

    public virtual void Initialize() => LoadDatabase();
    public virtual void Shutdown()   => ActiveInstances.Clear();

    protected abstract TInstance CreateInstance(TData data);
    protected abstract void LoadDatabase();
}
```

**Use when**: Actor system, Inventory, Skill trees, Dialogue, Schedules, Quest systems.

---

### 8. Object Pooling ← `Maze` (Most Production-Ready in Portfolio)
Any system that spawns/destroys GameObjects at runtime MUST use the pool. Enforces Article VII (no repeated allocation = simplicity at runtime).

```
Systems/Pooling/
  ├── PoolingManager.cs    ← IGameService. Registered in Bootstrapper Phase 3.
  ├── IPoolable.cs         ← Contract for pooled objects
  └── ObjectPool<T>.cs     ← Generic typed pool
```

**Spec Gate**: Any spec that involves runtime GameObject instantiation must include pooling strategy in `plan.md`. "Direct Instantiate" requires documented justification.

---

## 📐 Assembly Definition Layout

Strict `.asmdef` boundaries enforce Article IV and narrow the AI's search space per module.

```
[ProjectName].Core.asmdef            ← ServiceLocator, EventBus, Interfaces only
[ProjectName].Domain.asmdef          ← Pure C# logic. References Core only.
[ProjectName].Systems.asmdef         ← IGameService implementations. References Domain + Core.
[ProjectName].Infrastructure.asmdef  ← Unity Views + Adapters. References all above.
[ProjectName].Tests.EditMode.asmdef  ← References Domain only. SpecKit specs live here.
[ProjectName].Tests.PlayMode.asmdef  ← References all assemblies.
```

The Domain assembly has no reference to UnityEngine in its `.asmdef`. If Domain accidentally imports it, the project fails to compile. This is the Article IV mechanical enforcement.

---

## 📚 Specification Layer — Docs/

Under SDD, `/Docs` is the **source of truth**, not supplementary documentation. These files are never optional stubs — they are the project.

### Core Governance Files

| File | Purpose | Updated When |
|------|---------|-------------|
| `constitution.md` | Nine articles. Immutable. | Architecture changes only, with rationale |
| `GDD.md` | Vision, core loop, mechanics, out-of-scope list | Design decisions |
| `AGENTS.md` | AI skill definitions and role selection | New skills added |
| `STATES.md` | Full state catalog: enter/exit/events | Every new game state |
| `EVENTS.md` | Event catalog: publisher, subscriber, payload shape | Every new GameEvent |
| `DEVELOPMENT_PROMPT.md` | Master context-seeding prompt for LLM sessions | Project milestones |
| `CHANGELOG.md` | Chronological change record | After every completed task |
| `CONTEXT_SNAPSHOT.md` | Session state: done, pending, known issues | End of every session |

### Feature Spec Structure (generated by SpecKit)

```
Docs/specs/001-player-movement/
  ├── spec.md        ← WHAT + WHY. User stories. Acceptance criteria. No tech stack.
  ├── plan.md        ← HOW. Architecture. Phase gates. Technology rationale.
  ├── tasks.md       ← Atomic tasks. [P] marks parallelizable work.
  ├── data-model.md  ← EntityData SO fields. EntityInstance runtime fields. Separate.
  ├── contracts/     ← Service boundaries. Event payload shapes. Interface definitions.
  ├── research.md    ← Library comparisons, performance benchmarks, constraint notes.
  └── quickstart.md  ← Key validation scenarios for manual + automated verification.
```

The `spec.md` acceptance criteria and the SpecKit tests in `Tests/EditMode/` are the same thing — one is human-readable, the other is executable. They are written together, before any implementation.

---

## 🤖 AI Collaboration Protocol

### Session Start (Every Session)
```
1. Read DEVELOPMENT_PROMPT.md   → Full project context
2. Read CONTEXT_SNAPSHOT.md     → What was pending from last session
3. Read active spec tasks.md    → What to work on now
4. Read constitution.md         → Confirm all nine articles before writing code
```

### Before Writing Any Code — Pre-Implementation Gates

```
□ Spec-First Gate (Article I)
  → Does a spec.md exist for this feature? If no: /speckit.specify first.

□ Test-First Gate (Article III)
  → Are there failing SpecKit tests for this acceptance criterion? If no: write them first.

□ Simplicity Gate (Article VII)
  → Does this require more than 3 systems? Document justification in plan.md.

□ Anti-Abstraction Gate (Article VIII)
  → Does every abstraction layer have 2+ concrete use cases? If no: remove it.

□ Domain Purity Gate (Article IV)
  → Will this code import UnityEngine? If yes: it belongs in Infrastructure, not Domain.

□ Service Registration Gate (Article V)
  → Is this a new runtime system? It must be registered in Bootstrapper. Which phase?

□ Integration-First Gate (Article IX)
  → Are contracts defined before implementation? Is there a contract test?
```

### After Completing Work
```
□ All SpecKit tests green
□ CHANGELOG.md updated
□ EVENTS.md updated if new events were added
□ STATES.md updated if new states were added
□ CONTEXT_SNAPSHOT.md written with session summary
```

### The 10 Laws (Embedded in Every AI Session Context)

1. **No spec = no code** — if it is not in a spec, do not build it
2. **Never `FindObjectOfType`** — use `ServiceLocator.Get<T>()`
3. **Never `Manager.Instance`** — no singletons
4. **Never logic in Views** — Views render, Managers decide
5. **Never hardcode values** — all config in ScriptableObjects
6. **Never import UnityEngine in Domain/** — pure C# only
7. **Always register services in Bootstrapper** — in the correct phase
8. **Always update EVENTS.md** when a new GameEvent is added
9. **Always write failing tests before implementation**
10. **Functions under 50 lines** — split if longer

---

## 🚀 New Project Initialization Sequence

```
PHASE 0 — Setup
  □ Install SpecKit:
      uv tool install specify-cli --from git+https://github.com/github/spec-kit.git
  □ specify init . --ai claude
  □ specify check
  □ Copy Core/ verbatim (ServiceLocator, EventBus, Bootstrapper skeleton, IGameService)
  □ Copy .asmdef structure with correct namespace for new project
  □ Create Docs/ structure with stub files for all governance docs

PHASE 1 — Specification Foundation (before any code)
  □ /speckit.constitution
      → Adapt the nine articles to this game's specific context
      → Output: Docs/constitution.md
  □ Write Docs/GDD.md
      → 1 page minimum. Vision, core loop, out-of-scope list. Mandatory before Phase 2.
  □ Seed Docs/STATES.md with initial state stubs (Boot, MainMenu, Gameplay, GameOver)
  □ Seed Docs/DEVELOPMENT_PROMPT.md with project overview

PHASE 2 — First Feature Loop (repeat for every feature)
  □ /speckit.specify [feature description — WHAT and WHY only]
      → Output: Docs/specs/001-[feature]/spec.md
  □ Review spec.md — resolve all [NEEDS CLARIFICATION] markers before proceeding
  □ /speckit.plan [architecture choice and tech rationale]
      → Output: plan.md, data-model.md, contracts/, research.md, quickstart.md
  □ Review plan.md — verify all Phase Gates pass
  □ /speckit.tasks
      → Output: tasks.md with [P] parallelization markers
  □ Write failing SpecKit tests from acceptance criteria   ← RED (Article III)
  □ /speckit.implement                                     ← GREEN
  □ Refactor                                               ← REFACTOR
  □ Update CHANGELOG.md, EVENTS.md, STATES.md as needed
  □ Write CONTEXT_SNAPSHOT.md

PHASE 3 — Expansion
  □ Every new feature repeats Phase 2 loop without exception
```

---

## 🔑 Source Attribution

| Pattern | Origin | Constitutional Article |
|---------|--------|----------------------|
| ServiceLocator | `snake-prototype` | Article V |
| Typed Event Bus | `snake-prototype` + `project_management_prototype` | Article VI |
| Input → Event Adapter | `project_management_prototype` | Article VI |
| Async State Machine | `Prototype_RGP` | Article II |
| Data / Instance Split | `Prototype_RGP` + `3D_Learning_Prototype` | Articles IV + VIII |
| Bootstrapper + Tick | `snake-prototype` | Articles V + VII |
| Manager / View Separation | `snake-prototype` | Articles II + IV |
| Generic ManagerBase | `DatingSimEngine` / `VisualNovelEngine` | Article VII |
| Object Pooling | `Maze` | Article VII |
| Assembly Modularization | `Prototype_RGP` | Article IV |
| Procedural Gen (decoupled) | `Maze` | Article II |
| AI Governance Layer | `snake-prototype` (`.agent/rules/`) | Article I |

---

## ⚠️ Anti-Patterns — Never Repeat

Extracted from audit failures across all 14 projects, mapped to the article each violates.

| Anti-Pattern | Seen In | Violates | Consequence |
|---|---|---|---|
| Singleton `Manager.Instance` | `2DRPG`, `Project-X`, `Horror` | Article V | Untestable, hidden coupling |
| God Class (400+ lines) | `Horror` PlayerCharacterController | Article VII | AI breaks unrelated features |
| Hardcoded file paths | `Project-X` GameManager | Article I | Breaks on any machine |
| `FindObjectOfType` | `MazePrototype`, `1DayGame` | Article V | Implicit, scene-order fragile |
| Logic in Views | `Horror`, `2DRPG` | Articles II + IV | Cannot test without running Unity |
| Commented-out base classes | `DatingSimEngine` ManagerBase | Article I | AI inherits broken patterns |
| `Old/` folders in project | `Maze` | Article I | AI works in stale code |
| `.TMP` file pollution | `2DRPG` | Article I | LLM reads garbage as context |
| No governance docs | All early projects | Article I | LLM hallucinates architecture |
| Static direct C# events | `1DayGame`, `MazePrototype` | Article VI | Bypasses EventBus, creates coupling |
| Writing code before spec | Universal early pattern | Article I | Spec never catches up to code |
| Mocking real systems without reason | Universal | Article IX | Tests pass, production breaks |
| Over-abstraction upfront | `3D_Learning_Prototype` | Article VIII | Complexity without a requirement |
| Skipping RED phase | Universal | Article III | Tests written to match code, not spec |
