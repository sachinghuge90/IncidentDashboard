# Incident Dashboard

A React + TypeScript + Vite single-page application for triaging mock incidents — filter, search, inspect details, and update status locally.

---

## Running locally

**Prerequisites:** Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`). Open it in your browser.

### Other scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | TypeScript type-check then production build to `dist/` |
| `npm run preview` | Serve the `dist/` build locally |
| `npm run lint` | Run ESLint across the project |

---

## Folder structure

```
src/
├── api/
│   └── incidentsApi.ts          # In-memory mock API with simulated latency and failure toggle
│
├── components/
│   ├── ErrorState/              # Screen error banner (role="alert")
│   ├── Loading/                 # Screen loading spinner (aria-live)
│   ├── NoResultFound/           # Empty-state message when filters match nothing
│   │
│   └── Incident/                # Primary feature module
│       ├── Incident.tsx         # Root container — wires hook, filters, layout
│       ├── incidentConstant.ts  # DEFAULT_FILTERS, STATUS_OPTIONS, SEVERITY_OPTIONS
│       ├── incidentProps.ts     # Shared prop types for list and filter components
│       ├── incidentTypes.ts     # Incident, IncidentStatus, IncidentSeverity, FilterValues
│       ├── incidentUtil.ts      # applyFilters, formatDate helpers
│       ├── index.ts             # Public re-export
│       │
│       ├── IncidentDetail/
│       │   ├── IncidentDetail.tsx          # Detail panel — selected incident info + status update
│       │   ├── IncidentDetail.styles.ts    # Scoped styled-components for the detail panel
│       │   ├── incidentDetailConstant.ts   # STATUS_OPTIONS used inside the detail view
│       │   ├── incidentDetailProps.ts      # Props type for IncidentDetail
│       │   └── index.ts
│       │
│       ├── IncidentFilters/
│       │   ├── IncidentFilters.tsx         # Search input + status / severity / service selects
│       │   ├── IncidentFilters.styles.ts   # Scoped styled-components for the filter bar
│       │   └── index.ts
│       │
│       └── IncidentList/
│           ├── IncidentList.tsx            # Scrollable list of incident row buttons
│           ├── IncidentList.styles.ts      # Scoped styled-components for list rows
│           └── index.ts
│
├── hooks/
│   └── useIncidents.ts          # Async data hook — load/error/success state, reload, setStatus
│
├── styles/
│   ├── global.styles.ts         # GlobalStyle — :root, body reset, h1 baseline
│   ├── layout.styles.ts         # Dashboard shell, header, panel, two-column grid
│   └── shared.styles.ts         # Cross-component atoms: UiButton, UiState, SurfaceCard, Pills, Select
│
├── types/
│   └── commonTypes.ts           # Reserved for additional shared domain types
│
├── App.tsx                      # Mounts GlobalStyle + DashboardShell + <Incident />
└── main.tsx                     # React root, StrictMode
```

---

## Code structure

### Data layer

**`src/api/incidentsApi.ts`**

Holds six hard-coded `Incident` objects. `fetchIncidents()` adds a 650 ms artificial delay then returns a `structuredClone` of the array so callers cannot mutate the source. `setFailNextIncidentsFetch(true)` makes the next call throw, letting you exercise the error UI without a real backend.

**`src/hooks/useIncidents.ts`**

The only place that calls the API. Manages a `LoadState` of `"idle" | "loading" | "success" | "error"`, exposes `reload()` to retry, and `setStatus()` to apply a status change optimistically in local React state. Both the incident list and detail panel consume the same hook data so they stay in sync automatically.

---

### Styling

All styles use **styled-components** — no CSS files. Transient props (prefixed `$`) handle boolean variants to avoid leaking non-HTML attributes to the DOM.

| Layer | File | Contents |
|---|---|---|
| Global | `styles/global.styles.ts` | CSS reset, `:root` tokens, `body` background |
| Layout | `styles/layout.styles.ts` | Shell, header, two-column responsive grid, panel |
| Shared atoms | `styles/shared.styles.ts` | `UiButton`, `UiState`, `SurfaceCard`, `Select`, severity/status pills, focus ring |
| Component-scoped | `*.styles.ts` beside each component | Styles used only by that component |

---

### Path aliases

Vite and TypeScript are both configured with the following aliases so imports stay clean across the tree:

| Alias | Resolves to |
|---|---|
| `api/*` | `src/api/*` |
| `components/*` | `src/components/*` |
| `hooks/*` | `src/hooks/*` |
| `styles/*` | `src/styles/*` |
| `types/*` | `src/types/*` |

---

### Component responsibilities

| Component | File | Role |
|---|---|---|
| `App` | `App.tsx` | Root — injects global styles and mounts `<Incident />` |
| `Incident` | `Incident/Incident.tsx` | Feature orchestrator — owns filter/selection state and renders the two-panel layout |
| `IncidentFilters` | `IncidentFilters/` | Controlled filter bar — search input and status / severity / service dropdowns |
| `IncidentList` | `IncidentList/` | Scrollable list of incident row buttons with selection highlighting |
| `IncidentDetail` | `IncidentDetail/` | Selected incident metadata, description, and inline status update |
| `ErrorState` | `ErrorState/` | Full-width error banner with optional retry action |
| `Loading` | `Loading/` | Full-width spinner shown during data fetch |
| `NoResultFound` | `NoResultFound/` | Empty state when active filters match zero incidents |

---

### Accessibility

- Semantic landmark elements (`<header>`, `<main>`, `<section>`, `<dl>`) throughout.
- All controls have visible labels tied via `htmlFor` / `id`.
- List rows are `<button>` elements with `aria-current` to indicate selection.
- Error state uses `role="alert"`; loading state uses `aria-live="polite"`.
- Focus moves to the detail panel's close button when a new incident is selected.
- All interactive elements have a `focus-visible` outline (3 px solid `#4f88d8`).

