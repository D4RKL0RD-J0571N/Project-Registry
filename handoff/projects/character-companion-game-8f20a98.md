# Character Companion Game

## Registry fields

- **Stable ID:** `character-companion-game-8f20a98`
- **Source path:** `Game Development\Character Companion Game`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 6
- Child directories: 10
- Source-like files in scannable subtree: 12 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 4
- Project markers: `assembly-csharp.csproj`, `character companion game.sln`, `character companion game.slnx`
- Child locations counted (excluding common generated/dependency paths): 20

## Existing description and features

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Code-reviewed mechanics and implementation

The GDD frames this as a deliberately small, cozy character-interaction prototype: touch/click, reactions, affection, simple moods, expression changes, and save/load. The scripts reviewed implement the following loop:

1. `InteractionSystem` maps pointer hits on head, cheek, hand, and stomach colliders to a `TouchZone` and forwards it to `CharacterManager`.
2. `CharacterManager` enforces a 2-second reaction cooldown, applies zone-specific affection changes (head +3, cheek +2, hand +1, stomach −1, general +1), clamps affection to 0–100, chooses a reaction from a zone/mood pool, and shows a temporary expression for 0.8 seconds.
3. `MoodSystem` maps affection to five thresholds: Neutral (0–19), Happy (20–39), Friendly (40–59), Affectionate (60–79), and Love (80–100). Positive and negative interactions select happy or angry temporary reactions.
4. `SaveSystem` persists only the affection integer in Unity `PlayerPrefs`; the current implementation does not save a broader character state.

**Implementation paths read:** `Assets/Scripts/InteractionSystem.cs`, `CharacterManager.cs`, `MoodSystem.cs`, and `SaveSystem.cs`. **Source references:** [GDD](../source-notes/projects/character-companion-game/GDD.md), [Input callback issue note](../source-notes/projects/character-companion-game/InputSystem_CallbackContext_Data.md).

**Planned versus implemented:** the GDD lists dialogue, expression switching, and optional TTS/local AI as prototype ideas. The reviewed scripts confirm touch/reaction/affection/mood/save behavior; they do not establish that a full dialogue or AI system exists.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `Assets\Scripts`, `Assets\Scripts\CharacterManager.cs`, `Assets\Scripts\CharacterState.cs`
- **Procedural generation and levels:** `Assets\Scripts`, `Assets\Scripts\PlaceholderSpriteGenerator.cs`
- **Saving and persistence:** `Assets\Scripts`, `Assets\Scripts\SaveSystem.cs`
- **UI and input:** `Assets\Scripts`, `Assets\Scripts\InputActionHandler.cs`
- **Managers and services:** `Assets\Scripts`, `Assets\Scripts\CharacterManager.cs`

## Documentation assessment

- **Source documentation status:** Partial: 4 documentation files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Game Development\Character Companion Game\Assets\Docs\docs.input.contextcallback.md`
- `Game Development\Character Companion Game\Assets\Docs\GDD.md`
- `Game Development\Character Companion Game\Assets\Docs\speckit_ai_study.md`
- `Game Development\Character Companion Game\Assets\Docs\KnownIssues\InputSystem_CallbackContext_Data.md`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 12 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
