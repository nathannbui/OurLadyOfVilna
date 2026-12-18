# Software Requirements Specification

Checkpoint 2 · v1.0 · Approved by Nathan, 2026-12-13

This SRS states **what** the system must do, not how. It is technology-neutral: the stack (D-18) is still a
proposal. Requirement IDs are stable and never reused. Priorities follow the MoSCoW cut in
[scope.md](../01-initiation/scope.md); R1 = launch, R2 = 1 to 3 months after launch.

Related: [user stories](user-stories.md) · [business rules](business-rules.md) · [traceability](traceability-matrix.md)

## 1. Introduction

### 1.1 Purpose
A bilingual (English/Vietnamese) public website for Our Lady of Vilna Parish, plus one English-only staff
dashboard for frequently changing content.

### 1.2 Definitions

| Term | Meaning |
| --- | --- |
| Visitor | Anyone using the public site. No account, no login. |
| Staff | A named person the parish allows into the dashboard. |
| Owner | Staff who can add and remove other staff (at least two people, D-21). |
| Developer | Maintains permanent pages, schedules and code through the repository. |
| Dynamic content | Announcements, events, photo albums, livestream links, bulletins: managed by staff. |
| Static content | Home, About, Worship, Sacraments, RE info, Ministries, Contact: managed by the developer. |
| Published | Visible on the public site. Draft items are visible only in the dashboard. |
| Verified | Confirmed in writing by the church, with a "last verified" date. |

