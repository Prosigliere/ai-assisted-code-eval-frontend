# AI Assisted Code Eval - Frontend

React + TanStack Router frontend for AI-assisted code evaluation platform.

## Installation

```bash
pnpm install
```

## Development

```bash
pnpm dev
```

The app will be available at http://localhost:5173

## Build

```bash
pnpm build
```

Compiled code will be in the `dist` directory.

## Preview Production Build

```bash
pnpm preview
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

## Backend API Gaps

The frontend is built against the OpenAPI spec in `openapi/spec.yaml`. The
following features are wired in the UI but **not yet available** on the backend:

| Feature | Frontend status | Backend requirement |
|---|---|---|
| **Delete submission** | Confirmation dialog shows `toast.info` stub | `DELETE /challenges/:id/submissions/:subId` endpoint |
| **Export PDF** | Button triggers `toast.info` stub | `GET /submissions/:id/report/pdf` or equivalent |
| **Update challenge** | No UI yet | `PATCH /challenges/:id` endpoint |
| **Delete challenge** | No UI yet | `DELETE /challenges/:id` endpoint |
| **Authentication / RBAC** | Not implemented | Auth middleware + user session endpoints |
| **Pagination metadata** | Frontend reads `total` from response | Backend must return `{ items, total }` shape |
| **WebSocket / SSE for eval progress** | Uses polling (`refetchInterval`) | Real-time push would replace polling |

## Tests

```bash
pnpm test
```
