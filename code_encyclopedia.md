# Code Encyclopedia

This document is the technical reference layer for the registry.
It is meant to answer:

- what each file does
- how it behaves at runtime
- what it depends on
- what can be reused safely
- what should be rewritten before reuse

## How to Read This

Use it in this order:
1. Read the system overview to understand the project shape.
2. Read the file entries for the exact script you care about.
3. Read the cross-system flows to understand runtime behavior.
4. Read the external architecture references if you want modernization guidance from the other registry docs.

## 1. Project Shape

The Side Scroller project is organized around a few recurring systems:

- actor composition
- movement and physics
- stats, attributes, and skills
- inventory and items
- scene and session flow
- save/load
- object pooling
- world time
- debug and UI helpers

That makes the codebase more reusable than the age of the project suggests. It is not a finished game, but it is a real system archive.

## 2. Actor Layer

### `Actors/BaseActor.cs`

Purpose:
- shared shell for any actor in the game

What it contains:
- references to `StatesComponent`, `Rigidbody2D`, `SpriteRenderer`, `StatsComponent`, `AttributesCollection`, `SkillsCollection`, and `InventoryManagerComponent`
- grounded raycast settings
- debug toggle for raycast visualization

Runtime behavior:
- does not drive gameplay itself
- acts as a common holder for actor subsystems

Dependencies:
- physics
- visual representation
- state, stats, attributes, skills, and inventory components

Salvage value:
- high

Caution:
- the class is a composition root, so it can become too central if more responsibilities are added later

---

### `Actors/PlayerController.cs`

Purpose:
- player-specific orchestration layer

Runtime behavior:
- establishes a singleton in `Awake()`
- subscribes to `PlayerInputComponent.MovementState` and `PlayerInputComponent.JumpStateChanged`
- initializes actor-related components
- checks for death in `LateUpdate()`
- triggers `GameManager.Instance.GameOver()` when the actor enters death state

Important flow:
- input event -> player controller -> movement or jump component
- death state -> game over scene

Dependencies:
- `BaseActor`
- `PlayerInputComponent`
- `MovementComponent`
- `JumpComponent`
- `StatesComponent`
- `GameManager`

Salvage value:
- high for any player-driven 2D game

Caution:
- singleton use and static event subscriptions make the flow easy to wire but harder to decouple

---

### `Actors/EnemyTemplate.cs`

Purpose:
- enemy shell / placeholder actor

Runtime behavior:
- gets basic render and physics components
- stores a movement component reference
- contains commented-out hooks for automated movement

Dependencies:
- `BaseActor`
- `MovementComponent`

Salvage value:
- medium

Caution:
- this is more template than finished implementation

## 3. Movement and Input

### `Components/Movement/PlayerInputComponent.cs`

Purpose:
- bridge between Unity Input System callbacks and gameplay events

Events:
- `MovementState`
- `JumpStateChanged`
- `UserInterfaceStateChanged`
- `ReturnStateChanged`

Runtime behavior:
- `OnMovementInput()` reads the X axis from a `Vector2` and publishes movement changes
- `OnJumpInput()` publishes jump pressed and released states
- `OnUserInterface()` toggles UI state and enables/disables movement and jump actions
- `OnToggleReturn()` publishes return/submit intent

Dependencies:
- Unity Input System
- `PlayerInput`
- subscribers to the static events

Salvage value:
- high

Caution:
- `_toggleCounter` makes UI toggling stateful in a non-obvious way
- static events hide the dependency graph

---

### `Components/Movement/MovementComponent.cs`

Purpose:
- applies horizontal movement to the actor

Runtime behavior:
- caches `BaseActor` in `Awake()`
- reads `MovementDirection`
- sets `Rigidbody2D.linearVelocity.x` in `Update()`

Key behavior:
```csharp
float horizontalSpeed = MovementDirection * moveSpeed;
_actor.Rb.linearVelocity = new Vector2(horizontalSpeed, _actor.Rb.linearVelocity.y);
```

Dependencies:
- `BaseActor`
- `Rigidbody2D`

Salvage value:
- high

Caution:
- movement is immediate and direct; there is no acceleration or smoothing

---

### `Components/Physics/JumpComponent.cs`

Purpose:
- handles jump state, jump force application, and grounded detection

Runtime behavior:
- caches `BaseActor`
- in `FixedUpdate()`, applies jump force while jumping is active
- in `LateUpdate()`, checks grounded state using raycasts
- updates a TextMeshPro debug label with grounded/jumping state

