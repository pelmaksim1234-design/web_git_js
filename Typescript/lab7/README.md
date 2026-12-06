# NOURISH - Recipe Planner

A responsive Vue 3 recipe discovery and meal planning SPA based on the DummyJSON Recipes API.

## Run

Requires Node.js 22.22 or newer.

```bash
npm install
npm run dev
npm run type-check
npm run lint
npm run build
```

## Features

- Recipe catalog with debounced search, cuisine filtering, sorting and pagination
- Dynamic recipe detail route and shareable query parameters
- Favorites and meal plan persisted with Pinia
- Zod/VeeValidate forms, pending and success states
- Loading, error, empty and retry states
- Lazy routes, transitions, dark theme persistence and PrimeVue integration

## Architecture

The project follows Feature-Sliced Design:

- `app` - application shell, router and providers
- `pages` - route-bound screens
- `features` - recipe filtering and favorite actions
- `entities/recipe` - recipe API repository, models, composables and UI
- `entities/meal-plan` - persistent client-owned meal plan
- `shared` - HTTP client and reusable UI components

Server state is loaded by repositories/composables. UI-owned favorites and meal plans are stored in Pinia with persisted state.
