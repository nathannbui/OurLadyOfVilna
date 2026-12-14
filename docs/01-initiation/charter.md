# Project charter

Checkpoint 1 · Draft, 2026-12-13 · Waiting on review

## Vision

Every parishioner, from a teenager to a grandparent who reads only Vietnamese, can find Mass times,
news and the way to participate in under a minute, on any phone.

## Mission

Give Our Lady of Vilna Parish (Giáo Xứ Đức Mẹ Vilna) and the Vietnamese Martyrs Catholic Community one
reliable, welcoming, bilingual place to share information and invite participation. Keep the church's
Vietnamese Catholic heritage at the center, and keep it simple enough for volunteer staff to run.

## Problem statement

Today parish information lives mainly in a printed document (the Liên Kết bulletin) and in word of mouth.
Some of that printed information is out of date: the baptism section is crossed out, and the schedules are
unverified. This causes four problems:

1. Visitors and English-speaking family members cannot easily find schedules or learn about the community.
2. Parishioners who miss Mass or the bulletin miss announcements and events.
3. Registrations and requests rely on paper and manual handling.
4. There is no single, current source of truth that staff can update quickly.

## Charter

| Item | Definition |
| --- | --- |
| Project name | Our Lady of Vilna Parish Website (Giáo Xứ Đức Mẹ Vilna) |
| Sponsor | Pastor of Our Lady of Vilna Parish (to confirm, D-01) |
| Project lead and developer | Nathan |
| Approvers | Pastor for content and policy; developer for technical decisions |
| Purpose | Give the parish a bilingual, accessible, reliable home online and a simple way for staff to keep it current |
| Objectives | BG-01 to BG-09 ([business-goals.md](business-goals.md)) |
| In scope | Release 1 and Release 2 in [scope.md](scope.md) |
| Out of scope | "Explicitly out of scope" in [scope.md](scope.md#explicitly-out-of-scope) |
| Budget | Under $100 a year operating cost; development is volunteer time |
| Target launch | Late spring 2027 (estimate, depends on content turnaround) |
| Success criteria | [Below](#success-criteria-launch--3-months) |

## Constraints

- Under $100 a year, all recurring costs included.
- One application, one repository, one staff dashboard.
- Public site in English and Vietnamese; dashboard in English only.
- No public accounts; staff use individual credentials.
- Facebook is the livestream provider.
- WCAG 2.2 AA.
- One part-time developer (about 8 to 10 hours a week).
- **No children's, student or class records on the website** (decided 2026-12-13). Religious education
  registration stays on paper with the parish.
- No payments without the church's approval.

## Assumptions (to confirm with the church)

| ID | Assumption |
| --- | --- |
| A-01 | The parish has, or can create, a church-owned email account to own the domain and services. |
| A-02 | At least one bilingual person can review Vietnamese and English translations before publication. |
| A-03 | Two to five staff members will use the dashboard. |
| A-04 | Most visitors use phones, many of them older and reading in Vietnamese. |
| A-05 | The parish has a Facebook page that already streams Mass. |
| A-06 | Religious education registration and class records stay with the parish, off the website. |
| A-07 | Authentic church photographs exist or can be taken before launch. |

## Success criteria (launch + 3 months)

- Staff publish announcements and events without developer help.
- Families find the religious education program details and the printable registration form on the site
  without calling the office.
- Annual run cost stays under $100 (about $11 if the plan holds).
- An automated accessibility check (axe) finds zero serious or critical issues, and a manual keyboard and
  screen-reader pass is done on key pages.
- In usability tests, older Vietnamese-speaking participants find the Sunday Mass time and switch language
  without help.
- The pastor signs off that all published information is current.

## Checkpoint 1 exit

Checkpoint 1 closes when the developer approves the scope and the pastor confirms the sponsor, approvers and
account ownership. Content verification does not block this checkpoint, but it blocks Checkpoint 8.