Key state:
- `JumpTimeCounter`
- `MaxJumpTime`
- `IsJumping`
- `IsGrounded`
- `FallGravityMultiplier`

Dependencies:
- `BaseActor`
- `RaycastCollisionsComponent` extension methods
- `TextMeshProUGUI`

Salvage value:
- high

Caution:
- `FallGravityMultiplier` exists here, but falling behavior is actually handled in `GravityComponent`

---

### `Components/Physics/GravityComponent.cs`

Purpose:
- applies stronger gravity while falling

Runtime behavior:
- gets `Rigidbody2D` and `JumpComponent`
- in `FixedUpdate()`, multiplies gravity when grounded and falling downward

Dependencies:
- `Rigidbody2D`
- `JumpComponent`

Salvage value:
- high

Caution:
- the condition checks grounded state and negative vertical velocity; review this before reuse in a new physics model

---

### `Components/Physics/RaycastCollisionsComponent.cs`

Purpose:
- extension-method helper for grounded checks and gizmo drawing

Runtime behavior:
- `IsGroundedWithRaycast()` checks downward and angled slope raycasts
- `DrawGroundDetection()` draws debug lines when enabled

Dependencies:
- `Physics2D`
- `Gizmos`
- `MonoBehaviour.transform`

Salvage value:
- high

Caution:
- this is utility code disguised as a "component"; it is really a static helper class

---

### `Components/Movement/SpriteComponent.cs`

Purpose:
- switches actor sprite based on movement and jump state

Runtime behavior:
- caches `BaseActor`, `MovementComponent`, and `JumpComponent`
- in `Update()`, picks a sprite based on jump and movement conditions
- avoids resetting the sprite if it is already active

Sprite priority:
- jumping
- moving right
- moving left
- idle

Dependencies:
- `BaseActor`
- `MovementComponent`
- `JumpComponent`
- `SpriteRenderer`

Salvage value:
- high

Caution:
- the component is not animated; it is a state-to-sprite swapper

---

### `Components/Movement/AutomatedMovementComponent.cs`

Purpose:
- publishes a movement direction every frame for AI or scripted movement

Runtime behavior:
- stores a serialized `direction`
- raises `AutomatedMovementState` every `Update()`

Dependencies:
- subscribers to `AutomatedMovementState`

Salvage value:
- medium

Caution:
- includes `Random` import but does not currently use it

---

### `Components/Movement/MoveToTargetComponent.cs`

Purpose:
- intended to move an object toward a target

Runtime behavior:
- caches `MovementComponent`
- currently throws `NotImplementedException` in `Update()`

Dependencies:
- `MovementComponent`
- `ObjectTrackerComponent`

Salvage value:
- low as-is, medium as a placeholder for future AI movement

Caution:
- this file is incomplete by design

---

### `Components/Movement/ObjectTrackerComponent.cs`

Purpose:
- tracks a target object and measures distance

Runtime behavior:
- stores `objectToTrack`
- computes distance in `Update()`
- logs a warning when no target is assigned

Dependencies:
- `GameObject`

Salvage value:
- medium

Caution:
- the range-based behavior is incomplete; the class currently detects distance but does not act on it

---

### `Components/Movement/SpriteComponent.cs`

Covered above in the movement section.

## 4. Physics and Collision

### `Components/Physics/JumpComponent.cs`

Covered above.

### `Components/Physics/GravityComponent.cs`

Covered above.

### `Components/Physics/RaycastCollisionsComponent.cs`

Covered above.

## 5. Actor State

### `Components/ActorStates/StatesComponent.cs`

Purpose:
- tracks actor status effects using a bit-flag enum

Runtime behavior:
- initializes to `ActorState.None`
- `SetState()` adds a state bit
- `RemoveState()` removes a state bit
- `HasState()` checks a specific bit
- `ClearStates()` resets everything
- `GetCurrentState()` returns the current bitmask

State enum:
- `None`
- `Death`
- `Poison`
- `Sleep`
- `Electrified`
- `Enchanted`

Dependencies:
- none beyond Unity serialization

Salvage value:
- high

Caution:
- this is a compact and useful design, but bit flags should be used carefully when multiple systems mutate them

## 6. Stats, Attributes, and Skills

### `Components/ActorStats/StatsComponent.cs`

Purpose:
- manages level, experience, perk points, and level-up eligibility

