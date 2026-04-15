# Notes

## Future improvements

### Routing
Add route-driven detail views (`/incidents/:id`) so individual incidents are directly linkable and browser back/forward navigation works as expected. A library like React Router or TanStack Router fits the current Vite + React setup well.

### Real API integration
Replace the in-memory mock with a real HTTP client. Introduce request cancellation via `AbortController` so in-flight fetches are cleaned up when a component unmounts or a new request fires. Add typed response parsing (e.g. Zod) at the API boundary so runtime shape mismatches surface early.

### Optimistic updates with reconciliation
`setStatus` currently mutates local state only. A real implementation should fire a PATCH/PUT, roll back on failure, and reconcile the local copy against the server response to avoid state drift.

### Pagination or virtualisation
The list renders all incidents in one pass. For large datasets, replace the flat list with a virtualised renderer (e.g. TanStack Virtual) or add server-side pagination to keep initial payload size small.

### Persistent filter state
Active filters are reset on every page load. Persist them in the URL query string (`?status=open&severity=high`) so users can share filtered views and refreshing keeps context.

### Skeleton loaders
Replace the single blocking spinner with per-row skeleton placeholders so the layout is stable during load and perceived performance improves.

### Polling / real-time updates
Add optional polling (`setInterval` with cleanup) or a WebSocket/SSE connection so incident status changes made by others appear without a manual refresh.

### Sorting
Allow the list to be sorted by severity, opened-at, or last-updated. A sort step can be added to `applyFilters` in `incidentUtil.ts` without touching any component.

### Better error granularity
The error state shows a single message. Distinguish between network errors, server errors (4xx/5xx), and timeout errors so the retry prompt can be more actionable.

### Theming
Centralise the colour palette and spacing scale as typed JavaScript constants or CSS custom properties rather than raw hex values scattered across style files, making global visual changes a single-file edit.

### Keyboard shortcuts
A command palette or shortcut layer (e.g. `R` = refresh, `Esc` = close detail, `↑↓` = navigate list) would speed up triage workflows for keyboard-heavy users.

### Internationalisation (i18n)

Introduce `react-i18next` and extract every user-facing string into locale JSON files under `src/locales/<lang>/`. Key decisions:

- Namespace translations by feature module (`common.json`, `incident.json`, `filters.json`) so files stay small and tree-shakeable.
- Detect locale from `navigator.language` on startup with a stored user override in `localStorage`.
- Replace `new Intl.DateTimeFormat(…)` calls in `incidentUtil.ts` with a shared `formatLocalDate(date, locale)` helper that reads the active locale from the i18n context — this keeps all locale-sensitive formatting in one place.
- Add a `SUPPORTED_LOCALES` constant in `constant/` so components never hard-code locale codes.
- Provide a language switcher component in the header as a future dropdown; wire it to `i18n.changeLanguage()`.

### Lazy loading

Defer the `Incident` feature module from the initial bundle using `React.lazy` + `Suspense`:

- Wrap the default export of the feature root in `React.lazy(() => import('components/Incident'))` inside `App.tsx`.
- Wrap the lazy component in `<Suspense fallback={<Loading />}>` so the existing spinner doubles as the code-split boundary fallback.
- Once route-level navigation is added, split at the route boundary instead — each route gets its own dynamic `import()`.
- Use `IncidentDetail` as the next candidate for a nested lazy split because it renders only when a row is selected.
- Add `/* webpackChunkName: "incident-detail" */` (or Vite `/* @vite-ignore */` inline comment) on imports where explicit chunk names improve debugging.
- Validate bundle impact with `vite build --report` before and after to confirm the initial chunk shrinks meaningfully.

### AI-assisted development workflows

A collection of conventions and tooling that make AI tools (Copilot, review bots, commit helpers) more effective on this project.

