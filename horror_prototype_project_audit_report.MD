# Project Audit: Horror Prototype

## 1. Project Overview
*   **Name**: Horror Prototype
*   **Genre**: FPS / Horror
*   **Unity Version**: 6000.1.3f1 (Unity 6)
*   **State**: Prototype / Mid-Development (abandoned/old codebase)

## 2. Technical Stack
*   **Rendering**: Universal Render Pipeline (URP)
*   **Input**: New Input System ([InputSystem_Actions.inputactions](file:///d:/Development/Game%20Development/Horror%20Prototype/Assets/InputSystem_Actions.inputactions))
*   **UI**: uGUI with TextMeshPro
*   **Physics**: standard 3D Physics
*   **AI**: Unity Navigation package (`com.unity.ai.navigation`)
*   **Logic**: C# (Monolithic and Modular mixed)

## 3. Architecture Deep-Dive

### 3.1 Core Systems & Managers
The project uses a standard "Manager" pattern, but with a decoupled event-driven twist:
*   **[EventManager](file:///d:/Development/Game%20Development/Horror%20Prototype/Assets/Scripts/Game/Managers/EventManager.cs#16-93)**: A static, generic-based event bus for broadcasting [GameEvent](file:///d:/Development/Game%20Development/Horror%20Prototype/Assets/Scripts/Game/Managers/EventManager.cs#9-12) types. This is a strong point for modularity.
*   **[GameFlowManager](file:///d:/Development/Game%20Development/Horror%20Prototype/Assets/Scripts/Game/Managers/GameFlowManager.cs#9-149)**: Handles win/lose transitions, scene loading, and end-game UI/audio.
*   **`ActorsManager`**: Tracks actors (player, enemies) in the scene.
*   **`ObjectiveManager`**: Manages quest-like objectives.

### 3.2 AI System
The AI is more modular than many prototypes:
*   **`DetectionModule`**: Handles vision and detection logic.
*   **`NavigationModule`**: Wraps NavMesh logic.
*   **`EnemyController`**: Base class or core logic for enemies.
*   **Specific Behaviors**: `EnemyMobile` and `EnemyTurret` implement distinct behaviors.

### 3.3 Gameplay Mechanics
*   **Player Controller**: A single large class ([PlayerCharacterController](file:///d:/Development/Game%20Development/Horror%20Prototype/Assets/Scripts/GamePlay/PlayerCharacterController.cs#11-481)) handling movement, rotation, physics, and state.
*   **Weapon System**: Controller-based, with separate manager for inventory and effects handlers (`ChargedWeaponEffectsHandler`).
*   **Shared Systems**: `Health`, `Damageable`, [Objective](file:///d:/Development/Game%20Development/Horror%20Prototype/Assets/Scripts/Game/Managers/GameFlowManager.cs#76-80) are shared across actors.

## 4. Architectural Patterns Found
*   **Event Bus**: Used extensively for decoupling.
*   **Static Managers**: Several systems are accessed via static instances or static classes.
*   **Composition**: Some use of modular components (AI modules).

## 5. Improvement Areas (Alignment with Jostin's Style)

### 5.1 Missing Data-Driven Design
*   **ScriptableObjects**: Notably absent. Configuration (speeds, health, weapon stats) is primarily serialized within Monobehaviours.
*   **Registries**: No centralized registry for assets or types.

### 5.2 Modularity & Decoupling
*   **God Classes**: [PlayerCharacterController](file:///d:/Development/Game%20Development/Horror%20Prototype/Assets/Scripts/GamePlay/PlayerCharacterController.cs#11-481) and `PlayerWeaponsManager` are too large (400+ lines). These should be split into smaller, focused behaviors (e.g., `PlayerMovement`, `PlayerGroundCheck`, `PlayerStanceManager`).
*   **Service Locator**: Lacks a formal `ServiceLocator` for service discovery beyond `FindFirstObjectByType`.

### 5.3 "AI-Readiness" Gaps
*   **Documentation**: Zero project-level documentation (`README`, `GOVERNANCE`).
*   **Orchestration**: No `agents.md` or `tasks.md` to help an LLM understand the workflow.
*   **Explicit Logic**: Some logic is buried in long methods; needs more explicit state management or modular sub-systems.

## 6. Recommendations for Modernization
1.  **Refactor to ScriptableObjects**: Move all configuration data (Enemy stats, Weapon profiles, Objective definitions) into SOs.
2.  **Modularize Player Controller**: Split the monolithic controller into specialized components.
3.  **Implement Service Locator**: Introduce a formal Service Locator pattern to manage dependencies and lifetimes.
4.  **Establish AI Infrastructure**: Create `agents.md`, `skills.md`, and `GOVERNANCE.md` to define how an AI should interact with the codebase.
5.  **Use regions and better attributes**: Follow the rule of using `[AddComponentMenu]` and consistent `region` blocks for clarity.

---
**Audit Status**: Complete.
**Ready for Strategy Phase**: Yes.