Runtime behavior:
- `Start()` initializes base stat values
- `LateUpdate()` recalculates `xpNeeded` and updates `canLevelUp`
- `GainExperience()` adds XP scaled by skill level acquired
- `LevelUp()` consumes XP and increments level/perk points
- `GetLevelFromTotalXp()` computes level from total XP with a quadratic-style formula

Key formula:
```csharp
return xpLevelUpBase + (level * xpLevelUpMult);
```

Dependencies:
- Unity math and serialization

Salvage value:
- high

Caution:
- `LateUpdate()` recalculates every frame; that is simple but not efficient if the system grows

---

### `Components/ActorStats/DebugExperienceComponent.cs`

Purpose:
- debug helper for increasing skill experience on a specific skill name

Runtime behavior:
- checks that actor, stats, skills, and states exist
- ignores dead actors
- searches skills by name
- calls `GainSkillExperience(amount)` on the matching skill

Dependencies:
- `BaseActor`
- `ActorState`
- `SkillsCollection`

Salvage value:
- high for testing and balancing

Caution:
- uses string matching for skill lookup, which is flexible but fragile

---

### `Components/ActorStats/LevelUpComponent.cs`

Purpose:
- helper that performs a level-up when the actor is eligible

Runtime behavior:
- ignores dead actors
- checks `GetCanLevelUp()`
- calls `actor.Stats.LevelUp()`

Dependencies:
- `BaseActor`
- `StatesComponent`
- `StatsComponent`

Salvage value:
- medium to high

---

### `Components/ActorStats/OldStatsComponent.cs`

Purpose:
- older stats implementation

Runtime behavior:
- the entire file is commented out
- it contains an older stat model with health, stamina, mana, attack, defense, agility, luck, XP, and level-up points
- the intended flow was a classic RPG stat system with spendable points after leveling

Dependencies:
- `Mathf`
- a `Stat` type that is referenced but not defined in the shown file

Salvage value:
- low as implementation, medium as design history

Caution:
- this file is historical context more than live code

---

### `Attributes/BaseAttribute.cs`

Purpose:
- serializable resource/attribute model with regeneration behavior

Core fields:
- `AttributeName`
- `MaximumValue`
- `CurrentValue`
- `RegenerationRate`
- `RegenerationMultiplier`
- `CombatRegenerationRate`
- `IsInCombat`

Runtime behavior:
- `InitializeAttribute()` clamps values and resets current to max
- `CalculatePassiveRegenerationRate()` computes regen per tick
- `RestoreValueWithTimeElapsed()` restores value based on time
- `RestoreValue()` adds a fixed amount
- `ReduceValue()` deducts cost when possible
- `HandleRegeneration()` handles action-cost behavior

Key formula:
```csharp
MaximumValue * RegenerationRate * RegenerationMultiplier * (IsInCombat ? CombatRegenerationRate : 1.0)
```

Dependencies:
- `Mathf`

Salvage value:
- high

Caution:
- this file mixes resource data and resource logic; still usable, but a future rewrite may split those concerns

---

### `Components/ActorAttributes/AttributesCollection.cs`

Purpose:
- container for a list of `BaseAttribute` instances tied to an actor

Runtime behavior:
- caches `BaseActor`
- initializes every attribute in `Start()`
- loops attributes in `Update()`
- exposes lookup and mutation helpers by name or by instance

Dependencies:
- `BaseActor`
- `BaseAttribute`

Salvage value:
- high

Caution:
- `Update()` currently iterates and calls `GetAttributeValue(attribute)` without using the return value; that suggests unfinished or placeholder behavior

---

### `Components/ActorAttributes/IAttributeInitializer.cs`

Purpose:
- interface for types that can initialize an attribute

Runtime behavior:
- defines `Attribute` property and `InitializeAttribute()` contract

Dependencies:
- `BaseAttribute`

Salvage value:
- medium

Caution:
- interface is simple and useful, but the current codebase does not clearly lean on it yet

---

### `Skills/BaseSkill.cs`

Purpose:
- serializable skill progression model

Core fields:
- `SkillName`
- `Level`
- `Experience`
- `XpNeeded`
- `UseMultiplier`
- `UseBaseOffset`
- `XpMultiplier`
- `XpBaseOffset`

