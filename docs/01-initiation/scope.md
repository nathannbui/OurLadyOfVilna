# Scope, priorities and MVP

Checkpoint 1 · Draft, 2026-12-13 · The release cut is **Proposed**

The proposed MVP (Release 1) is the bilingual informational site plus the four core dashboard modules and
bulletins. Religious education registration stays offline: the site explains the program and offers the
printable form, but stores no information about children or classes. Email notifications and Mass intention
requests follow in Release 2.

## Confirmed scope

- **In:** a bilingual public website (no accounts) and one English-only staff dashboard, in one application.
- **Staff manage:** announcements, events, photos and Facebook livestream links. Bulletin uploads are proposed
  as a fifth module (D-14).
- **Developer maintains:** permanent pages, schedules, sacrament information, ministries, contact details,
  navigation and the design system. These are content files in the repository, not database rows.
- **Records kept:** none about children, students or classes (decided 2026-12-13). The only possible private
  records are Mass intention requests, if the church approves them for Release 2, and email subscribers.
- **Constraints:** under $100 a year, responsive, WCAG 2.2 AA, Facebook for livestreams, no payments without
  approval.

## Features by priority (MoSCoW)

R1 = launch MVP, R2 = about 1 to 3 months after launch, Later = enhancement backlog. "Gated on" names the open
decision that must close first ([decision-log.md](../planning/decision-log.md)).

| ID | Feature | Priority | Release | Goals | Gated on |
| --- | --- | --- | --- | --- | --- |
| F01 | Bilingual site (EN/VI), language switcher, hreflang | Must | R1 | BG-01, BG-09 | Translation reviewer |
| F02 | Regular Mass schedule + next-Mass indicator | Must | R1 | BG-02, BG-06 | D-02 |
| F03 | Confession schedule | Must | R1 | BG-02, BG-06 | D-02 |
| F04 | Sacrament pages: Baptism, Marriage, Reconciliation | Must | R1 | BG-06 | D-03, D-04 |
| F05 | Bulletins: latest PDF, archive by year | Must | R1 | BG-03, BG-04 | D-14 |
| F06 | Announcements (dashboard + public) | Must | R1 | BG-03, BG-07 | none |
| F07 | Events (dashboard + public) | Must | R1 | BG-05, BG-07 | none |
| F11 | Facebook livestream links (dashboard + public) | Must | R1 | BG-06, BG-07 | D-08 |
| F14 | Contact, directions, map link | Must | R1 | BG-02, BG-06 | D-01 |
| — | Staff authentication (individual accounts) | Must | R1 | BG-07 | D-21 |
| F08 | Religious education page + printable registration form (**no data stored**) | Must | R1 | BG-04, BG-06 | D-09 (form), D-10 (fee) |
| F10 | Photo gallery (albums) | Should | R1 | BG-05, BG-09 | Photo consent policy |
| F12 | Ministries and groups pages (static) | Should | R1 | BG-05 | D-07 |
| F13a | Email subscription + consent + unsubscribe | Should | R2 | BG-03 | D-16 |
| F13b | Send email notification from dashboard | Should | R2 | BG-03 | D-16 |
| F09 | Mass intention request form | Could | R2 | BG-04, BG-06 | D-11, D-12 |
| F15 | Protected records view (Mass intention requests only, if approved) | Could | R2 | BG-04 | D-11, D-20 |
| F14b | Contact form | Could | R2 | BG-03 | Who answers it |
| F13c | SMS notifications | Won't (now) | Later | BG-03 | D-17 |
| — | Online donations | Won't (now) | Later | BG-08 | Church request |
| — | Built-in bulletin editor and PDF generation | Won't (now) | Later | BG-04 | D-15 |

## Why this MVP boundary

- It answers the five homepage questions at launch: what church, where, when is Mass, what is happening, how
  to contact.
- Religious education information is a Must, but **registration itself stays offline, by decision**. The site
  publishes the program details and the printable form, and families return it to the parish as they do
  today. No children's data touches the website, which removes the project's biggest privacy risk.
- Email notifications move to R2. They need a consent process, a publishing workflow and a sender domain, and
  matter most once there is content worth notifying about.
- Mass intentions move to R2 because the approval process is undecided. R1 shows how to request one through
  the office.

## What the religious education feature (F08) must not do

These hold for every release, not just R1:

- No online registration form, upload or email-to-office form that collects a child's details.
- No database table, file bucket, log line or analytics event that holds a child's name, age, grade, class,
  parent contact tied to a child, or medical or sacramental record.
- No class rosters, attendance, grades, teacher or parent portals.
- The printable form is a static PDF that families fill in on paper. The site never receives it back.

Changing any of this needs a new, explicit decision recorded in the decision log, plus a diocesan policy check.

## Explicitly out of scope

Public accounts, membership directory, **children's, student or class records**, online religious education
registration, accounting, donation management, payments, attendance, grading, LMS or teacher and parent
portals, ministry portals, a page builder or general CMS, video hosting, mobile apps, microservices,
enterprise analytics, social feeds, marketing automation and AI features.

Change requests for anything here go to the backlog, not into the current release (R-08).
