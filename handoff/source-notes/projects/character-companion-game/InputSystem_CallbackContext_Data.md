# InputAction.CallbackContext.Data — Bug Report & Lessons

## 1. Original Bug
**File:** `Assets/Scripts/InputActionHandler.cs`  
**Line:** 66 (original) → 78 (fixed)

```csharp
public void OnPointerClick(InputAction.CallbackContext context)
{
    var eventData = context.Data as PointerEventData;   // ❌ ERROR: .Data does not exist
    if (eventData == null || eventData.pointerCurrentRaycast.collider == null)
        return;
    ...
}
```

**Error message:** `The type or name 'context.Data' does not exist in the current context.`

## 2. The False Fix Attempt
A subsequent edit tried to "fix" the typo by changing `.Data` → `.CallbackData`:

```csharp
var eventData = context.CallbackData as PointerEventData;   // ❌ STILL WRONG
```

**Why this was wrong:** This assumed the property name might have been mistyped. Unity's `InputAction.CallbackContext` struct has **no** `.Data` or `.CallbackData` property — it only exposes typed value reading via `ReadValue<T>()`, `ReadValueAsButton()`, and low-level byte access.

## 3. Root Cause: Architectural Confusion Between Unity Systems
The bug stems from conflating two completely different Unity subsystems:

| Feature | **Unity Input System** (`UnityEngine.InputSystem`) | **Unity EventSystem** (`UnityEngine.EventSystems`) |
|---------|-----------------------------------------------------|---------------------------------------------------|
| **Model** | Push-based: actions fire callbacks with typed values | Pull-based: UI components emit events with payloads |
| **Callback signature** | `void OnAction(InputAction.CallbackContext context)` | N/A (events are handled by listeners) |
| **Payload access** | No generic `.Data` — use `ReadValue<T>()` or `GetValue<T>(control, typeof(T))` | Events carry payload objects like `PointerEventData`, `RaycastResult` |
| **Typical payloads** | Button states (bool), floats, vectors, custom typed values via `SetValue<T>` on controls | UI-specific data: pointer position, raycast results, click counts, etc. |

The original code assumed that Input System callbacks would carry arbitrary UI event payloads — a fundamental misunderstanding of how each system operates.

## 4. Correct Way to Read Data in Unity Input System
If you need to read input values inside an action callback:

```csharp
// Read the typed value (e.g., a float, vector3, etc.)
var myValue = context.ReadValue<float>();

// Read as button state (true if performed this frame)
bool isPressed = context.ReadValueAsButton();

// Read raw bytes for custom serialized data
int bytesRead = context.ReadValue<byte>(out byte[] buffer);
```

If you need to store custom data on a control:
```csharp
// Store data when configuring the control (e.g., in an editor script)
InputControlExtensions.SetValue<float>(control, "myCustomFloat", 42.0f);

// Read it back inside the callback
float myValue = InputControlExtensions.GetValue<float>(context.control, typeof(float));
```

## 5. Prevention Notes
- **Never assume** `.Data` exists on `InputAction.CallbackContext`. It does not.
- **Do not mix** Input System and EventSystem concepts — they are architecturally distinct and serve different purposes.
- When an action binds a control that produces UI events (e.g., mouse pointer), the callback receives the *input value* (pointer delta, click state), not the full `PointerEventData` object. If you need UI event data, use Unity's EventSystem directly via `EventSystem.current.GetComponents<UIBehaviour>()` or subscribe to UI events.
- Review existing codebases for similar `.Data` assumptions — they are likely hallucinated patterns from LLMs or misremembered tutorials.

## 6. Lessons Learned
1. **LLM hallucination pattern:** The model confidently invented `.CallbackData` as a plausible-sounding property name, illustrating how large language models can fabricate API details that sound reasonable but don't exist in the actual type definitions.
2. **Architectural literacy matters:** Understanding the fundamental differences between push-based input systems and pull-based event systems prevents cross-contamination bugs like this one.
3. **Verify against official docs:** Always consult Unity's `InputAction.CallbackContext` documentation — it explicitly lists only `action`, `control`, `phase`, `started/performed/canceled`, `time`, `startTime`, `duration`, `interaction`, `valueType`, and `valueSizeInBytes`. No `.Data` or `.CallbackData` exists.
4. **Code review should catch architectural confusion:** A reviewer familiar with Unity's Input System would immediately flag the misuse of EventSystem concepts in an Input System callback.

## 7. Related Files
- `Assets/Scripts/InputActionHandler.cs` — fixed code
- `Assets/Docs/docs.input.contextcallback.md` — official API documentation confirming no `.Data` property exists
