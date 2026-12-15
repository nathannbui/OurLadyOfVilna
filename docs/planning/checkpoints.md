# Phases and checkpoints

At about 8 to 10 hours a week, a realistic launch is 5 to 6 months out (late May or June 2027). The schedule
depends mostly on how fast the church returns verified content and decisions. Durations are estimates.

| Phase | Main outputs | Ends at | Estimate | Status |
| --- | --- | --- | --- | --- |
| 0. Initiation | Charter, scope, stakeholders, risks, discovery checklist | Checkpoint 1: Scope | 1 week | Drafted, in review |
| 1. Requirements | SRS, user stories with acceptance criteria, business rules, traceability matrix | Checkpoint 2: Requirements | 2 weeks | Approved 2026-12-13 |
| 2–3. UX research and IA | 8 to 10 interviews, personas, journeys, sitemap, wireframes | Checkpoint 3: UX | 3 weeks | In progress: research materials drafted |
| 4. Visual design | Moodboard, tokens, type and color, components, hi-fi pages and dashboard, prototype | Checkpoint 4: Visual design | 3 weeks | Not started |
| 5–6. Architecture and data | ADRs, C4 diagrams, ERD, schema, threat model | Checkpoint 5: Architecture | 2 weeks (overlaps 4) | ADRs and schema done; C4 and threat model to do |
| 7. Planning | Backlog, MVP cut, sprint plan, Definition of Done | Checkpoint 6: Development ready | 1 week | Not started |
| 8. Development | Six 2-week sprints | Checkpoint 7: Functional MVP | 12 weeks | R1 functionally complete on `feat/r1-mvp` (2026-12-15); visual pass pending |
| 9. QA and content | Accessibility, security and performance reviews; verified church content | Checkpoint 8: Production ready | 2 weeks | Approved 2026-12-13 |
| 10–11. Launch and handoff | Production deploy, staff training, guides | Checkpoint 9: Launch and handoff | 1 week | Not started |
| 12. Maintenance | Monthly updates, quarterly reviews | Ongoing | ~2 hours/month | — |

## Checkpoint 1 status

| Area | State | Notes |
| --- | --- | --- |
| Charter, goals, stakeholders, scope, exclusions, constraints | Complete (draft) | Waiting on developer review |
| Assumptions and risk register | Complete (draft) | A-01 to A-07 to confirm with the church |
| Decision log | Complete | 21 tracked; no-children's-data rule recorded |
| Sponsor and approvers | Needs stakeholder approval | Pastor to confirm |
| Verified church content | Blocked | Waiting on the discovery checklist; blocks Checkpoint 8, not this one |

## Next steps

1. Developer: review Checkpoint 1 and approve or change the proposals (scope release cut, D-14, D-18).
2. Developer: send the pastor the [discovery checklist](../01-initiation/discovery-checklist.md) and book one
   60-minute meeting with the pastor and office staff.
3. Developer: ask the church who should own the domain and accounts (D-19, D-21). Start early.
4. Next: draft the Checkpoint 2 SRS and user stories while content is gathered.
5. Then: write the stakeholder interview guide and research plan; run interviews after the Christmas season.
