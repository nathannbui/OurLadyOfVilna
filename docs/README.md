# Documentation

Documents are grouped by SDLC phase. Each phase ends at a checkpoint (see [checkpoints.md](planning/checkpoints.md)).

| Folder | Contents | Checkpoint |
| --- | --- | --- |
| [01-initiation/](01-initiation/) | Charter, business goals, stakeholders, scope, risks, discovery checklist | 1. Scope (drafted) |
| [02-requirements/](02-requirements/README.md) | SRS, user stories, business rules, traceability matrix | 2. Requirements |
| [03-ux/](03-ux/README.md) | Research plan, findings, personas, sitemap, flows, wireframes | 3. UX |
| [04-design/](04-design/README.md) | Design system, tokens, components, Figma links | 4. Visual design |
| [05-architecture/](05-architecture/README.md) | C4 diagrams, ERD, data dictionary, threat model | 5. Architecture |
| [adr/](adr/README.md) | Architecture decision records, one file each | 5 onward |
| [planning/](planning/) | Decision log, checkpoints, roadmap, backlog notes | All |
| [operations/](operations/README.md) | Deploy, backup and restore, monitoring, costs | 8 to 9 |
| [handoff/](handoff/README.md) | Staff guide (EN), maintainer guide, account ownership | 9. Launch and handoff |

## Conventions

- IDs are stable and never reused: `BG-` business goals, `F` features, `D-` decisions, `A-` assumptions, `R-` risks.
- Mark anything not yet approved as **Proposed**. A proposal is not a requirement until the developer, or the church where noted, approves it.
- Church facts (schedules, contacts, requirements) are **unverified** until the church confirms them in writing.
