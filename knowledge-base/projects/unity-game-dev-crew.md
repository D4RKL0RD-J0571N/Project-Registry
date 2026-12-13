# unity_game_dev_crew — source-grounded local-LLM workflow notes

- **Candidate:** [unity_game_dev_crew](../../handoff/projects/unity-game-dev-crew-b8a8989.md)
- **Source root:** `Software Development\unity_game_dev_crew`
- **Reviewed scope:** custom local model client, task runner, output writing, and C# checks
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Task runner

`run_crew()` iterates a fixed list of five Unity tasks: analyze project, propose architecture, generate code, generate docs, and validate code. Each task is turned into a prompt containing the project path and optional GDD path, sent to the custom local-LLM `Agent`, formatted as Markdown, and written under `CrewAI_Output`. The inspected runner does not open or scan the project files; it passes the paths as prompt text and uses the model response.

Source: `src\unity_game_dev_crew\crew.py` and `agents.py`.

## Output and code checks

The output writer mirrors generated file paths under `CrewAI_Output`; documentation is written under `CrewAI_Output\Docs`. `validate_csharp_tool()` performs simple string checks for a class declaration, a closing brace, and `MonoBehaviour` or `ScriptableObject` inheritance. It is a heuristic check, not a C# compiler or Unity validation.

Source: `src\unity_game_dev_crew\tools\custom_tool.py`.

## Reuse inference

The separate output directory is a useful staging pattern. For code analysis, add a real read/search boundary and compiler-backed validation before treating generated reports as evidence about the target project.

## Test evidence

Test source was not read; tests were not run in this review.
