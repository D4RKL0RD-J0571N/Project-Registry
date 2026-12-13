# gamedevagent-back — source-grounded Unity workflow notes

- **Candidate:** [gamedevagent-back](../../handoff/projects/gamedevagent-back-a3cc44c.md)
- **Source root:** `Software Development\gamedevagent-back`
- **Reviewed scope:** CrewAI roles/tasks, generated-file staging, spec comparison, and manual apply helper
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Agent pipeline and tool boundaries

The CrewAI crew wires planner, code generator, evaluator, documenter, gameplay simulator, logic auditor, and meta-engineer roles into a sequential task list. Tools support project navigation, code search, summarization, spec/code diffing, and writing. `SafeFileWriterTool` stages generated output under a `generated/` directory. A separate `review_and_apply.py` helper previews each staged file and asks for a per-file console approval before copying it into a Unity Assets folder.

Source: `src\gamedevagent\crew.py`, `tools\file_writer.py`, `tools\spec_diff.py`, and `tools\review_and_apply.py`.

```python
choice = prompt_user(filename)
if choice == "y":
    apply_file(filename)
elif choice == "v":
    # Show full file, then ask again before applying.
    ...
```

## Boundaries visible in source

- The apply helper's target directory is hard-coded to the Neighborly Sim Unity project path. The human review step exists, but the destination should be project-configured before adapting it.
- The crew task order is sequential; the review/apply helper is a separate script, not shown as an automatic crew task.
- The file writer stages output first, which is a useful separation between generated changes and the live project tree.

## Reuse inference

This project has a clear human gate for applying generated code. A project backpack could adapt the staging-and-review separation for proposed documentation edits or generated implementation snippets.

## Test evidence

Test source was not read; tests were not run in this review.
