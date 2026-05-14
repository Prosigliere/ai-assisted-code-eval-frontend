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

## Tests

```bash
pnpm test
```
