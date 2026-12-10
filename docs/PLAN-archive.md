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

## WP2 · Ticket ids upper-case in report

Exit gate: unit tests green for mixed-case ids; SPEC 8.5 updated.

| ID | Step | Status | Evidence / notes |
| --- | --- | --- | --- |
| WP2.1 | Spec in SPEC 8.5: ticket prefix matched case-insensitively, shown upper-case | done | SPEC 8.5: ids shown and linked in capitals; ids without a rule left as typed |
| WP2.2 | Case-insensitive match and upper-case label/link in `ticketLinks.ts`; unit tests | done | `ticketFinder` upper-cases id, label and `{id}` in the URL; unit tests; vitest 126/126 |
| WP2.3 | Upper-case configured ids also in the plain-text copy; ids without a rule stay as typed | done | Unit test: plain text shows `#ABC-12` for `abc-12`; no rule leaves `abc-12`; e2e phone + chromium 72/72 |

```mermaid
flowchart LR
    WP2_1["WP2.1 · Spec"] --> WP2_2["WP2.2 · Matcher + tests"] --> WP2_3["WP2.3 · Plain text & no rules"]

    %% status:start
    classDef todo fill:#eceff1,stroke:#90a4ae,color:#263238
    classDef doing fill:#bbdefb,stroke:#1e88e5,color:#0d47a1
    classDef blocked fill:#ffcdd2,stroke:#e53935,color:#b71c1c
    classDef done fill:#c8e6c9,stroke:#43a047,color:#1b5e20
    classDef dropped fill:#f5f5f5,stroke:#9e9e9e,color:#757575,stroke-dasharray:4 3
    class WP2_1,WP2_2,WP2_3 done
    %% status:end
```