Runtime behavior:
- `InitializeSkill()` sets skill configuration
- `CalculateXpRequiredForLevel()` computes XP for a level
- `CalculateCumulativeXp()` sums XP over levels
- `CalculateXpFromSkillUse()` converts base XP into skill XP
- `UsesNeededToLevelUp()` estimates use count
- `UpdateSkill()` checks for level-up
- `GainSkillExperience()` adds skill XP
- `LevelUpSkill()` reduces XP, increments level, and grants actor stats XP

Dependencies:
- `BaseActor`
- `Mathf`

Salvage value:
- high

Caution:
- this is a strong reusable progression model, but it still couples skill growth to actor XP gain

---

### `Components/ActorSkills/SkillsCollection.cs`

Purpose:
- container for an actor's skill list

Runtime behavior:
- caches `BaseActor`
- initializes each skill in `Start()`
- updates each skill every frame

Dependencies:
- `BaseActor`
- `BaseSkill`

Salvage value:
- high

Caution:
- per-frame skill updates are simple but can become expensive if the skill list grows

---

### `Components/ActorSkills/SkillManagerComponent.cs`

Purpose:
- placeholder for skill management features

Runtime behavior:
- no implemented logic yet

Salvage value:
- low as-is

Recommendation:
- treat as an empty extension point, not a finished system

## 7. Inventory and Items

### `Components/Items/ItemComponent.cs`

Purpose:
- runtime item holder

Runtime behavior:
- stores `ItemData`
- `Initialize()` assigns data
- `IncreaseItemCount()` increments stack size
- contains an unfinished JSON loading method with placeholder path logic

Dependencies:
- `ItemData`

Salvage value:
- high

Caution:
- the JSON loading method is not complete and should not be reused as-is

---

### `Items/ItemData.cs`

Purpose:
- serializable item definition

Fields:
- `ItemSprite`
- `ItemName`
- `ItemType`
- `IsQuestItem`
- `Weight`
- `Value`
- `IsStackable`
- `StackSize`

Dependencies:
- `ItemComponent.Type`

Salvage value:
- high

---

### `Components/ActorInventory/InventoryManagerComponent.cs`

Purpose:
- manages item collection on an actor

Runtime behavior:
- stores `Inventory` as a serialized list
- publishes `OnItemAdded` and `OnItemRemoved`
- `AddItem()` handles null checks, stackable items, and list insertion
- `RemoveItem()` removes from list and fires event
- `FindItemsByType()` filters by item type

Dependencies:
- `ItemComponent`

Salvage value:
- high

Caution:
- stack handling should be reviewed before reuse because the count and list semantics are not fully clear

## 8. Combat and Feedback

### `Components/Attack/AttackComponent.cs`

Purpose:
- attack and damage resolution logic

Runtime behavior:
- fully commented out

Salvage value:
- low as implementation, medium as design history

---

### `Components/Attack/DamagePopUpComponent.cs`

Purpose:
- displays damage text on a popup

Runtime behavior:
- caches `TextMeshProUGUI` in `Awake()`
- `Setup()` sets the damage text string

Dependencies:
- TextMeshPro

Salvage value:
- high

## 9. World and Session Flow

### `GameManager.cs`

Purpose:
- top-level game state controller

Runtime behavior:
- singleton initialization in `Awake()`
- subscribes to `PlayerInputComponent.UserInterfaceStateChanged`
- initializes game to `MainMenu`
- starts the game by loading `level1`
- ends the game by loading `gameOver1`
- toggles pause and play state

State model:
- `MainMenu`
- `Playing`
- `Paused`
- `GameOver`

Dependencies:
- `PlayerInputComponent`
- `LoadingSceneManager`

Salvage value:
- medium to high

Caution:
- this class mixes state, flow, and pause behavior

---

### `LoadingSceneManager.cs`

Purpose:
- asynchronous scene loading and loading progress broadcast

Runtime behavior:
- singleton initialization
- `LoadSceneAsync()` checks whether a scene exists in build settings
- loads `LoadingScene` first
- emits progress through `LoadingProgress`
- loads the requested scene after loading reaches 0.9

Dependencies:
- `SceneManager`
- `SceneUtility`
- `LoadingProgressManager`

Salvage value:
- high

Caution:
- the simulated progress loop is presentation-friendly but not a precise loading meter

---

### `LoadingProgressManager.cs`

Purpose:
- listens for loading progress events and updates UI text

Runtime behavior:
- subscribes to `LoadingSceneManager.LoadingProgress` in `Awake()`
- unsubscribes in `OnDestroy()`
- writes text like `"Loading Progress: 42%"`

