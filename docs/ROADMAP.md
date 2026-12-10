# Roadmap: Task Tracker, December 2026

Last updated: 2026-12-10 · Progress: 1/3 work packages done

Three independent improvements: the phone view brought up to the mobile web app standard, a next-day
plan in the daily report that fills itself from In progress tasks, and ticket ids always upper-case in
the report. Steps are in [PLAN.md](PLAN.md); behaviour is specified in [SPEC.md](SPEC.md).

| ID | Work package | Outcome | Exit gate | Depends on | Status |
| --- | --- | --- | --- | --- | --- |
| WP0 | Mobile web app standard | Phone view passes the mobile-web-app checklist (shell, safe areas, no zoom, 320 px, touch targets, sheets, standalone) | Checklist ticked with screenshots 320/390/1280; e2e overflow test green; real-phone check by the user | - | doing |
| WP1 | Next-day plan from In progress | Report's "Next Planned tasks" lists the In progress tasks automatically, or the Pending and Todo tasks when none is In progress, editable before copying | Unit + e2e tests green; SPEC 8 updated | - | done |
| WP2 | Ticket ids upper-case in report | `abc-1234` in a task or plan shows as `ABC-1234` (and links) in the report | Unit tests green for mixed-case ids; SPEC 8.5 updated | - | todo |

```mermaid
flowchart LR
    START(( )) --> WP0["WP0 · Mobile web app standard"]
    START --> WP1["WP1 · Next-day plan from In progress"]
    START --> WP2["WP2 · Ticket ids upper-case"]

    %% status:start
    classDef todo fill:#eceff1,stroke:#90a4ae,color:#263238
    classDef doing fill:#bbdefb,stroke:#1e88e5,color:#0d47a1
    classDef blocked fill:#ffcdd2,stroke:#e53935,color:#b71c1c
    classDef done fill:#c8e6c9,stroke:#43a047,color:#1b5e20
    classDef dropped fill:#f5f5f5,stroke:#9e9e9e,color:#757575,stroke-dasharray:4 3
    class WP2 todo
    class WP0 doing
    class WP1 done
    %% status:end
```

Legend: grey todo · blue doing · red blocked · green done · dashed dropped.

## Decisions and risks

- The three WPs share no code paths except the report (WP1, WP2 both touch `frontend/src/report/`); do WP2 before or after WP1, not in parallel, to avoid conflicts.
- Decided 2026-12-10 (WP1): the next-day plan lists the In progress tasks; if there are none, it lists the Pending and Todo tasks instead.
- Decided 2026-12-10 (WP2): only ids whose prefix matches a configured ticket rule are upper-cased; other text is left as typed.
