---
name: release-validation
description: Run a release-readiness or stabilization pass on a working app or API. Test real journeys, fix authorized defects, review changes, and verify regressions. Skip single-bug requests, release notes, deployment, and report-only audits.
---

# Release validation

Give a readiness verdict for the specific build, environment, and scope tested. A passing test suite alone cannot establish that a user journey works.

## Set the boundaries

- Read repository instructions, release criteria, startup and test commands, and working-tree changes. Preserve unrelated work. Confirm what the user authorized. When asked only for an assessment, report findings without editing the product. Validation never grants deployment, publication, or messaging permission.
- Identify major areas, roles, core journeys, and applicable build, type, lint, and test checks. Cover the app by default, honoring narrower scope and time limits. Record exclusions and which checks are required before testing. Do not drop failed or unavailable checks to improve the verdict.
- Verify the actual service and data targets before running setup, migrations, resets, or writes. A local UI can reach a live backend. Use isolated test data and local services or a specifically authorized test environment. Avoid live payments, outbound notifications, and changes to shared data. If isolation is unclear, block the affected action and continue safe work.
- Start one [run ledger](references/run-ledger.md). Follow repository conventions or create a fresh run-specific Markdown file in a private artifact location. Preserve prior runs. Use the response if file writes are prohibited. Record only sanitized evidence. Omit credentials, cookies, personal data, and sensitive request bodies from files and reports.

## Coordinate the run

Use independent agents when allowed, available, and useful. Carry the same authorization limits into each assignment. Give each a role, scope, baseline, permitted files, isolated test data, and expected evidence. One coordinator integrates work, resolves shared decisions, maintains the ledger, and issues the verdict. Assign one writer per code area. Serialize conflicting fixture changes and keep the tested build stable.

Have someone other than the implementer review each meaningful fix. A separate agent may both review and revalidate unless the project requires a human reviewer. If no independent reviewer is available, perform a separate self-review and revalidation. Label them accurately. Self-review only satisfies the review gate through an explicit, permitted exception for this run. If there are no meaningful fixes, this gate is inapplicable.

## Test and resolve

Exercise real interfaces. For a UI, verify its backend and persistence where relevant. For an API, exercise the running service directly. Mocks and labeled fault injection may supplement live evidence. Never count them as real integration coverage.

Start with core journeys and likely blockers. Select relevant cases from navigation, CRUD, forms and boundary inputs, loading and error recovery, role restrictions with test accounts, persistence after refresh, direct links, repeated actions, stale caches, races, keyboard access, focus, responsive layout, and runtime errors. Where input is parsed or normalized, test whether rounding, coercion, or truncation can turn invalid input into a valid value. Record each outcome against the tested build.

For each meaningful failure, follow this loop.

1. **Reproduce.** Assign a stable ID, capture preconditions and steps, compare expected and actual behavior, and classify severity. Separate product failures from environment and test failures. Group duplicate symptoms by cause.
2. **Diagnose and fix.** Trace affected callers. Make the smallest authorized correction. If asked to fix blockers only, log lower-impact findings without changing them. Preserve existing behavior outside the confirmed defect. When the contract is ambiguous, flag the decision instead of silently narrowing supported inputs. Define regression scope for shared components, contracts, schema, permissions, routing, caches, and state. Follow the project's architecture. Before changing or reviewing React code, consult the [React checks](references/react-guardrails.md). Leave unrelated cleanup alone.
3. **Review.** Inspect the actual diff, its callers, and the regression scope. Resolve substantive feedback and review the resulting changes again.
4. **Revalidate.** Refresh or rebuild the running app as needed, verify its version, and rerun the original failing scenario. Confirm backend effects where relevant.
5. **Check regressions.** Exercise neighboring flows and other affected roles. Add durable automated coverage when useful and show it fails before the fix when practical. Preserve assertion strength.
6. **Close or reopen.** Close only with review or a permitted review exception, successful revalidation, and regression evidence. Reopen issues and repeat affected checks when later changes invalidate evidence.

Repeat intermittent failures under relevant conditions, recording attempts. A clean retry does not explain a failure. Change the hypothesis or gather new evidence before repeating a failed fix. Stop a blocked path when there is no safe next step or the budget is exhausted. Record the reason and next action, then finish independent work.

## Decide readiness

Run applicable project checks and a final smoke pass across all major in-scope areas on the integrated build. Recheck core journeys and affected edge cases after the last relevant change. Clean up only resources created for this run.

Follow project release policy. Otherwise treat Critical and High defects, failed core journeys, and agreed release blockers as blocking. Record lower-severity open issues even when nonblocking. Only count exceptions explicitly accepted by an authorized decision-maker for this scope and allowed by project policy. Record the decision, rationale, and residual risk separately from fixes. An exception cannot supply missing core evidence or turn a failed test into a pass.

Apply the first matching verdict.

| Verdict | Condition |
| --- | --- |
| **Not ready** | A confirmed release blocker or required check failure remains without a valid exception. Report any evidence gaps too. |
| **Blocked / insufficient evidence** | Required evidence is missing, stale, or inconclusive. This includes missing core coverage, incomplete final smoke, unverified fixes, or missing review without a permitted exception. |
| **Ready with accepted risks** | The remaining gates are satisfied and at least one permitted exception or accepted risk applies. Identify each one. |
| **Ready for the tested scope** | All required gates pass and no exceptions apply. |

Lead with the verdict and its decisive evidence. Include scope, build, environment, coverage, fixed and open issues by severity, exceptions, gaps, next actions, and a ledger link or inline ledger. Never claim a defect-free release.
