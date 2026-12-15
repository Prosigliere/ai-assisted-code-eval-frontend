# Release validation run

Use this template or map its fields to the project's existing report. Keep it compact. Repeat issue and exception entries only as needed.

## Run

- Run ID, date, environment, and isolated test data
- Baseline revision and local changes, integrated build tested, and how it was identified
- Scope, roles, core journeys, exclusions, required checks, and release criteria
- Shared changes and their regression scope

## Evidence

Use one row per scenario, project check, or smoke result. Mark required items. Preserve failed attempts and identify superseded results. Link sanitized artifacts or record concise, reproducible observations. Use pass, fail, blocked, or not-run.

| Scenario or check | Role | Required? | Build | Result | Evidence or blocker | Issue |
| --- | --- | --- | --- | --- | --- | --- |

## Findings

Use project severity definitions when available. Otherwise use **Critical** for severe data loss, severe access violations, or an unusable service, **High** for broken core journeys or major access failures, **Medium** for material degradation with a workaround, and **Low** for minor impact.

- ID, severity, status, owner, role, and data preconditions
- Reproduction steps, expected and observed results, evidence, cause
- Fix reference, reviewer and result, revalidation, neighboring regression results, remaining concern

## Exceptions

For each accepted risk, record the affected gate or issue, decision-maker, scope, rationale, and remaining risk. Keep original outcomes visible. Never infer acceptance from silence.

## Decision

Record the integrated smoke result, verdict, decisive evidence, unresolved issues, missing coverage, and the next action for each blocker.
