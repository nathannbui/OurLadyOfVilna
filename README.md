# Our Lady of Vilna Parish Website

**Giáo Xứ Đức Mẹ Vilna** · Vietnamese Martyrs Catholic Community

A bilingual (English and Vietnamese) parish website with one small, English-only staff dashboard.
Parishioners can find Mass times, news, events and contact details on any phone, and staff can post
announcements, events, photos, livestream links and bulletins without touching code.

> **Status:** Phase 0, Initiation. Checkpoint 1 (Project initiation and scope) is drafted and waiting on review.
> There is no application code yet. The technology stack is a **proposal** (see [D-18](docs/planning/decision-log.md)),
> and no framework will be scaffolded until it is approved.

## Ground rules

- **No children's data, ever.** The website does not store information about children, students,
  religious education registrations or class records. Religious education registration stays on paper
  with the parish: the site shows program information and a printable form only.
  See [the decision log](docs/planning/decision-log.md#standing-decisions).
- **Nothing unverified gets published.** Every schedule, contact detail and sacrament requirement must be
  confirmed by the church first. Facts from the printed Liên Kết bulletin are unverified.
- **Budget under $100 a year**, all recurring costs included.
- **Keep it simple.** One application, one repository, one dashboard. No overengineering.

## Documentation

All planning and design documents live in [`docs/`](docs/README.md). Start here:

| Document | What it holds |
| --- | --- |
| [Project charter](docs/01-initiation/charter.md) | Vision, mission, problem, charter, constraints, assumptions, success criteria |
| [Business goals](docs/01-initiation/business-goals.md) | BG-01 to BG-09 and how each is measured |
| [Stakeholders](docs/01-initiation/stakeholders.md) | Who decides, who uses the site, and how each is engaged |
| [Scope and MVP](docs/01-initiation/scope.md) | Features by priority, release cut, and what is out of scope |
| [Risk register](docs/01-initiation/risk-register.md) | R-01 to R-09 |
| [Discovery checklist](docs/01-initiation/discovery-checklist.md) | What we need from the church |
| [Decision log](docs/planning/decision-log.md) | D-01 to D-21 and their status |
| [Phases and checkpoints](docs/planning/checkpoints.md) | Checkpoints 1 to 9, estimates, current status |

The master plan this was drawn from: [Master Plan & Checkpoint 1 (Claude Doc)](https://claude.ai/artifact/G3YPeeVYGPn6shfTwx1QWW).
If the two disagree, update both; the decision log in this repository is the record of what was decided.

## Working agreement

- Track work in GitHub Issues with one GitHub Project board.
- Branch names: `feat/…`, `fix/…`, `docs/…`. Open a pull request for every change, even working alone, so CI runs.
- Architecture decisions are recorded as ADRs in [`docs/adr/`](docs/adr/README.md).

## Setup

Not yet. Setup, scripts and deployment instructions will be added here once the stack (D-18) is approved
and the foundation sprint starts.