Dependencies:
- `TextMeshProUGUI`
- `LoadingSceneManager`

Salvage value:
- medium to high

---

### `LoadingProgressManager.cs`

Covered above.

---

### `GameData.cs`

Purpose:
- save payload wrapper

Runtime behavior:
- copies actor state and references into serializable fields
- stores position as a float array

Stored data:
- `StatesComponent`
- `ActorPosition`
- `StatsComponent`
- `AttributesCollection`
- `SkillsCollection`
- `InventoryManagerComponent`

Dependencies:
- `BaseActor`

Salvage value:
- medium

Caution:
- this should become a pure data DTO in a modern rewrite

---

### `SaveLoadManager.cs`

Purpose:
- save/load wrapper using `BinaryFormatter`

Runtime behavior:
- saves a `GameData` snapshot to `Application.persistentDataPath + "/saves/GameData.sav"`
- loads it back if the file exists
- logs an error if the file is missing

Dependencies:
- `FileStream`
- `BinaryFormatter`
- `GameData`

Salvage value:
- low as-is, high as a concept

Caution:
- `BinaryFormatter` should be replaced before reuse

---

### `InteractionManager.cs`

Purpose:
- dialogue or interaction system entry point

Runtime behavior:
- singleton initialization
- `StartDialogue()` is effectively empty

Salvage value:
- low to medium

Recommendation:
- treat as scaffold code for future dialogue or interaction work

---

### `UserInterfaceManager.cs`

Purpose:
- placeholder UI manager

Runtime behavior:
- empty `Start()` and `Update()`

Salvage value:
- low

Recommendation:
- keep only if you need the concept of a UI manager; otherwise replace with concrete UI systems

## 10. Object Pooling and Reuse

### `ObjectPoolManager.cs`

Purpose:
- manages pooled GameObjects by tag

Runtime behavior:
- singleton initialization in `Awake()`
- builds queue-based pools in `Start()`
- `SpawnFromPool()` dequeues a prefab instance, activates it, calls `OnObjectSpawn()`, then re-enqueues it

Pool definition:
```csharp
public class Pool
{
    public string tag;
    public GameObject prefab;
    public int size;
}
```

Dependencies:
- `GameObject`
- `IPooledObject`

Salvage value:
- high

Caution:
- the enqueue timing should be reviewed carefully before reuse because it may not reflect a typical pool lifecycle

---

### `IPooledObject.cs`

Purpose:
- interface for pooled objects that need reset behavior

Runtime behavior:
- declares `OnObjectSpawn()`

Salvage value:
- high

## 11. UI, Choice, and Interaction

### `Components/UserInterface/WheelMenu.cs`

Purpose:
- positions UI buttons in a circular arrangement

Runtime behavior:
- `Start()` builds the wheel
- computes button positions using sine and cosine
- re-parents each button under the menu object

Dependencies:
- `Button`
- `RectTransform`

Salvage value:
- high

Caution:
- this is a layout helper, not a full radial menu controller

---

### `ChoiceSystem.cs`

Purpose:
- choice-selection framework

Runtime behavior:
- singleton initialization
- stores UI panel, options container, and options prefab
- keeps an options list and selected index
- `PopulateOptions()` is empty

Salvage value:
- medium as a concept, low as a finished system

Caution:
- the idea is present, the implementation is not

---

### `Components/ActorDebug/DebugConsoleComponent.cs`

Purpose:
- in-game debug console

Runtime behavior:
- singleton initialization
- builds command lists from `DebugCommandFactory`
- subscribes to input events for UI toggle and return key handling
- renders a text field and optional help list in `OnGUI()`
- executes commands from string matching against the input

Dependencies:
- `PlayerInputComponent`
- `DebugCommandFactory`
- `DebugCommandBase`
- `OnGUI`

Salvage value:
- high for internal tooling

Caution:
- legacy IMGUI usage is fine for debug tools but not ideal for polished runtime UI

---

### `Components/DebugCommand.cs`

Purpose:
- generic debug command wrappers

Runtime behavior:
- stores command metadata and an `Action`
- invokes without parameters or with one parameter in the generic version

Dependencies:
- `Action`

Salvage value:
- high

---

### `Components/DebugCommandBase.cs`

Purpose:
- common metadata container for debug commands

Fields:
- `CommandId`
- `CommandDescription`
- `CommandFormat`

Salvage value:
- high

---

### `Components/DebugCommandFactory.cs`