### 1.3 Standing constraint
The system stores **no information about children, students, religious education registrations or classes**,
in any release ([decision log](../planning/decision-log.md#standing-decisions)). Any requirement that would
need such data is out of scope.

## 2. Overall description

### 2.1 User classes

| Class | Language | Device | Needs |
| --- | --- | --- | --- |
| Vietnamese-speaking parishioners (many older) | VI | Phone | Mass times, news, large readable text |
| English-speaking members and visitors | EN | Phone, desktop | Where, when, how to take part |
| Parents and guardians | EN/VI | Phone | RE program info and printable form |
| Staff (2 to 5) | EN | Desktop, phone | Post content fast with little training |
| Developer | EN | Desktop | Maintain static content, deploy, restore |

### 2.2 Assumptions and dependencies
See A-01 to A-07 in the [charter](../01-initiation/charter.md#assumptions-to-confirm-with-the-church).
Facebook hosts livestreams. Church content must be verified before publication (BR-01).

## 3. Functional requirements

### 3.1 Bilingual public site (F01)

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-01 | Every public page exists in English and Vietnamese at its own language-prefixed URL. | Must · R1 |
| FR-02 | A language switcher is on every public page and keeps the visitor on the equivalent page in the other language. | Must · R1 |
| FR-03 | The site remembers the visitor's last chosen language on the same device without an account. | Should · R1 |
| FR-04 | Pages declare their language and alternate-language links for search engines. | Must · R1 |
| FR-05 | When a dynamic item lacks a translation, the other language's text is shown with a "not yet translated" note (BR-12). | Must · R1 |
| FR-06 | Vietnamese text, including all diacritics, displays correctly everywhere (pages, titles, PDFs' link text, emails). | Must · R1 |

### 3.2 Worship: Mass and confession schedules (F02, F03)

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-10 | Show the regular weekly Mass schedule, with the language of each Mass. | Must · R1 |
| FR-11 | Show the next upcoming Mass on the homepage, computed in the parish's time zone (America/New_York). | Must · R1 |
| FR-12 | Show the confession schedule. | Must · R1 |
| FR-13 | Show a "last verified" date beside each schedule. | Must · R1 |
| FR-14 | Staff can post a schedule change (holiday, cancellation) as an announcement that appears beside the schedule until it expires. | Should · R1 |

### 3.3 Sacraments (F04)

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-20 | Provide pages for Baptism, Marriage and Reconciliation with requirements, steps and whom to contact. | Must · R1 |
| FR-21 | A sacrament page is hidden from navigation until its content is verified (BR-01). | Must · R1 |

### 3.4 Announcements (F06)

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-30 | Staff can create, edit, publish, unpublish and delete announcements with EN and VI title and body. | Must · R1 |
| FR-31 | An announcement has an optional publish date and optional expiry date; expired items leave public lists automatically. | Must · R1 |
| FR-32 | Staff can pin up to 3 announcements to the homepage (BR-21). | Should · R1 |
| FR-33 | Visitors see current announcements newest first, with a detail page each. | Must · R1 |
| FR-34 | Announcement bodies allow plain text with limited formatting (paragraphs, bold, links, lists) only. | Must · R1 |

### 3.5 Events (F07)

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-40 | Staff can create, edit, publish, unpublish and delete events with EN/VI title and description, start, optional end, location and optional image. | Must · R1 |
| FR-41 | Visitors see upcoming events in date order; past events move to a past-events list. | Must · R1 |
| FR-42 | The homepage shows the next 3 upcoming published events (BG-05). | Must · R1 |
| FR-43 | Visitors can add an event to their own calendar (.ics download). | Could · R1 |

### 3.6 Livestream (F11)

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-50 | Staff can set the Facebook livestream link(s) and an optional label and schedule note. | Must · R1 |
| FR-51 | The public livestream page always shows a direct link to Facebook; an embedded player is an enhancement only (R-07). | Must · R1 |
| FR-52 | While staff have marked a stream live, the homepage and the Livestream page show the Facebook player (muted autoplay) and a direct link; it ends by itself after 3 hours (D-32). | Should · R1 |

### 3.7 Bulletins (F05, gated on D-14)

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-60 | Staff can upload a bulletin PDF with its bulletin date. | Must · R1 |
| FR-61 | Visitors can open the latest bulletin from the homepage in one tap. | Must · R1 |
| FR-62 | Visitors can browse past bulletins by year. | Must · R1 |
| FR-63 | Staff can replace or delete a bulletin. | Must · R1 |

### 3.8 Photo gallery (F10)

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-70 | Staff can create albums (EN/VI title, date) and upload photos with alt text. | Should · R1 |
| FR-71 | Photos are resized before storage to a full size and a thumbnail. | Should · R1 |
| FR-72 | Staff must confirm consent before publishing an album that shows minors (BR-30). | Should · R1 |
| FR-73 | Visitors can browse albums and view photos full screen on a phone. | Should · R1 |

### 3.9 Religious education information (F08)

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-80 | Provide an RE page in EN/VI with program description, schedule, ages, fees (if any, D-10) and how to register in person. | Must · R1 |
| FR-81 | Provide the registration form as a downloadable, printable PDF. | Must · R1 |
| FR-82 | The site provides **no** way to submit, upload or email registration details or any child's information (BR-02). | Must · all releases |

### 3.10 Static content pages (F12, F14)

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-90 | Provide Home, About (history, mission, leadership), Ministries, and Contact pages in EN/VI. | Must · R1 (Ministries: Should) |
| FR-91 | Contact page shows address, phone, office hours, email and a link that opens directions in the visitor's map app. | Must · R1 |
| FR-92 | Phone numbers are tappable to call on a phone. | Must · R1 |

### 3.11 Staff dashboard and access

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-100 | Only allowlisted staff can reach any dashboard page or dashboard action; everyone else is refused before any data is shown. | Must · R1 |
| FR-101 | Each staff member signs in as themselves; there are no shared logins. | Must · R1 |
| FR-102 | Owners can add and remove staff; removal takes effect on the next request. | Must · R1 |
| FR-103 | The dashboard is English only and shows each module (announcements, events, albums, livestream, bulletins) from one home screen. | Must · R1 |
| FR-104 | Each item shows draft/published state and a preview of how it will look before publishing. | Should · R1 |
| FR-105 | Every create, update, publish, delete, upload and staff change is written to an audit log (who, what, when), without copying form contents. | Must · R1 |
| FR-106 | Destructive actions ask for confirmation. | Must · R1 |

### 3.12 Release 2

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-200 | Visitors can subscribe to email updates with explicit consent and a chosen language (F13a). | Should · R2 |
| FR-201 | Every email has a one-click unsubscribe; unsubscribing deletes the subscriber's details (BR-41). | Should · R2 |
| FR-202 | Staff can deliberately send a published announcement or bulletin to subscribers; nothing sends automatically (F13b, D-16). | Should · R2 |
| FR-210 | Visitors can request a Mass intention (requester name, contact, intention, preferred dates) if D-11 approves it (F09). | Could · R2 |
| FR-211 | Staff can view, mark confirmed and delete Mass intention requests in a protected view (F15). | Could · R2 |
| FR-220 | A contact form delivers messages to a parish address the church names (F14b). | Could · R2 |

## 4. Non-functional requirements

| ID | Category | Requirement | Priority |
| --- | --- | --- | --- |
| NFR-01 | Accessibility | Public site and dashboard meet WCAG 2.2 AA. Automated axe checks find zero serious or critical issues on key pages. | Must |
| NFR-02 | Readability | Body text at least 18 px on phones; tap targets at least 44 × 44 px; works at 200% zoom without horizontal scrolling. | Must |
| NFR-03 | Responsiveness | Every page works from 320 px wide up to desktop. | Must |
| NFR-04 | Performance | On a mid-range phone over a slow 4G profile, public pages reach Largest Contentful Paint in ≤ 2.5 s; public pages ship minimal JavaScript. | Must |
| NFR-05 | Usability | A first-time visitor finds the Sunday Mass time in under 30 s (BG-06). Staff publish an announcement unaided after one training session (BG-07). | Must |
| NFR-06 | Security | Dashboard and its actions are protected server-side on every request; public forms have spam protection and rate limits; uploads restricted to JPEG, PNG, WebP and PDF, checked by content and size-capped. | Must |
| NFR-07 | Security | User-entered text is sanitized on display; a strict Content Security Policy is set. | Must |
| NFR-08 | Privacy | No children's data (BR-02). Personal data never appears in logs, error reports or public storage. Each form shows a short bilingual privacy notice. | Must |
| NFR-09 | Availability | Public pages stay up on the free tier; the site never "sleeps". Target 99.5% monthly. | Should |
| NFR-10 | Backup | Data can be restored to a point within the last 7 days; a restore is tested quarterly. | Must |
| NFR-11 | Cost | Total recurring cost under $100/year (BG-08); cost reviewed quarterly. | Must |
| NFR-12 | Maintainability | One repository, one application, one deployment; automated type checks, lint and tests run on every pull request. | Must |
| NFR-13 | Portability | Data exportable in standard formats (SQL/CSV, plain files) so the host can be changed. | Should |
| NFR-14 | SEO | Each page has a unique title and description in its language; a sitemap lists both languages. | Should |
| NFR-15 | Browser support | Latest two versions of Safari (iOS and macOS), Chrome (Android and desktop), Edge and Firefox. | Must |

## 5. Out of scope

As listed in [scope.md](../01-initiation/scope.md#explicitly-out-of-scope). Notably: online RE registration,
any child, student or class records, public accounts, payments and donations, SMS.

## 6. Open items that affect requirements

| Item | Affects | Decision |
| --- | --- | --- |
| Bulletin upload module | FR-60 to FR-63 | D-14 |
| RE fee wording | FR-80 | D-10 |
| Mass intention flow | FR-210, FR-211 | D-11, D-12, D-20 |
| Email workflow | FR-200 to FR-202 | D-16 |
| Photo consent rules | FR-72, BR-30 | Diocesan policy, D-20 |
| Staff ownership | FR-100 to FR-102 | D-21 |
