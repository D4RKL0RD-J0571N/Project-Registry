# OmniFetch — source-grounded job workflow notes

- **Candidate:** [OmniFetch](../../handoff/projects/omnifetch-24b43df.md)
- **Source root:** `Software Development\OmniFetch`
- **Reviewed scope:** job state model, JSON persistence, concurrent download worker, and completion status flow
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Job and item state

`Job` records a job ID, lifecycle status, timestamps, input URLs, overall progress, per-item records, and metadata. Each `JobItem` tracks its URL, provider, resolved URL, local path, progress, error, retry count, and item status. `JobManager` loads and saves the collection as `jobs.json`; a thread lock guards mutations and persistence writes.

Source: `core\job.py` and `core\job_manager.py`.

```python
class JobStatus(enum.Enum):
    QUEUED = "QUEUED"
    RUNNING = "RUNNING"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"
    CANCELLED = "CANCELLED"
    PARTIAL = "PARTIAL"
```

`create_job()` creates one item record per submitted URL and persists the new job. Progress updates locate items by URL and update only supplied fields.

## Worker flow

`Worker.run_job()` marks the job running, resolves URLs, downloads resolved items through a configured `ThreadPoolExecutor`, updates progress under a lock, then extracts downloaded archives sequentially. It ends as Completed when all items completed, Partial when at least one completed, or Failed when none completed. A cancelled job is checked before each download and again before the final status transition.

Source: `core\worker.py`.

```python
if completed_count == total_items:
    self.job_manager.update_job_status(job_id, JobStatus.COMPLETED)
elif completed_count > 0:
    self.job_manager.update_job_status(job_id, JobStatus.PARTIAL)
else:
    self.job_manager.update_job_status(job_id, JobStatus.FAILED)
```

## Boundaries visible in source

- Persistence is a JSON file, not a database. The loader resets to an empty job map if JSON decoding or a required key fails.
- Download concurrency is bounded by configuration; archive extraction is performed after downloads in a sequential loop.
- The record shape supports retries and cancellation, but this review did not trace every provider's retry policy or cancellation behavior while an extraction is already running.

## Reuse inference

This is a reusable pattern for long-running tasks: persist explicit job/item state, expose progress, allow cancellation, and represent partial success separately from total failure. The same structure could track a future project-analysis/indexing job without making the analyzer itself own UI state.

## Test evidence

Test files are present in the source tree, but their assertions were not read and tests were not run in this review.
