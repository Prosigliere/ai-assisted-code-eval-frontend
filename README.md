# AI Assisted Code Eval - Frontend

React + TanStack Router frontend for AI-assisted code evaluation platform.

## Deployed Environment

The hackathon demo is live at:

**https://ai-assisted-code-eval-frontend.onrender.com**

- **Sign in with a Prosigliere Google account.** The backend rejects tokens
  from any other domain (`AUTH_ALLOWED_DOMAIN` is enforced server-side).
- **The first request after the app has been idle is slow** (typically 30–60s,
  sometimes longer). The backend runs on Render's free web-service tier,
  which spins the container down after ~15 minutes of inactivity; the next
  request has to wait for it to cold-start. Subsequent requests are fast.

## Requirements

- Node.js 22 (the version CI builds against)
- pnpm (pinned via `packageManager` in `package.json`)

## Installation

```bash
pnpm install
```

## Environment

Copy the example env file and adjust as needed:

```bash
cp .env.example .env
```

- **`VITE_API_BASE_URL`** — base URL of the backend API. Defaults to
  `http://localhost:3000` if unset. Set it to the production API URL
  (`https://…`) for deployed builds.

If you don't have a backend running, use [mock mode](#mock-mode) instead.

## Development

```bash
pnpm dev
```

The app will be available at http://localhost:5173. This expects a backend
reachable at `VITE_API_BASE_URL`.

### Mock mode

Run the app against an in-browser [MSW](https://mswjs.io) mock server with
seeded data — no backend required:

```bash
pnpm dev:mock
```

- Implemented in `src/mocks/` (request handlers and seed data).
- Enabled via Vite's `mock` mode; the gate in `src/main.tsx` also requires
  `import.meta.env.DEV`, so mock mode **cannot** end up in a production
  build.
- The e2e suite runs against this mock server automatically.

## Build

```bash
pnpm build
```

Compiled code will be in the `dist` directory.

## Preview Production Build

```bash
pnpm preview
```

To preview against a local backend, set `VITE_API_BASE_URL` for the build:

```bash
VITE_API_BASE_URL=http://localhost:3000 pnpm build && pnpm preview
```

## API Client Generation (Orval)

The project uses [Orval](https://orval.dev) to generate type-safe API clients, React Query hooks, and TypeScript types from an OpenAPI specification.

- The OpenAPI spec lives at `openapi/spec.yaml` and is a temporary hand-written stand-in until the backend emits one via `@nestjs/swagger`.
- `src/api/generated.ts` is auto-generated and **must not be edited by hand**.

### Regenerate the API client

```bash
pnpm api:generate
```

### Point at a different spec

```bash
# Remote URL
ORVAL_SPEC=https://backend.example.com/api-json pnpm api:generate

# Different local file
ORVAL_SPEC=./path/to/other.yaml pnpm api:generate
```

## Code Quality

These are all enforced in CI.

```bash
pnpm typecheck     # tsc, no emit
pnpm lint          # eslint, fails on warnings
pnpm format:check  # prettier (use `pnpm format` to write)
```

## Tests

```bash
pnpm test           # unit tests (Vitest), single run
pnpm test:watch     # unit tests in watch mode
pnpm test:coverage  # unit tests with coverage (thresholds enforced)
pnpm test:e2e       # end-to-end tests (Playwright, against mock mode)
pnpm test:e2e:ui    # Playwright in interactive UI mode
```

## Deployment

Production is a **Render static site** managed as a Blueprint from
[`render.yaml`](./render.yaml) (build command, SPA rewrite, security headers,
and required env vars).

Deploys are **CI-gated**: `render.yaml` sets `autoDeploy: false`, so the only
path to production is [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml),
which fires the Render deploy hook **after CI passes on `main`** (typecheck,
lint, unit tests, build, and e2e). Pushing to `main` alone does not deploy,
and there is nothing to run locally — merging to `main` with green CI ships it.

To change build / headers / routing, edit `render.yaml` and merge to `main`;
never hand-edit these in the Render dashboard or it will drift from the
Blueprint.

### One-time service setup

1. Render Dashboard → **New → Blueprint**, connect this repo. Render reads
   `render.yaml` and creates the `ai-assisted-code-eval-frontend` static site.
2. When prompted, set **`VITE_API_BASE_URL`** to the production API URL (must
   be `https://`). It's declared `sync: false`, so the value is entered here,
   not committed.
3. Create a **Deploy Hook** (service → Settings → Deploy Hook) and add its URL
   as the `RENDER_DEPLOY_HOOK_URL` GitHub Actions secret.
