# Portfolio Site — source-grounded system notes

- **Candidate:** [portfolio-site](../../handoff/projects/portfolio-site-e1f9bcc.md)
- **Source root:** `Business Profile Creation\portfolio-site`
- **Reviewed scope:** content state, local persistence, schema validation, and server-side GitHub save endpoint
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Editable content state

`ContentProvider` owns projects, timeline entries, gallery items, section order, and global settings. It initializes from bundled JSON, restores local storage when the saved content version and expected project/timeline anchors match, and writes each state group back to local storage when it changes. The provider exposes add, update, delete, and reorder operations for the editable collections.

Source: `src\context\ContentContext.jsx`.

```jsx
const updateProject = (id, updatedData) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updatedData } : p));
};

useEffect(() => {
    localStorage.setItem('portfolio_projects', JSON.stringify(projects));
}, [projects]);
```

## Content validation and remote save

`src\utils\validation.js` defines Zod schemas for projects, settings, gallery items, timeline entries, and the complete content configuration. The serverless `api/save-content.js` accepts POST requests, checks the submitted password against an environment variable, and uses a GitHub token to write the selected JSON file through GitHub's Contents API.

Source: `src\utils\validation.js` and `api\save-content.js`.

```js
export const projectSchema = z.object({
    id: z.string().min(1, "ID is required"),
    title: z.string().min(1, "Title is required"),
    category: z.string().min(1, "Category is required"),
    featured: z.boolean(),
    tags: z.string().or(z.array(z.string())),
    description: z.string()
});
```

The registry review read the validation definitions and save handler, but did not trace every editor/import path to establish exactly when each schema is applied.

## Boundaries visible in source

- Local persistence is browser-local; remote GitHub persistence is a separate server endpoint.
- Project restoration is gated by a content version and a known data anchor. A mismatch falls back to bundled project data; this is a compatibility gate, not a general migration system.
- The endpoint receives a relative path from the request body and uses it in a GitHub Contents API URL. The review did not trace client-side path restrictions or deployment configuration.

## Reuse inference

This is a useful content-management pattern for small static sites: editable JSON-backed state, browser persistence for immediate edits, and a server-side commit endpoint for publishing. A future registry or backpack UI could adapt the versioned-content pattern, but should define imports, schema validation points, access controls, and conflict behavior explicitly.

## Test evidence

Test files were detected in the project tree, but test source was not read and tests were not run in this review.