**Conventional commits**
- Enforce the [Conventional Commits](https://www.conventionalcommits.org/) spec via `commitlint` + `husky` pre-commit hook.
- Add a `.gitmessage` template at the project root with scope hints.
- Copilot commit message suggestions align well to this spec, so consistent scope names improve suggestions.

**PR description template**
- Add `.github/pull_request_template.md` with sections: `## Summary`, `## Changes`, `## Testing done`, `## Screenshots / recordings`, `## AI review checklist`.
- The AI checklist should ask: accessibility touched? styles properly scoped? no new raw hex values? TypeScript strict? relevant unit/component test updated?

**Branch naming convention**
- `feature/<short-slug>` for new features, `bugfix/<short-slug>` for bug fixes, `docs/<short-slug>` for documentation-only changes.
- Consider a `branch-name-lint` script in the `pre-push` hook to block branches that do not match the pattern.

**CODEOWNERS**
- Add `.github/CODEOWNERS` mapping style files (`src/styles/`) and the hooks layer (`src/hooks/`) to specific reviewers so changes in those areas always get the right eyes.

**CI gate (GitHub Actions)**
- Create `.github/workflows/ci.yml` that runs on every PR: `lint → typecheck → test → build`.
- Include a Lighthouse CI step once real routing and a deployed preview URL exist.
- Cache `node_modules` with `actions/cache` keyed on `package-lock.json` hash to keep the pipeline fast.

### SonarQube local configuration

Add first-class SonarQube support so code quality and security gates run locally before any server-side check.

Run `npm run sonar` after the test suite generates.
---

## Testing strategy

### Unit tests — logic and hooks

**Tool:** Vitest + React Testing Library

- `applyFilters` in `incidentUtil.ts` — pure function, cover every filter dimension and their combinations, search normalisation, empty results.
- `formatDate` in `incidentUtil.ts` — valid ISO strings, malformed input fallback.
- `useIncidents` — mock `fetchIncidents` with `vi.mock`; assert loading → success and loading → error transitions; assert `reload()` triggers a second fetch; assert `setStatus()` updates the correct incident without touching others. Use `vi.useFakeTimers` to control the artificial delay.

### Component tests — rendering and interaction

**Tool:** React Testing Library, `userEvent`

- `IncidentFilters` — typing in search calls `onChange` with updated `search`; changing each dropdown calls `onChange` with the correct field updated.
- `IncidentList` — renders all passed incidents; clicking a row calls `onSelect` with the correct id; selected row has `aria-current="true"`.
- `IncidentDetail` — renders all metadata fields; changing the status select calls `onStatusChange`; close button calls `onClose`; focus moves to close button when `incident` prop changes.
- `ErrorState` — displays the message; retry button calls `onRetry`; absent when `onRetry` is not provided.
- `Loading` — spinner and message are rendered; `role="status"` is present.
- `NoResultFound` — renders custom `title` and `details` props; falls back to defaults when omitted.

### Integration tests — full dashboard flow

**Tool:** React Testing Library rendering `<App />`

- On mount, loading state is shown then replaced by the incident list after the mock fetch resolves.
- Typing in the search input filters the list in real time.
- Selecting status/severity/service dropdowns reduces the list to matching rows.
- Clicking an incident row renders the detail panel with correct data.
- Changing the status select in the detail panel updates the pill in the list immediately.
- Triggering "Simulate load error" then clicking Retry recovers to the success state.
- When all filters match zero incidents, `NoResultFound` is displayed.

### Accessibility tests

**Tool:** `jest-axe` or `vitest-axe` run inside the same test suite

- Run `axe` on the fully-loaded dashboard and assert zero violations.
- Run `axe` on the error state (triggered via the failure toggle).
- Run `axe` on the detail panel open state.

### End-to-end tests

**Tool:** Playwright

- Full load → filter → select → update status flow in a real browser.
- Keyboard-only navigation: tab to filters, type search, arrow to list, open detail, close with Esc or close button.
- Responsive layout: assert the grid switches to single-column at 960 px viewport width.
