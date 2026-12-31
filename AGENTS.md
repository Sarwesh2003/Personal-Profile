# AGENTS.md

## Commands
- `npm run dev` — Start Express via `tsx server/index.ts` with Vite HMR middleware. Serves API + client on `PORT` (default `1090`; Replit sets `5000`). `NODE_ENV=development`.
- `npm run build` — `vite build` (client → `dist/public`) then esbuild bundles `server/index.ts` → `dist/index.js`. Required before `start`.
- `npm start` — `NODE_ENV=production node dist/index.js`. Serves `dist/public` statically; fails if `dist/public` is missing.
- `npm run check` — `tsc` (`noEmit`, strict). Aliases: `@/*` → `client/src/*`, `@shared/*` → `shared/*`.
- `npm test` — `vitest run` (jsdom, globals, setup `client/src/test/setup.ts`). Single file: `npx vitest run client/src/components/stat-counter.test.tsx`.
- `npm run db:push` — `drizzle-kit push`. Requires `DATABASE_URL` (postgresql). Schema: `shared/schema.ts`.

## Architecture
- `client/` — React 18 + Vite. Entry `client/src/main.tsx` → `App` into `#root`. Tailwind + shadcn/ui (`components.json`, CSS vars in `client/src/index.css`, `darkMode: class`).
- `server/` — Express. `server/index.ts`: registers routes, error handler, Vite middleware (dev) / static serving (prod), listens on `PORT`. `server/routes.ts`: `POST /api/contact` (Zod via `insertContactSchema` from `@shared/schema`), `GET /api/contacts`. `server/storage.ts`: in-memory `MemStorage` (no DB wired by default). `server/vite.ts`: `serveStatic` throws if `dist/public` missing.
- `shared/` — Drizzle `contacts` schema, imported by server via `@shared/schema`.

## Gotchas / conventions
- No ESLint/Prettier configured; only `tsc` via `npm run check`.
- One test file exists: `client/src/components/stat-counter.test.tsx`. It mocks framer-motion's `requestAnimationFrame`/`performance.now` with a hoisted clock; the CGPA test needs fresh frame state (`clock.reset()` in `beforeEach`).
- Dev server defaults to port `1090`, not `5000` (`.replit` overrides to `5000`).
- Vite Replit plugins only load when `REPL_ID` is set; they break local HMR — don't add them locally.
- `drizzle.config.ts` throws if `DATABASE_URL` is unset, but only when drizzle-kit runs (not during `build`/`dev`).
- Build outputs: `dist/public` (client), `dist/index.js` (server). `dist/` is gitignored.
- Vercel: `/api/*` → `dist/index.js` (`@vercel/node`), static → `dist/public`.
