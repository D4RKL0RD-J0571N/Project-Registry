# snake-prototype

## Registry fields

- **Stable ID:** `snake-prototype-ae59d56`
- **Source path:** `Game Development\snake-prototype`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 7
- Child directories: 12
- Source-like files in scannable subtree: 53 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 31
- Project markers: `assembly-csharp-editor.csproj`, `assembly-csharp.csproj`, `mcpunity.editor.csproj`, `mcpunity.editor.tests.csproj`, `snake-prototype.sln`, `snakeprototype.scripts.csproj`
- Child locations counted (excluding common generated/dependency paths): 49

## Existing description and features

Existing registry audit: [snake-prototype_audit.md](../source-notes/audits/snake-prototype_audit.md). It contains prior architecture, feature, and gap analysis; see the linked source note for details.

No root README was detected.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Procedural generation and levels:** `Assets\Scripts\Systems\Level`, `Assets\Scripts\Systems\Level\LevelConfig.cs`, `Assets\Scripts\Systems\Level\LevelFlowManager.cs`, `Assets\Scripts\Systems\Level\LevelGenerator.cs`
- **UI and input:** `Assets\Scripts\Systems\Input`, `Assets\Scripts\Systems\Input\InputManager.cs`, `Assets\Scripts\Systems\UI`, `Assets\Scripts\Systems\UI\HighscoreUI.cs`
- **Managers and services:** `Assets\Scripts\Core`, `Assets\Scripts\Core\GameEventManager.cs`, `Assets\Scripts\Core\IGameService.cs`, `Assets\Scripts\Core\PauseService.cs`, `Assets\Scripts\Core\ServiceLocator.cs`, `Assets\Scripts\Systems\Detection`
- **Audio and visuals:** `Assets\Scripts\Core`, `Assets\Scripts\Core\CameraSetup.cs`, `Assets\Scripts\Systems\Environment`, `Assets\Scripts\Systems\Environment\AudioManager.cs`, `Assets\Scripts\Systems\Snake`, `Assets\Scripts\Systems\Snake\SnakeVisualPolish.cs`
- **Networking and integration:** `Assets\Tests\PlayMode`, `Assets\Tests\PlayMode\DetectionIntegrationTests.cs`
- **Data and configuration:** `Assets\Scripts\Systems\Grid`, `Assets\Scripts\Systems\Grid\GridConfiguration.cs`, `Assets\Scripts\Systems\Level`, `Assets\Scripts\Systems\Level\LevelConfig.cs`, `Assets\Scripts\Systems\Score`, `Assets\Scripts\Systems\Score\HighscoreData.cs`

## Documentation assessment

- **Source documentation status:** Existing documentation: 31 files detected; coverage not verified
- **Prior registry audit:** Present: [snake-prototype_audit.md](../source-notes/audits/snake-prototype_audit.md)
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Game Development\snake-prototype\Docs\AGENTS.game-design-theory.md`
- `Game Development\snake-prototype\Docs\AGENTS.game-development.md`
- `Game Development\snake-prototype\Docs\AGENTS.game-ui-design.md`
- `Game Development\snake-prototype\Docs\AGENTS.level-design.md`
- `Game Development\snake-prototype\Docs\AGENTS.md`
- `Game Development\snake-prototype\Docs\AGENTS.unity-developer.md`
- `Game Development\snake-prototype\Docs\AGENTS.unity-ecs-patterns.md`
- `Game Development\snake-prototype\Docs\Architecture.md`
- `Game Development\snake-prototype\Docs\CHANGELOG.md`
- `Game Development\snake-prototype\Docs\CONTRIBUTING.md`
- `Game Development\snake-prototype\Docs\deep_audit_report.md`
- `Game Development\snake-prototype\Docs\DEVELOPMENT_PROMPT.md`
- `Game Development\snake-prototype\Docs\DEVOPS.md`
- `Game Development\snake-prototype\Docs\FAQ.md`
- `Game Development\snake-prototype\Docs\GDD.md`
- `Game Development\snake-prototype\Docs\implementation_roadmap.md`
- `Game Development\snake-prototype\Docs\level_design_audit.md`
- `Game Development\snake-prototype\Docs\QUICK_START.md`
- Plus 13 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** A prior registry audit already exists; review its findings first and add documentation only where it captures new reusable mechanics or implementation detail. Human decision pending.
- **Reason/evidence:** Evidence: existing audit snake-prototype_audit.md is available; this recommendation avoids duplicating it without review.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
