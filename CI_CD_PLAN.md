# Frontend CI/CD Plan — GitHub Actions + Render

> Scope: `ai-assisted-code-eval-frontend` (Vite + React 19 SPA, pnpm).
> Goal: a GitHub Actions pipeline that validates every PR and auto-deploys to a
> free host on every merge to `main`, with an env-var switch between the MSW
> mock server and the real API.

---

## 1. Platform decision

**Chosen: [Render](https://render.com) — Static Site for the frontend now, Web
Service + Postgres for the backend later (same dashboard).**

Rationale (full comparison was done separately): Render is the only genuinely
free platform that hosts both a static SPA and a long-running NestJS + Prisma +
Postgres backend under one account, with native auto-deploy on `main`.

Known trade-offs and mitigations:

| Trade-off | Impact | Mitigation |
|---|---|---|
| Free backend Web Service cold-starts after 15 min idle | ~30s first request after idle | Acceptable for hackathon/demo; warm with a cron ping if needed |
| Free Render Postgres expires after 30 days | DB lost if hackathon runs long | Swap `DATABASE_URL` to a permanently-free [Neon](https://neon.tech) Postgres |
| Static Site only (no SSR) | None — app is a Vite SPA | N/A |

The deploy is implemented as **one isolated GitHub Actions job**. Switching to
Vercel / Fly.io later is a single-job change, not a pipeline rewrite.

---

## 2. Pipeline overview

Two workflows, both pnpm-cached and matching the backend repo's conventions
(`pnpm/action-setup`, `actions/setup-node` with `cache: pnpm`).

### Workflow A — `ci.yml` (validation)

Triggers: `pull_request` → `main`, and `push` → `main`.

| Job | Steps | Purpose |
|---|---|---|
| `validate` | checkout → pnpm → install (`--frozen-lockfile`) → `pnpm typecheck` → `pnpm lint` → `pnpm test` → `pnpm build` | Gate every PR and every push on green types, lint, tests, and build |

Notes:
- `pnpm build` runs `tsr generate && tsc -b && vite build` — covers route-tree
  generation, type checking, and the production bundle in one command.
- **Tests are a required gate.** The test runner (Vitest / Playwright / etc.)
  and the real `pnpm test` script are owned by a **separate in-progress task**.
  This pipeline only assumes the contract: `pnpm test` exits non-zero on
  failure. The `validate` job runs `pnpm test` before `pnpm build`, so a failed
  or still-placeholder `test` script will (correctly) fail CI and block the PR —
  this is intentional pressure to land the test task, not a reason to skip it.
  If the test task lands an e2e suite that needs a browser, see §2.1 below.
- Lockfile is `pnpm-lock.yaml`; `packageManager` pins `pnpm@10.30.2`, so use
  `pnpm/action-setup@v4` with `version: 10`.

#### 2.1 Test job shape (coordinate with the test task)

Depending on what the separate test task delivers:

- **Unit/component only (`pnpm test`):** keep it inline in `validate` (cheap,
  fast, no extra services).
- **Adds e2e (Playwright):** split into a parallel `e2e` job that runs
  `pnpm exec playwright install --with-deps` then the e2e command, and uploads
  the Playwright HTML report / `test-results/` as an artifact on failure. Make
  the `deploy` workflow depend on **both** `validate` and `e2e` being green.
- **Coverage:** if the test task emits coverage, add `--coverage` and upload the
  report as a build artifact (no external coverage service needed for a
  hackathon).

The CI ↔ test-task contract is just: a single `pnpm test` entrypoint that is
green when the suite passes. Everything above is an optimization, not a blocker.

### Workflow B — `deploy.yml` (release)

Trigger: `push` → `main` only (i.e. after a PR merge).

| Job | Condition | Steps |
|---|---|---|
| `deploy` | only if validation passes | Re-run install + build, then trigger Render deploy hook |

Two ways to wire deploy-on-merge — pick one:

1. **Render native auto-deploy (simplest).** Connect the GitHub repo in the
   Render dashboard with "Auto-Deploy: On Commit" for branch `main`. No deploy
   job needed at all. Downside: Render deploys even if CI is red.
2. **CI-gated deploy via Deploy Hook (recommended).** Disable Render
   auto-deploy; instead the `deploy.yml` job runs the build and then `curl`s
   Render's **Deploy Hook URL** only after the build succeeds. This guarantees
   `main` never deploys a broken build. Implemented below.

We use **option 2**.

---

## 3. Mock vs. real API switch

The app already supports this via two Vite env vars (read at build time):

| Var | Read in | Effect |
|---|---|---|
| `VITE_MOCK` | `src/main.tsx` | `=== 'true'` → start MSW worker (mock server) |
| `VITE_API_BASE_URL` | `src/api/custom-fetch.ts`, `src/mocks/config.ts` | Base URL for real API requests |

Because Vite inlines `import.meta.env.*` **at build time**, the choice is made
by the env vars present in the GitHub Actions deploy job, not at runtime.

Strategy — one Render Static Site, env controlled in the workflow:

- **Mock mode (API not ready yet):** deploy job sets `VITE_MOCK=true`. The
  static bundle ships the MSW worker and serves fully self-contained.
  - Requirement: the MSW service worker (`public/mockServiceWorker.js`) must be
    committed and present in `dist/` after build. Verify; if missing, run
    `pnpm exec msw init public/ --save` and commit it. Add a CI check that the
    file exists when `VITE_MOCK=true`.
- **Real-API mode (backend deployed):** deploy job sets `VITE_MOCK=false` and
  `VITE_API_BASE_URL=https://<backend>.onrender.com`.

Make the switch a single GitHub **repository variable** so flipping it requires
no code change:

- Define repo variable `DEPLOY_MOCK` (`true` / `false`) under
  Settings → Secrets and variables → Actions → Variables.
- Define repo variable `API_BASE_URL` (backend URL; can be empty while mocking).
- The deploy job exports:
  - `VITE_MOCK=${{ vars.DEPLOY_MOCK }}`
  - `VITE_API_BASE_URL=${{ vars.API_BASE_URL }}`
- Flip from mock → real later by editing `DEPLOY_MOCK` to `false` and setting
  `API_BASE_URL` in the GitHub UI, then re-running the deploy — zero code diff.

`.env.example` should document both vars so local dev mirrors CI.

---

## 4. Secrets & variables to configure (GitHub repo settings)

| Name | Type | Value | Used for |
|---|---|---|---|
| `RENDER_DEPLOY_HOOK_URL` | Secret | From Render → Static Site → Settings → Deploy Hook | Triggering the deploy |
| `DEPLOY_MOCK` | Variable | `true` (now) → `false` (when API ready) | Mock vs real switch |
| `API_BASE_URL` | Variable | empty now → backend URL later | Real API base URL |

No Render API key is needed — the Deploy Hook URL is a self-contained secret.

---

## 5. Render setup (one-time, manual, ~5 min)

1. Render dashboard → **New → Static Site** → connect
   `Prosigliere/ai-assisted-code-eval-frontend`.
2. Settings:
   - Branch: `main`
   - Build command: `corepack enable && pnpm install --frozen-lockfile && pnpm build`
   - Publish directory: `dist`
   - **Auto-Deploy: Off** (CI gates deploys instead).
3. Add a **Rewrite rule** for SPA routing (TanStack Router uses history API):
   - Source: `/*` → Destination: `/index.html` → Action: Rewrite
   - Without this, deep links / refresh on any route 404.
4. Copy the **Deploy Hook URL** → save as GitHub secret `RENDER_DEPLOY_HOOK_URL`.
5. (Render also lets you set env vars in its UI, but we pass them from CI at
   build time, so leave Render env vars empty for the frontend.)

> Note: Render's own build runs on its servers. Since we want the **CI-built,
> CI-validated** artifact to be authoritative and env vars injected from GitHub,
> the deploy job builds locally and the Deploy Hook just tells Render to pull &
> rebuild from the latest `main`. The Render build command above is the source
> of truth for what ships; the CI `validate` job guarantees that same command
> succeeds before the hook fires. (Alternative: deploy the CI `dist/` artifact
> directly via `render.yaml` + `render deploy` CLI — documented as a future
> hardening step, not needed for the hackathon.)

---

## 6. Files to add

```
ai-assisted-code-eval-frontend/
├── .github/
│   └── workflows/
│       ├── ci.yml          # validation on PR + push to main
│       └── deploy.yml      # CI-gated Render deploy on push to main
├── .env.example            # documents VITE_MOCK + VITE_API_BASE_URL
└── CI_CD_PLAN.md           # this file
```

### `.github/workflows/ci.yml` (sketch)

```yaml
name: CI
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with: { version: 10 }
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm typecheck
      - run: pnpm lint
      - run: pnpm test          # required gate; runner owned by the test task
      - run: pnpm build
  # If the test task ships Playwright e2e, add a parallel job:
  # e2e:
  #   runs-on: ubuntu-latest
  #   steps:
  #     - uses: actions/checkout@v4
  #     - uses: pnpm/action-setup@v4
  #       with: { version: 10 }
  #     - uses: actions/setup-node@v4
  #       with: { node-version: 22, cache: pnpm }
  #     - run: pnpm install --frozen-lockfile
  #     - run: pnpm exec playwright install --with-deps
  #     - run: pnpm test:e2e
  #     - uses: actions/upload-artifact@v4
  #       if: failure()
  #       with: { name: playwright-report, path: test-results/ }
```

### `.github/workflows/deploy.yml` (sketch)

```yaml
name: Deploy
on:
  push:
    branches: [main]
concurrency:
  group: deploy-main
  cancel-in-progress: true
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with: { version: 10 }
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm test                        # gate: deploy only if tests are green
      - run: pnpm build                       # gate: deploy only if build is green
        env:
          VITE_MOCK: ${{ vars.DEPLOY_MOCK }}
          VITE_API_BASE_URL: ${{ vars.API_BASE_URL }}
      - name: Guard MSW worker present when mocking
        if: ${{ vars.DEPLOY_MOCK == 'true' }}
        run: test -f dist/mockServiceWorker.js
      - name: Trigger Render deploy
        run: curl -fsS -X POST "${{ secrets.RENDER_DEPLOY_HOOK_URL }}"
```

> If we later switch to deploying the CI artifact directly (not a Render
> rebuild), replace the last step with the Render CLI / `render.yaml` and pass
> the `VITE_*` env into Render's build environment instead. The rest of the
> pipeline is unchanged — this is the "one isolated job" boundary.

---

## 7. Backend reuse (later, not now)

When the NestJS backend is deployed:

1. Render → **New → Web Service** from `Prosigliere/ai-assisted-code-eval`
   (Dockerfile already exists; use the `runner` stage).
2. Render → **New → Postgres** (free) → set `DATABASE_URL` on the Web Service.
   Run `prisma migrate deploy` via the Dockerfile's `migrator` stage or a
   Render pre-deploy command.
3. Mirror this same two-workflow pattern (`ci.yml` + CI-gated deploy hook) in
   the backend repo — it already has a `ci.yml` to extend.
4. Flip the frontend: set GitHub variables `DEPLOY_MOCK=false` and
   `API_BASE_URL=https://<backend>.onrender.com`, re-run frontend deploy.
   No code change.

---

## 8. Open items / decisions for implementation time

- [ ] Confirm `public/mockServiceWorker.js` is committed (needed for mock-mode
      production builds). If absent: `pnpm exec msw init public/ --save`.
- [ ] Decide pnpm major for `pnpm/action-setup` — repo pins `10.30.2`, so `10`.
      (Backend repo uses `9`; intentional divergence, document it.)
- [ ] Add CORS allow-list on the backend for the Render frontend origin (only
      relevant in real-API mode).
- [ ] Optional hardening: deploy the exact CI-built `dist/` via `render.yaml`
      instead of a Render-side rebuild, so the shipped artifact is bit-identical
      to the validated one.
- [ ] Coordinate with the separate **test task**: confirm `pnpm test` is the
      single entrypoint and exits non-zero on failure (the CI/deploy contract).
      Until that task lands a real runner, `pnpm test` will fail CI by design
      and block merges to `main` — expected, not a misconfiguration.
- [ ] If the test task ships Playwright e2e, uncomment the `e2e` job in
      `ci.yml` and make `deploy` depend on it (see §2.1).
```
