# Plan

Last updated: 2026-12-10 · Progress: 5/12 steps done

Steps per work package of the [roadmap](ROADMAP.md). Status values: `todo`, `doing`, `blocked`,
`done`, `dropped`. A step is `done` only with evidence (command and result, commit, PR or file).

## WP0 · Mobile web app standard

Exit gate: checklist ticked with screenshots 320/390/1280; e2e overflow test green; real-phone check by the user.

| ID | Step | Status | Evidence / notes |
| --- | --- | --- | --- |
| WP0.1 | Audit phone view against the mobile-web-app checklist; findings table with before screenshots | done | Findings and before screenshots: [mobile-audit](mobile-audit/README.md) (8 findings; Playwright measurements at 320/390/1280) |
| WP0.2 | Viewport, no page zoom, iOS input-zoom fix (16 px inputs), safe-area insets | done | SPEC 14.2; zoom blocked everywhere (user decision 2026-12-10); safe areas already in place (audit). vitest 120/120, tsc, eslint, e2e phone 21/21 + chromium green |
| WP0.3 | No sideways drag down to 320 px; long text wraps; e2e overflow test 320–1280 | done | e2e "nothing scrolls sideways from 320 to 1280 px" (tasks, stats, report; 60-char word + long URL) passes; no fix needed |
| WP0.4 | Touch targets ≥ 44 px, sheets with focus trap / Escape / focus return, keyboard-safe forms | done | SPEC 14.3; `useDialogFocus`, `.hit-area`, press feedback; e2e phone 24/24, chromium green, vitest 120/120 |
| WP0.5 | Standalone mode polish (status bar, no rubber-band, overscroll) and after screenshots | done | `overscroll-behavior: none` (SPEC 14.2); after screenshots and results in [mobile-audit](mobile-audit/README.md#after-wp02wp05) |
| WP0.6 | Real phone check by the user (Safari tab and home-screen app) | todo | Awaits the user: Safari tab and home-screen app (remove and re-add the icon); try pinch, double-tap, tapping into fields, sheets, bounce at the top and bottom |

```mermaid
flowchart LR
    WP0_1["WP0.1 · Audit"] --> WP0_2["WP0.2 · Viewport & safe areas"]
    WP0_1 --> WP0_3["WP0.3 · 320 px, no overflow"]
    WP0_1 --> WP0_4["WP0.4 · Touch & sheets"]
    WP0_2 --> WP0_5["WP0.5 · Standalone & screenshots"]
    WP0_3 --> WP0_5
    WP0_4 --> WP0_5
    WP0_5 --> WP0_6["WP0.6 · Real phone check"]

    %% status:start
    classDef todo fill:#eceff1,stroke:#90a4ae,color:#263238
    classDef doing fill:#bbdefb,stroke:#1e88e5,color:#0d47a1
    classDef blocked fill:#ffcdd2,stroke:#e53935,color:#b71c1c
    classDef done fill:#c8e6c9,stroke:#43a047,color:#1b5e20
    classDef dropped fill:#f5f5f5,stroke:#9e9e9e,color:#757575,stroke-dasharray:4 3
    class WP0_6 todo
    class WP0_1,WP0_2,WP0_3,WP0_4,WP0_5 done
    %% status:end
```

## WP1 · Next-day plan from In progress

Exit gate: unit + e2e tests green; SPEC 8 updated.

| ID | Step | Status | Evidence / notes |
| --- | --- | --- | --- |
| WP1.1 | Spec the rule in SPEC 8.1/8.2: In progress tasks fill the next-day plan; with none, Pending and Todo tasks | todo | |
| WP1.2 | Implement in `dailyReport.ts` with unit tests (In progress only; fallback to Pending + Todo; none at all) | todo | |
| WP1.3 | Show the picked tasks in ReportDialog, editable; e2e test | todo | |

```mermaid
flowchart LR
    WP1_1["WP1.1 · Spec"] --> WP1_2["WP1.2 · Logic + tests"] --> WP1_3["WP1.3 · Dialog + e2e"]

    %% status:start
    classDef todo fill:#eceff1,stroke:#90a4ae,color:#263238
    classDef doing fill:#bbdefb,stroke:#1e88e5,color:#0d47a1
    classDef blocked fill:#ffcdd2,stroke:#e53935,color:#b71c1c
    classDef done fill:#c8e6c9,stroke:#43a047,color:#1b5e20
    classDef dropped fill:#f5f5f5,stroke:#9e9e9e,color:#757575,stroke-dasharray:4 3
    class WP1_1,WP1_2,WP1_3 todo
    %% status:end
```

## WP2 · Ticket ids upper-case in report

Exit gate: unit tests green for mixed-case ids; SPEC 8.5 updated.

| ID | Step | Status | Evidence / notes |
| --- | --- | --- | --- |
| WP2.1 | Spec in SPEC 8.5: ticket prefix matched case-insensitively, shown upper-case | todo | |
| WP2.2 | Case-insensitive match and upper-case label/link in `ticketLinks.ts`; unit tests | todo | |
| WP2.3 | Upper-case configured ids also in the plain-text copy; ids without a rule stay as typed | todo | |

```mermaid
flowchart LR
    WP2_1["WP2.1 · Spec"] --> WP2_2["WP2.2 · Matcher + tests"] --> WP2_3["WP2.3 · Plain text & no rules"]

    %% status:start
    classDef todo fill:#eceff1,stroke:#90a4ae,color:#263238
    classDef doing fill:#bbdefb,stroke:#1e88e5,color:#0d47a1
    classDef blocked fill:#ffcdd2,stroke:#e53935,color:#b71c1c
    classDef done fill:#c8e6c9,stroke:#43a047,color:#1b5e20
    classDef dropped fill:#f5f5f5,stroke:#9e9e9e,color:#757575,stroke-dasharray:4 3
    class WP2_1,WP2_2,WP2_3 todo
    %% status:end
```
