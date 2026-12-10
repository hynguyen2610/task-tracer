# Plan

Last updated: 2026-12-11 · Progress: 12/13 steps done

Steps per work package of the [roadmap](ROADMAP.md). Status values: `todo`, `doing`, `blocked`,
`done`, `dropped`. A step is `done` only with evidence (command and result, commit, PR or file).

Finished work packages are in the [plan archive](PLAN-archive.md).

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
| WP0.7 | One `h1` per page: Statistics heading below "Task Tracker" becomes an `h2` on phones; e2e checks one `h1` per screen | done | SPEC 14; Statistics is an `h2` on phones, `h1` on desktop; e2e \"exactly one main heading\"; vitest 126/126, e2e 73/73 |

```mermaid
flowchart LR
    WP0_1["WP0.1 · Audit"] --> WP0_2["WP0.2 · Viewport & safe areas"]
    WP0_1 --> WP0_3["WP0.3 · 320 px, no overflow"]
    WP0_1 --> WP0_4["WP0.4 · Touch & sheets"]
    WP0_2 --> WP0_5["WP0.5 · Standalone & screenshots"]
    WP0_3 --> WP0_5
    WP0_4 --> WP0_5
    WP0_1 --> WP0_7["WP0.7 · One h1 per page"]
    WP0_7 --> WP0_6
    WP0_5 --> WP0_6["WP0.6 · Real phone check"]

    %% status:start
    classDef todo fill:#eceff1,stroke:#90a4ae,color:#263238
    classDef doing fill:#bbdefb,stroke:#1e88e5,color:#0d47a1
    classDef blocked fill:#ffcdd2,stroke:#e53935,color:#b71c1c
    classDef done fill:#c8e6c9,stroke:#43a047,color:#1b5e20
    classDef dropped fill:#f5f5f5,stroke:#9e9e9e,color:#757575,stroke-dasharray:4 3
    class WP0_6 todo
    class WP0_1,WP0_2,WP0_3,WP0_4,WP0_5,WP0_7 done
    %% status:end
```
