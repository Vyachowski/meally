# Meally

Meal-prep planner (Harvard Plate, weight goals, offline-first PWA).
Extends global `AGENTS.md` with repo-specific rules only.

## Worktrees & Workflow

- Create worktrees as siblings in `../worktrees/<name>`:
  `git worktree add ../worktrees/<name> -b <branch>`
- In a new worktree, run `npm ci` and copy `apps/api/.env` and `apps/web/.env` from the main clone.
- `compose.yaml` pins `name: meally`, so every worktree shares `meally-db-1` (`127.0.0.1:5434`).
- Merge PRs into `main` with rebase (`gh pr merge --rebase --delete-branch`). `npm run check` runs in `pre-commit`.

## Architecture Boundaries

- `packages/contracts` (`@meally/contracts`): pure TypeScript + Zod with zero Node or DOM dependencies; exports `./src/index.ts` directly with no build step.
- `apps/api`:
  - `core/` — pure domain logic (no DB, HTTP, or `Date.now()`).
  - `db/` — Drizzle schema and SQL queries only.
  - `services/` — transactions, clock, and orchestration between `db/` and `core/`.
  - `routes/v1/` — thin Fastify HTTP adapters.
- `apps/web`: keep `/dev/ui` gated behind `import.meta.env.DEV` so `npm run check:bundle` strips `DEV_UI_MARKER` from production builds.

## Toolchain & Conventions

- Node 26 executes `.ts` natively (no `tsx`): write erasable TypeScript syntax and explicit `.ts` import extensions.
- Keep runtime dependencies in each workspace's `package.json`; root `package.json` holds shared `devDependencies` only.
- Co-locate tests next to source files (`*.test.ts`).
- Add `GLOSSARY.md` and `docs/adr/` lazily when real decisions or terms need recording — no speculative scaffolding.
