# Project Audit & AI-Readiness Roadmap: Project-X

## 1. Project Overview
**Project-X** is a Unity 2D project utilizing the Universal Render Pipeline (URP). It appears to be an RPG or Action-Adventure game with systems for Actors, Skills, Inventory, Attributes, and Stats.

### Tech Stack
- **Engine**: Unity 2022.3+ (extrapolated from URP 2D templates).
- **Architecture**: Singleton-heavy Managers (GameManager, UIManager, etc.).
- **Input**: Unity Input System (Action-based).
- **Persistence**: JsonUtility to local FileStream.
- **Tools**: Odin Inspector, Behavior Designer, InteiMap Pro (referenced in Assets).

---

## 2. Current Architectural Audit

### 🛠️ Strengths
- **Granular Components**: Scripts are highly modular (e.g., `ActorMovement`, `ActorInventory`, `ActorStats`). This is excellent for AI understanding as each file has a single responsibility.
- **Logic Separation**: Actors are separated from Managers.
- **Utility Support**: Existence of `ObjectPoolManager` shows attention to performance.

### ⚠️ Technical Debt & Bottlenecks
- **Singleton Bloat**: Most Managers use the `public static Instance` pattern. This creates tight coupling and makes unit testing nearly impossible.
- **Hardcoded Paths**: [GameManager.cs](file:///d:/Development/Game%20Development/Project-X/Assets/Scripts/GameManagers/GameManager.cs) contains hardcoded Windows file paths (`C:/Users/Jostin/...`), which will break on any other machine or OS.
- **Mixed Concerns**: [GameManager](file:///d:/Development/Game%20Development/Project-X/Assets/Scripts/GameManagers/GameManager.cs#15-219) is responsible for Scene Loading, Game State, AND the detailed extraction of Actor data for saving. 
- **Direct Event Dependencies**: [PlayerInputComponent](file:///d:/Development/Game%20Development/Project-X/Assets/Scripts/Components/ActorInput/PlayerInputComponent.cs#7-54) uses static events that other managers subscribe to directly. This is a "global state" pattern that becomes hard to manage as the project grows.
- **Empty Core**: `Assets/Scripts/Core` is empty, indicating a lack of foundational interfaces or abstract systems.

---

## 3. AI-Readiness Assessment
"AI-Ready" means an environment where an LLM can understand the project's "Governance" and "Abstractions" without having to read every single line of code. Currently, the project is **not AI-ready**.

### Missing AI Infrastructure:
1. **Governance (`governance.md`)**: No document defining "How we write code here" (naming conventions, patterns, preferred tools).
2. **Agent Context (`agent.md`)**: No entry point for an AI agent to understand its role and the project's high-level goals.
3. **Skill Definitions (`skills.md`)**: No documented workflows for common tasks (e.g., "How to add a new Actor Attribute").
4. **Task Tracking (`tasks.md`)**: No active log of what needs to be done.

---

## 4. Modernization Roadmap (Draft)

### Phase 1: Foundation & Debt Clearance (Immediate)
- [ ] **Fix Hardcoded Paths**: Move save paths to `Application.persistentDataPath`.
- [ ] **Clean GameManager**: Extract Save/Load logic into a dedicated `SaveSystem` service.
- [ ] **Establish AI Environment**: Create `.agent/` directory with `governance.md`, `agent.md`, and `tasks.md`.

### Phase 2: Structural Refactoring (The "Pro" Setup)
- [ ] **Service Locator Implementation**: Replace `Manager.Instance` with a `ServiceLocator` to decouple managers.
- [ ] **Event Bus System**: Implement a typed Event Bus to replace static C# events.
- [ ] **Interface-First Design**: Define `IActor`, `IInventory`, etc., to allow AI to reason about capabilities rather than implementation.

### Phase 3: Data-Driven Evolution
- [ ] **ScriptableObject Registries**: Move hardcoded IDs and constant data into ScriptableObjects for better Odin Inspector integration.
- [ ] **Speckit Integration**: (Optional) Use documentation-as-code to keep the GDD and Code in sync.

---

## 5. Next Steps
Would you like me to start by **setting up the AI Governance files** (agent.md, tasks.md) so we can track the audit goals, or should I first **fix the hardcoded paths and GameManager bloat**?
