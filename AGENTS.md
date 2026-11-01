# AGENTS.md

## Commands

- `npm run dev` / `npm run build` (to `dist/`) / `npm run preview` — Vite
- `npm run lint` — oxlint, but only `rules-of-hooks` + `only-export-components` are enabled (`.oxlintrc.json`); passing lint does not mean much
- No test suite, no typecheck (plain JS). Verify changes with `npm run build` + `npm run lint`

## Stack

React 19 SPA, plain JavaScript/JSX (no TypeScript), React Router 7, Zustand 5, Tailwind 4 via `@tailwindcss/vite` plus hand-written CSS in `src/styles/`. Deployed on Vercel as an SPA (`vercel.json` rewrites all paths to `index.html`).

## Backend / data flow

- One of three sibling repos: `../BigBakeBatter-backend` (Express + MongoDB API, `http://localhost:5050/api` — run it for dev) and `../BigBakeBatter-admin` (admin SPA). Base URL from `VITE_API_BASE_URL` (`.env.example`, default `http://localhost:5050/api`)
- Flow: pages → Zustand stores (`src/store/`) → services (`src/services/`) → API. All network calls go through `services/api.js` (unwraps the `{ data }` envelope, module-level bearer token via `setAuthToken`, throws `Error`s with `.status`/`.details`); endpoint paths live in `services/endpoints.js`
- Backend returns Mongo `_id`, but the frontend uses `id` — pass responses through `withId`/`withIds` (`services/normalize.js`) in service functions; components must not touch `_id`
- `App.jsx` calls `fetchCatalog`, `fetchContent`, `hydrateUser` on mount and blocks rendering behind `AppLoader` until both catalog and content loaded or errored

## Cart model (src/store/cartStore.js)

- Line items keyed by `pid|weightIndex|eggless|message` — same product with different options is a separate line
- Box products (brownies/cupcakes; driven by the category's `isBox` flag) always use weight index 0, no weight picker
- Per-weight prices: go through `weightsForProduct`/`isBox` in `src/data/products.js` (per-weight admin overrides, fall back to multipliers of `base`); don't price lines off `product.base` directly
- Never send prices to the server: cart → `toOrderItems(x)`, totals come from the server `quoteCart`; `estimateTotals` is a client-side estimate only. `MAX_QTY` 50 is a server-side cap

## Routing & structure

- Routes are declared in `src/App.jsx`; each page = folder `src/pages/<Name>/` with `index.js` re-exporting `<Name>.jsx`; unbuilt routes → `pages/ComingSoon.jsx`
- Page components live in `src/components/{sections,product,cart,navigation,modals,common,layout,forms}`; `uiStore` gates overlays (mobile menu, cart drawer, add-ons modal) which `App` closes on every route change
- After login the user goes to Home, not Account

## Admin-editable content

- Page copy, banners, reviews, FAQs, settings are fetched once into `contentStore` at startup; read page copy via `useSection(key)` (`src/hooks/useSection.js`) which merges admin edits over `SITE_DEFAULTS` (`data/siteDefaults.js`) field-by-field and silently ignores wrong-shaped values
- **`data/siteDefaults.js` is generated**: the registry lives in the backend's `src/content/sections.js`; after editing it, run from the backend repo `node scripts/sync-site-defaults.mjs ../BigBakeBatter/src/data/siteDefaults.js`. Never hand-edit the generated file — it would be overwritten
- Admin uploads are stored as relative `/uploads/...` paths served by the API origin (base URL minus `/api`) — display them through `resolveImg` (`src/utils/img.js`); absolute URLs pass through
- Long admin copy renders via `RichText` (`components/common/RichText.jsx`): blank line = paragraph, `## ` = heading, `- `/`* ` = bullets, `[label](href)` inline links; `fill()` (`utils/fill.js`) expands `{name}` placeholders in admin copy

## Gotchas

- `WEIGHTS_DEF` in `data/products.js` is duplicated in the backend's `src/utils/pricing.js` — server-side pricing uses its own copy, so changing default weights/multipliers means editing both
- `src/data/` is leftover from the mock build, but not dead: `data/products.js` still exports helpers (`weightsForProduct`, `isBox`) that `cartStore` imports — check a file is a live helper vs static data before editing
- `.notes/` (untracked) holds the owner's running to-do list of feature requests; useful context for what's in flight
- `src/festive/` is the seasonal theme system (current: Diwali) mounted via `FestiveRoot`; `src/utils/share.js` handles product sharing; hooks in `src/hooks/`
