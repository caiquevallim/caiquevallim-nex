## Architecture Overview

This Angular 19 app implements a purchase requests dashboard with a scalable, modular structure. It favors standalone components, typed interfaces, signals-based state, and SOLID separation across `core/`, `features/`, and `shared/` layers.

### Project Structure (High-level)
- `src/app/core/`
  - `components/`: cross-route UI (e.g., `sidebar`, `toolbar`)
  - `interfaces/`: app-wide interfaces (e.g., `TaskItem`)
  - `types/`: app-wide types (e.g., `TaskStatus`, `TaskPriority`)
  - `services/`: app-wide services (e.g., `options.service`, `session-storage.service`)
- `src/app/features/`
  - `tasks/`: feature module (page + components + services)
    - `components/`: `table/`, `cards/`, `task-form/` (generic modal composition), `create-task/`, `edit-task/`
    - `services/`: `tasks.service` (data + filtering/sorting + persistence)
- `src/app/shared/`
  - `components/`: `pill/`, `select/` (CVA), `autocomplete-dropdown/` (CVA)
  - `pipes/`: `status-class`, `priority-class`
- `src/app/features/empty/`: simple empty-state page

### Key Decisions
- Standalone components: Faster composition and lazy-loading without NgModules.
- Signals for state: `computed` + `signal` to power derived state (filters, pagination).
- Separation of concerns:
  - `core`: cross-cutting concerns (types, interfaces, shell UI, cross-feature services)
  - `features`: vertical slices (tasks UI + logic)
  - `shared`: reusable UI primitives (CVA inputs, pipes, small components)
- Theming: SCSS with CSS variables (enterprise white theme), BEM class naming, responsive breakpoints.
- Routing: root empty page (`/`) and lazy-loaded `tasks` page.
- Mock data via assets mapping; `TasksService` normalizes and persists to `sessionStorage` for a DB-like experience.
- Accessibility: semantic markup, button labels, aria attributes on table headers, keyboard dismissal in autocomplete.

### Data Flow & Persistence
- `TasksService`:
  - Loads from `sessionStorage` first; if empty, fetches `assets/mock/tasks.mock.json` and caches.
  - Exposes `tasks`, `statuses`, and filtering/sorting helpers.
  - Simulates load durations for initial load and create/update operations; exposes `isLoading` for skeletons.
- `UsersService`: loads users (for assignee/requester) from the same mock asset.
- `OptionsService`: central provider for static option lists (status, priority) for forms.
- Forms: Reactive Forms in modals; CVA inputs (`app-select`, `app-autocomplete-dropdown`) integrate cleanly with form controls.

### UI & Responsiveness
- Table on `md`/`lg`; card layout on `sm/s` with optimized content.
- Sidebar collapses titles to icons on small screens; toolbar fixed at top (static across routes) with requester info.
- Skeletons show while `isLoading` is true; during edits, rows retain layout and use a skeleton class.

### Reuse & Composition
- Generic task form modal (`app-task-form-modal`) used by `create` and `edit` wrappers to avoid duplication.
- Shared CVA components:
  - `app-select`: generic dropdown (value access, disabled state, placeholder)
  - `app-autocomplete-dropdown`: async-friendly, searchable options with optional logo
  - `app-pill`: unified rendering of status/priority pills (with class pipes)
- Pipes (`statusClass`, `priorityClass`) encode display mapping in one place.

### Conventions
- Filenames for shared components prefer short names (e.g., `select.ts`, `select.html`, `select.scss`).
- BEM for styles; isolate component styles next to components.
- Types in `core/types`; interfaces in `core/interfaces`.
- Services provided in root; feature services live under their feature.

## Scaling & Future Refinements

### If the app grows
- State management
  - Promote `TasksService` to a signals store or adopt NgRx Signals Store for advanced flows (effects, entity adapters, router-store).
  - Introduce query layer (e.g., TanStack Query for Angular) if data becomes server-driven with caching and invalidation.
- Data & API
  - Replace mock/assets with real API; add HTTP interceptors for auth, retry/backoff, and error normalization.
  - Add DTO mappers and zod/io-ts validation at the edges.
  - Move persistence from `sessionStorage` to IndexedDB for offline capability.
- Performance
  - Virtualize table rows for large datasets.
  - Defer/lazy-load heavy components; leverage image optimization and `NgOptimizedImage`.
  - Audit change detection; ensure all components use `OnPush` where appropriate.
- Design System
  - Extract tokens to a single `tokens.scss` and generate themes; consider CSS variables driven by a DS package.
  - Build a Storybook for `shared/components` to harden APIs and accessibility.
- Accessibility & i18n
  - Expand ARIA on custom controls; keyboard navigation and focus management across modals.
  - Introduce Angular i18n or Transloco; externalize copy.
- Testing & Tooling
  - Add unit tests for services, pipes, and CVAs (status/priority/select/autocomplete).
  - Add e2e tests for create/edit flows with Cypress or Playwright.
  - Lint rules for filename conventions and import boundaries (Nx or TsLint-like constraints with ESLint plugins).

### Refactor Ideas
- File hygiene
  - Eliminate any lingering legacy files (`tasks.table.ts` variants) and ensure one source of truth for each component.
  - Standardize shared component folder names (`autocomplete` under `shared/components/autocomplete/`).
- Forms & CVA
  - Promote `app-select` and `app-autocomplete` to a `shared/forms/` package with consistent APIs (value/label keys, async loaders, loading states, clear buttons).
- Skeletons
  - Centralize skeleton primitives in a `shared/skeleton/` component for reuse (rows, cards, inputs) rather than inline styles.
- Theming
  - Extract repeated color maps (status/priority) into tokens and generate class maps from a single config.

## How to Work With the Codebase
- Add a new feature: create a folder under `features/<feature>/` with a `*.page.ts` and colocated `components/`, `services/`.
- Add an app-wide type/interface: use `core/types` or `core/interfaces`.
- Add reusable UI: place in `shared/components/` (standalone, CVA-friendly if form-related).
- Add static option sets: extend `core/services/options.service.ts`.
- Use the pipes for pill classes; avoid duplicating mapping logic inside components.


