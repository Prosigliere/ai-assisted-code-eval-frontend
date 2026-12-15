# React checks for release fixes

Follow the repository's architecture. Apply only the checks relevant to the actual configuration and diff.

- When React Compiler is enabled, check for redundant manual memoization. Preserve demonstrated performance and integration needs. Correctness must survive recalculation.
- Derive values during render where practical. Keep user actions in event handlers and use effects for synchronization with external systems. Check for stale values and duplicated state after navigation and refresh.
- Preserve the existing source of truth. For example, an app may use generated React Query hooks for server data, URL parameters for shareable filters, Zustand for shared client state, and local state for UI details. Keep local state local unless sharing is required.
- Check whether the fix introduces unnecessary prop drilling or a second state owner. Avoid architecture migrations and unrelated refactors during validation.

See [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect) and [useMemo](https://react.dev/reference/react/useMemo).