Purpose:
- creates the available debug command lists

Runtime behavior:
- builds string-based commands like `kill all`, `qqq`, and `help`
- builds int-based commands like `add gold`

Dependencies:
- `DebugConsoleComponent`
- `DebugCommand`

Salvage value:
- high

Caution:
- most commands are stubs; the architecture is more useful than the current command bodies

---

### `Components/ActorDebug/DebugAddItem.cs`

Purpose:
- debug helper for adding items

Runtime behavior:
- exposes `actor` and `item` fields
- `DebugAddItemToActor()` calls `actor.Inventory.AddItem(item)`
- includes an inline note that the item selection flow needs a refactor

Dependencies:
- `BaseActor`
- `ItemComponent`

Salvage value:
- high as a dev tool

Caution:
- the item target is manually assigned, so this is useful for testing but not yet ergonomic

---

### `Components/ActorDebug/DebugAttackButton.cs`

Purpose:
- debug helper for triggering attack behavior

Runtime behavior:
- the file is fully commented out
- the intended flow was `AttackComponent.OnAttack(actor, amount)`
- the script likely belongs to an earlier combat experiment

Dependencies:
- `AttackComponent`
- `BaseActor`

Salvage value:
- high as a dev tool

Caution:
- this is historical scaffolding only until the combat system is restored

---

### `Components/ActorDebug/DebugIncreaseXpButton.cs`

Purpose:
- debug helper for giving XP

Runtime behavior:
- caches `DebugExperienceComponent` in `Awake()`
- stores `actor`, `skillName`, and `amount`
- `DebugButtonAddExperience()` calls `OnIncreaseExperience(actor, skillName, amount)`

Dependencies:
- `DebugExperienceComponent`
- `BaseActor`

Salvage value:
- high as a dev tool

---

### `Components/ActorDebug/DebugLevelUpButton.cs`

Purpose:
- debug helper for forcing level-up

Runtime behavior:
- caches `LevelUpComponent` in `Awake()`
- stores `actor`
- `DebugButtonLevelUp()` calls `OnLevelUp(actor)`

Dependencies:
- `LevelUpComponent`
- `BaseActor`

Salvage value:
- high as a dev tool

---

### `Components/ActorDebug/PrintPlayerStats.cs`

Purpose:
- debug helper for displaying or logging player stats

Runtime behavior:
- caches `PlayerController.Instance` in `Awake()`
- updates multiple TextMeshPro UI fields every frame
- displays level, XP, XP needed, perk points, health, stamina, and mana

Dependencies:
- `PlayerController`
- `TextMeshProUGUI`
- actor stats and attribute collections

Salvage value:
- high as a dev tool

Caution:
- this assumes the player singleton exists before `Awake()` runs

## 12. Utility Scripts

### `Debugger/ErrorLogger.cs`

Purpose:
- writes error messages to a persistent text file

Runtime behavior:
- appends timestamped errors to `error_log.txt`
- logs Unity errors if file writing fails

Dependencies:
- `Application.persistentDataPath`
- `StreamWriter`

Salvage value:
- medium to high

Caution:
- useful for local debugging, but it is a basic file logger rather than a structured logging system

---

### `Utils/OnMouseOverColor.cs`

Purpose:
- changes sprite color on hover and click

Runtime behavior:
- stores original, hover, and click colors
- on mouse over, switches to red if the object has not been clicked
- on mouse down, toggles click color and original color
- on mouse exit, restores original color if not clicked

Dependencies:
- `SpriteRenderer`
- Unity mouse callbacks

Salvage value:
- medium

Caution:
- `m_ClickCounter` behavior is a little unusual and should be reviewed before reuse

---

### `Miscellaneous.cs`

Purpose:
- small helper for retrieving a rigidbody from a GameObject

Runtime behavior:
- validates actor is not null
- gets `Rigidbody2D`
- logs a warning if missing

Dependencies:
- `GameObject`
- `Rigidbody2D`

Salvage value:
- low to medium

Caution:
- this class is generic utility code with only one visible method

## 13. Cross-System Runtime Flows

### Input to movement
1. Unity Input System fires `OnMovementInput()` or `OnJumpInput()`.
2. `PlayerInputComponent` raises a static event.
3. `PlayerController` receives the event.
4. `MovementComponent` or `JumpComponent` updates actor motion.

