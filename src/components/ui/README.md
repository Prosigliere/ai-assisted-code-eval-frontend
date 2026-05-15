# UI Components

Custom components alongside shadcn/ui primitives in `@/components/ui/*`.

| Component | File | When to use |
|---|---|---|
| `StatusPill` | `status-pill.tsx` | Display evaluation status (complete, in-progress, pending, failed) with colored dot/spinner |
| `ScorePill` | `score-pill.tsx` | Display numeric scores with auto-derived color tone (green/amber/red/gray) |
| `ResourceChip` | `resource-chip.tsx` | Link chip with icon + label + external-link indicator for repos, docs, previews |
| `FileDrop` | `file-drop.tsx` | Drag-and-drop file upload with empty/has-file states |
| `MiniSpinner` | `mini-spinner.tsx` | 12px CSS-only spinner for inline loading states |
| `Icon` | `icon.tsx` | Wrapper around lucide-react with consistent `strokeWidth={1.75}` and name-based lookup |
| `Field` | `field.tsx` | Composite of Label + child input + optional hint/error text |
