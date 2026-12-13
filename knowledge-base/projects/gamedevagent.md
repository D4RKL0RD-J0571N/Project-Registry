# gamedevagent — source-grounded Unity crew notes

- **Candidate:** [gamedevagent](../../handoff/projects/gamedevagent-9a729b0.md)
- **Source root:** `Software Development\gamedevagent`
- **Reviewed scope:** CrewAI agent/task flow, CLI entry point, and tools supplied to the crew
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Crew workflow

`Gamedevagent` defines a master engineer and a QA agent and runs three sequential tasks: setup/plan, code generation, and self-review/refinement. The first task writes `implementation_plan.md`; the final task writes `final_report.md`. The CLI requires a Unity `Assets` path and changes the process working directory to that path before starting the crew.

Source: `src\gamedevagent\crew.py` and `main.py`.

```python
return Crew(
    agents=[self.master_engineer(), self.quality_assurance_agent()],
    tasks=[self.setup_and_plan(), self.code_generation(), self.self_review_and_refine()],
    process=Process.sequential,
    verbose=True
)
```

The two crew agents receive directory/file reading tools; the master engineer also gets a file writer. The repository contains additional custom search/OCR/RAG tools, but they are not registered in the inspected crew definition.

## Reuse inference

The small plan → generate → review sequence is a useful agent workflow skeleton. The code-review step's task context includes code generation, but no separate human approval gate is wired into the inspected crew path.

## Test evidence

Test source was not read; tests were not run in this review.