### Jump to grounded state
1. `PlayerInputComponent` sets jump active.
2. `JumpComponent.FixedUpdate()` applies jump force while time remains.
3. `JumpComponent.LateUpdate()` checks grounded state via raycasts.
4. `SpriteComponent` changes the displayed sprite based on jump and movement state.

### Death to game over
1. `StatesComponent` includes `ActorState.Death`.
2. `PlayerController.LateUpdate()` detects the death state.
3. `GameManager.GameOver()` is called.
4. `LoadingSceneManager` loads the game-over scene.

### Skill gain to character growth
1. `DebugExperienceComponent` or a skill event adds XP.
2. `SkillsCollection` updates skill state every frame.
3. `BaseSkill.UpdateSkill()` checks whether the skill is ready to level.
4. `BaseSkill.LevelUpSkill()` increments skill level and grants actor XP.
5. `StatsComponent` may then allow the actor to level up.

### Inventory flow
1. `ItemComponent` holds `ItemData`.
2. `InventoryManagerComponent.AddItem()` inserts or stacks the item.
3. `OnItemAdded` or `OnItemRemoved` notifies listeners.

### Save flow
1. `GameData` captures actor state.
2. `SaveLoadManager.SaveData()` serializes the payload.
3. `LoadData()` restores it if the file exists.

### Time flow
1. `TimeManager` updates on a repeated interval.
2. Minutes accumulate.
3. Day count rolls over after 1440 minutes.
4. `OnTimeChanged` and `OnTimeOfDayChanged` notify subscribers.

### Pooling flow
1. `ObjectPoolManager` pre-instantiates pools.
2. `SpawnFromPool()` fetches a pooled object.
3. `IPooledObject.OnObjectSpawn()` runs reset logic.

## 14. External Architecture References

These notes come from other registry documents like `UNITY_TEMPLATE_ARCHITECTURE 2.md`, `UNITY_TEMPLATE_ARCHITECTURE.md`, and `VisualNovelEngine_audit.md`.
They are not implemented in this Side Scroller project as-written, but they are useful context for modernization and comparison.

### Service Locator pattern

From the template docs:
- shared systems should be resolved through a central service registry
- `Manager.Instance` is treated as a smell for shared runtime services
- dependency access should be explicit and centralized

Relevance to this project:
- `GameManager`, `ObjectPoolManager`, `ChoiceSystem`, and `InteractionManager` all use singletons
- this project would be easier to reason about if those shared systems moved toward a service registry model

### Event bus and event-driven communication

From the template docs:
- systems should communicate by event when boundaries cross
- direct calls are acceptable for simple local relationships
- event-driven flow is preferred for UI, combat notifications, inventory, and simulation changes

Relevance to this project:
- `PlayerInputComponent`, `TimeManager`, and inventory events already hint at event-driven structure
- the next step would be to formalize that style instead of relying on scattered static events

### Design-guided / phase-based development

From the template docs:
- prototype first
- stabilize after repeated reuse
- harden only when the system matters long-term

Relevance to this project:
- many Side Scroller scripts look like Phase 1 or early Phase 2 code
- the project is valuable precisely because it shows which ideas survived long enough to become reusable

### Visual Novel Engine lessons

From `VisualNovelEngine_audit.md`:
- service locator is central
- systems are modular and segmented by responsibility
- time, stats, and interaction are treated as separate subsystems
- data-driven structure matters more than monolithic managers

Relevance to this project:
- `TimeManager`, `StatsComponent`, `ChoiceSystem`, and `InteractionManager` map well to that style
- the Side Scroller code is less formal, but the same subsystem boundaries already exist in rough form

## 15. Reuse Verdict

The highest-value code families are:

1. `BaseActor`
2. `PlayerController`
3. `MovementComponent`
4. `JumpComponent`
5. `RaycastCollisionsComponent`
6. `StatsComponent`
7. `BaseAttribute`
8. `BaseSkill`
9. `InventoryManagerComponent`
10. `ObjectPoolManager`
11. `TimeManager`
12. `WheelMenu`
13. `DebugConsoleComponent`
14. `DebugCommandFactory`

The most rewrite-sensitive pieces are:
- singleton-heavy managers
- static input events
- legacy save serialization
- incomplete choice and movement-target code
- save payloads that point at live components instead of pure data

## 16. Documentation Standard for Future Expansion

When adding more files later, document each one with:
- path
- purpose
- runtime behavior
- key fields
- key methods
- dependencies
- salvage value
- caution

That is the format this encyclopedia now follows.
