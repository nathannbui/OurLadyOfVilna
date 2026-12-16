# Our Lady of Vilna Parish Website

**Giáo Xứ Đức Mẹ Vilna** · Vietnamese Martyrs Catholic Community

A bilingual (English and Vietnamese) parish website with one small, English-only staff dashboard.
Parishioners can find Mass times, news, events and contact details on any phone, and staff can post
announcements, events, photos, livestream links and bulletins without touching code.

> **Status:** Release 1 is built on `feat/r1-mvp` with the Figma "Sacred Heritage" design applied
> ([design notes](docs/04-design/README.md)). The stack is decided ([ADR-001](docs/adr/ADR-001-technology-stack.md)).
> No church fact is published until the parish verifies it (BR-01), so the live site shows "being confirmed"
> notices until the discovery checklist comes back.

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

```sh
npm install
cp .env.example .env.development.local   # signs you in to /admin locally
npm run dev                              # http://localhost:4321
npm run check                            # types, lint and tests
```

Deployment, Cloudflare Access, backups and publishing verified content: [operations guide](docs/operations/README.md).

## Where things are

| Path | What |
| --- | --- |
| `src/content/parish.ts` | Developer-maintained facts: schedules, contacts, sacraments, RE, ministries. Each block has `verified`. |
| `src/lib/domain/` | Business rules (BR-04, BR-10 to BR-16, BR-21, BR-30 to BR-34, BR-41) as pure, tested functions |
| `src/lib/db.ts`, `storage.ts`, `auth.ts` | D1, R2 and Cloudflare Access, the only platform-specific code |
| `src/lib/i18n.ts` | Language routing and every interface string in English and Vietnamese |
| `src/lib/translate.ts`, `src/lib/domain/translation.ts` | Live translation of staff-written content (ADR-004) |
| `src/pages/[lang]/` | Public pages. Visitors see plain addresses (`/mass-times/`); the middleware renders them in their language (D-26) |
| `src/views/` | Public page bodies as React components (`HomePage.tsx`, `MassTimesPage.tsx`, …) |
| `src/components/ui/`, `site/`, `islands/`, `admin/` | React components: shared pieces, header and footer, the interactive islands, dashboard forms |
| `src/pages/admin/` | Staff dashboard (English only) |
| `src/styles/tokens.css` | Design tokens: colors, type, spacing |
| `migrations/` | D1 schema. No table or column for children's data, enforced by `test/privacy.test.ts` |
| `test/` | Unit tests for every domain rule and the no-children's-data rule |
