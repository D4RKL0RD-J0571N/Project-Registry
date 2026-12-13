# Side Scroller Audit & Salvage Report

## 1. Project Overview

This is an old Unity 2D side-scroller project with strong RPG-adjacent structure.
It is not a tiny prototype. It contains a real gameplay architecture with player control, movement, physics, stats, attributes, skills, inventory, save/load, time, pooling, UI, and debug tooling.

### What the project seems to be
- A side-scrolling action game
- Possibly a metroidvania or action RPG variant
- Built around component-based actor composition
- Designed for progression, item collection, and character growth

### Technical footprint
- Engine: Unity 2D
- Input: Unity Input System
- Core runtime style: MonoBehaviour-heavy, singleton-heavy
- Data flow: direct component references and static events
- Save system: `BinaryFormatter` with `GameData` snapshots
- Scene flow: loading scene manager and game state manager

## 2. Architectural Audit

### Strengths
- The project has clear gameplay subsystems instead of one giant script.
- `BaseActor` gives a reusable actor shell that bundles movement, stats, inventory, skills, and state.
- Movement, physics, and jumping are separated into dedicated components.
- Progression is not hardcoded into only one class. There are distinct stats, attributes, and skills systems.
- There is an actual utility layer: pooling, save/load, loading screens, debug UI, and time management.

### Risks and debt
- Singleton usage is pervasive, especially in `GameManager`, `PlayerController`, `ObjectPoolManager`, and `ChoiceSystem`.
- Input is wired through static events, which makes control flow easy to lose track of.
- `GameData` stores component references instead of clean data transfer objects, which is fragile for serialization.
- `SaveLoadManager` uses `BinaryFormatter`, which is legacy and should not be reused without replacement.
- Some systems look incomplete or transitional, such as the commented-out `AttackComponent` and empty `ChoiceSystem.PopulateOptions`.
- There are multiple overlapping architectural ideas, which suggests the project evolved across several eras of your coding style.

## 3. Salvageable Code Inventory

### Core actor layer
- `Actors/BaseActor.cs`
- `Actors/PlayerController.cs`
- `Actors/EnemyTemplate.cs`

This is the core reusable shell for any character-driven game. It already centralizes references to movement, stats, skills, inventory, and state.

### Movement and physics layer
- `Components/Movement/MovementComponent.cs`
- `Components/Movement/JumpComponent.cs`
- `Components/Movement/GravityComponent.cs`
- `Components/Movement/RaycastCollisionsComponent.cs`
- `Components/Movement/AutomatedMovementComponent.cs`
- `Components/Movement/MoveToTargetComponent.cs`
- `Components/Movement/ObjectTrackerComponent.cs`
- `Components/Movement/SpriteComponent.cs`
- `Components/Movement/PlayerInputComponent.cs`

This is the most immediately reusable gameplay layer. It is suitable for platformers, side-scrollers, chase AI, and simple enemy behaviors.

### Stats, attributes, and skills
- `Components/ActorStats/StatsComponent.cs`
- `Components/ActorStats/OldStatsComponent.cs`
- `Attributes/BaseAttribute.cs`
- `Components/ActorAttributes/AttributesCollection.cs`
- `Skills/BaseSkill.cs`
- `Components/ActorSkills/SkillsCollection.cs`
- `Components/ActorStats/LevelUpComponent.cs`
- `Components/ActorStats/DebugExperienceComponent.cs`

This is the strongest RPG-style salvage layer. It can be reused for progression-heavy games with leveling, perks, and resource-based actions.

### Inventory and items
- `Components/Items/InventoryManagerComponent.cs`
- `Components/Items/ItemComponent.cs`
- `Items/ItemData.cs`

This is a clear reuse candidate for pickup-driven or loot-driven games.

### Systems and orchestration
- `GameManager.cs`
- `LoadingSceneManager.cs`
- `LoadingProgressManager.cs`
- `SaveLoadManager.cs`
- `ObjectPoolManager.cs`
- `InteractionManager.cs`
- `UserInterfaceManager.cs`
- `World/TimeManager.cs`
- `GameData.cs`

This layer provides the management glue, but it is also the layer most in need of modernization.

### UI and debug tools
- `Components/UserInterface/WheelMenu.cs`
- `Components/ActorDebug/DebugConsoleComponent.cs`
- `Components/ActorDebug/DebugCommand.cs`
- `Components/ActorDebug/DebugCommandBase.cs`
- `Components/ActorDebug/DebugCommandFactory.cs`
- `Components/ActorDebug/DebugAddItem.cs`
- `Components/ActorDebug/DebugAttackButton.cs`
- `Components/ActorDebug/DebugIncreaseXpButton.cs`
- `Components/ActorDebug/DebugLevelUpButton.cs`
- `Components/ActorDebug/PrintPlayerStats.cs`

These are especially useful as editor/dev-only support patterns.

### Interaction and choice
- `ChoiceSystem.cs`
- `Components/UserInterface/WheelMenu.cs`

These look like the beginnings of a more generic interaction UI layer.

## 4. What Is Most Valuable

The highest-value salvage groups are:
1. Player movement and collision handling
2. Actor composition model
3. Stats, attributes, and skills progression
4. Inventory and item handling
5. Object pooling
6. Time and world-state tracking
7. Debug UI and developer commands

If you only extract a few things, start with those.

## 5. What Should Probably Be Rebuilt

- Save/load should be replaced with a data-only serializer and explicit DTOs.
- Singletons should be reduced or isolated behind a central service layer.
- Static input events should be replaced with a clearer event or command flow.
- The current architecture should be normalized before being reused in a new project.

## 6. Registry Verdict

This project has real salvage value.
It is not a finished game, but it is a useful code bag for:
- 2D platformers
- action RPGs
- metroidvanias
- progression-based side-scrollers
- lightweight sim systems

The code is worth documenting because the value is in the systems, not the final state of the game.
