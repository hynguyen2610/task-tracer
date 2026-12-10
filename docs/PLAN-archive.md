# Plan archive

Finished work packages, moved here from [PLAN.md](PLAN.md) by `archive-plan.mjs` once every step
was `done` or `dropped`. Steps and evidence are unchanged; the sync script still reads this file.

## WP1 · Next-day plan from In progress

Exit gate: unit + e2e tests green; SPEC 8 updated.

| ID | Step | Status | Evidence / notes |
| --- | --- | --- | --- |
| WP1.1 | Spec the rule in SPEC 8.6: In progress tasks fill the next-day plan; with none, Pending and Todo tasks | done | SPEC 8.2 note and new 8.6 |
| WP1.2 | Implement in `dailyReport.ts` with unit tests (In progress only; fallback to Pending + Todo; none at all) | done | `plannedFromTasks` in dailyReport.ts; 3 unit tests; vitest 123/123 |
| WP1.3 | Show the picked tasks in ReportDialog, editable; e2e test | done | Dialog fills the field on open; field labelled; e2e "the next-day plan lists…" + full phone/chromium 72/72 |

```mermaid
flowchart LR
    WP1_1["WP1.1 · Spec"] --> WP1_2["WP1.2 · Logic + tests"] --> WP1_3["WP1.3 · Dialog + e2e"]

    %% status:start
    classDef todo fill:#eceff1,stroke:#90a4ae,color:#263238
    classDef doing fill:#bbdefb,stroke:#1e88e5,color:#0d47a1
    classDef blocked fill:#ffcdd2,stroke:#e53935,color:#b71c1c
    classDef done fill:#c8e6c9,stroke:#43a047,color:#1b5e20
    classDef dropped fill:#f5f5f5,stroke:#9e9e9e,color:#757575,stroke-dasharray:4 3
    class WP1_1,WP1_2,WP1_3 done
    %% status:end
```
