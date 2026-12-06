# MOTION - Workout Planner

MOTION is a React 19 workout planning SPA for discovering exercises and building a personal weekly training plan.

## Features

- Exercise catalog with search, category filtering, sorting, and pagination
- Dynamic exercise detail routes
- Personal plans and weekly exercise scheduling
- Workout completion tracking
- Zod-validated forms with React Hook Form
- Persistent Zustand client state and persisted light/dark theme
- Persisted Ukrainian/English interface language with localized API exercise names
- Lazy-loaded routes, loading/error/empty states, retry actions, and mutation pending states

## Run locally

Requirements: Node.js 22.22 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

```bash
npm run lint
npm run build
npm run preview
```

## API

The server-side exercise and category data comes from the public [wger API](https://wger.de/). A feature repository maps API response shapes into UI models.

## Architecture

The project uses a feature-first structure:

- `src/features/workouts` - API types, Repository, TanStack Query hooks
- `src/features/plans` - client-owned plan state, persistence, and Zod schemas
- `src/pages` - route-level screens
- `src/components` - reusable status and exercise UI
- `src/layouts` - application shell and navigation

TanStack Query owns server state (exercise/category cache and async retries). Zustand owns client/UI state (plans, completion flags, and theme), persisted with `localStorage`. The repository is the only module that knows Wger HTTP response formats.
