# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — production build to `dist/`
- `npm run lint` — oxlint (config in `.oxlintrc.json`; only rules-of-hooks and only-export-components are enabled)
- `npm run preview` — serve the built bundle

There is no test suite. Plain JavaScript/JSX (no TypeScript), React 19, React Router 7, Zustand 5, Tailwind 4 (via `@tailwindcss/vite`) plus hand-written CSS in `src/styles/`.

## Architecture

BigBakeBatter is a bakery e-commerce SPA (cakes, brownies, cupcakes, custom/corporate cakes) deployed on Vercel (`vercel.json` rewrites everything to `index.html`). It talks to a separate REST backend; the API base URL comes from `VITE_API_BASE_URL` (see `.env.example`, defaults to `http://localhost:5050/api`).

### Data flow: pages → stores → services → API

- **`src/services/`** — all network access. `api.js` wraps `fetch`, unwraps the `{ data }` envelope, holds the module-level bearer token (`setAuthToken`), and throws `Error`s carrying `status`/`details`. Paths live in `endpoints.js`; per-domain files (`productService`, `orderService`, `userService`, …) call `api.get/post/...`.
- **`normalize.js`** — the backend returns Mongo `_id`, but the whole frontend uses `id`. Service functions must pass responses through `withId`/`withIds`; don't touch components to deal with `_id`.
- **`src/store/`** — Zustand stores hold app state and call services. `App.jsx` kicks off `fetchCatalog`, `fetchContent` and `hydrateUser` on mount and shows `AppLoader` until catalog and content have loaded (or errored). `userStore` persists the JWT in `localStorage` (`bbb_token`) and primes `api.js` at module load; `uiStore` controls overlays (mobile menu, cart drawer, add-ons modal) which `App` closes on every route change.
- **`src/data/`** — static data left over from the mock build, but still used for helpers and shapes (e.g. `weightsForProduct`, `isBox` in `data/products.js` are used by `cartStore`). Check whether a file is a live source or just helpers before editing it.

### Cart model

`cartStore` line items are keyed by `pid|weightIndex|eggless|message`, so the same product with different weight/eggless/message options is a separate line. Boxes (`isBox`) always use weight index 0. Prices come from per-weight options (recent commit added per-weight price overrides), so price logic goes through the helpers in `data/products.js`, not `product.base` directly.

### Routing and pages

Routes are declared in `src/App.jsx`. Each page is a folder under `src/pages/<Name>/` with an `index.js` re-export of `<Name>.jsx`; page-specific sections/modals sit in `src/components/{sections,product,cart,navigation,modals,common,layout,forms}`. Unbuilt routes use `pages/ComingSoon.jsx`. After login the user is redirected to Home, not Account.

### Misc

- `.notes/` (untracked) holds the owner's running to-do list of feature requests; useful context for what's in flight.
- `src/utils/share.js` handles product sharing; `src/hooks/` has `useHeroSlider`, `useEscapeToClose`, `useReveal`.
