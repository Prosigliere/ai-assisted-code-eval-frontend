# Working in this repository

React 19, TanStack Router and Query, Tailwind v4, Base UI. Setup and commands are in [README.md](./README.md).

## Done means

These all pass:

```bash
pnpm api:check       # the API client matches the contract
pnpm typecheck       # every field and route exists
pnpm lint            # architecture and design system rules are followed
pnpm format:check
pnpm test:coverage
pnpm test:e2e        # the screens still work, against mocks
```

If one fails, fix the cause. Don't disable a rule, loosen a type or weaken a test to make it pass.

## Where code goes

Imports only go down: `routes` → `features` → `components`, `lib`, `api`.

| Folder | What belongs there |
|---|---|
| `src/routes` | One folder per screen. Code used by one route stays next to it, in `-components` or `-hooks`. |
| `src/features` | UI shared by more than one route. A feature never imports another feature. |
| `src/components/ui` | The design system |
| `src/components`, `src/lib` | Shared components and logic |
| `src/api` | The generated client and its fetch wrapper |
| `src/mocks` | MSW handlers and sample data |

## Patterns to follow

- **API calls:** nothing to write, use the generated hook from `@/api/generated`. Never edit `src/api/generated.ts` or `openapi/spec.yaml` by hand.
- **Page data:** load it in the route's `loader`. Loading and error states go in `pendingComponent` and `errorComponent`, not in the page.
- **Filters, sorting and pages:** keep them in the URL with `validateSearch` and a Zod schema, not in `useState`.
- **Dialogs and drawers:** each one is a route, opened with `useRouteModal`.
- **Forms:** React Hook Form with a Zod schema. Show server errors with `handleFormError`, and protect unsaved changes with `useUnsavedChangesGuard`.
- **UI:** use the components in `src/components/ui` and the tokens in `src/styles/globals.css`.
- **Permissions:** use `<Can>`, not role checks inside components.
- **New endpoint:** add its MSW handler too, including the error cases, with types from the generated client.

A good page to copy: `src/routes/challenges/_list`.

## Before a release

Use the `release-validation` skill in `.agents/skills`. It needs the real app, API and database in a sandbox, which this repository doesn't include. See [the release step](./README.md#the-release-step-needs-a-sandbox). Passing mocked tests is not release evidence.
