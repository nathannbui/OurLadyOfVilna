# Decision log

Last updated 2026-12-15. Statuses: **Open** (no proposal yet or undecided), **Proposed** (recommendation
waiting on approval), **Decided**. A proposal is not a requirement until its owner approves it.
When a decision closes, update its row here and record the date and who decided.

## Standing decisions

These hold across every release and override anything else in the docs.

| Date | Decision | Decided by | Consequences |
| --- | --- | --- | --- |
| 2026-12-13 | **The website stores no children's information and no school or class records.** Religious education registration does not keep student data on the site. | Nathan (developer) | F08 is an information page plus a printable PDF form only; families return paper forms to the parish. No RE tables, uploads, form endpoints or logs. Removes R-04 by design. Reversing this needs a new recorded decision and a diocesan policy check. See [scope.md](../01-initiation/scope.md#what-the-religious-education-feature-f08-must-not-do). |

## Open decisions (D-01 to D-23)

| ID | Decision | Owner | Blocks | Proposal | Status |
| --- | --- | --- | --- | --- | --- |
| D-01 | Current contact info and leadership | Pastor / office | F14, About | None: verify every item | Decided |
| D-02 | Verified Mass and confession schedules | Pastor | F02, F03 | None: verify every time and day | Decided |
| D-03 | Current baptism requirements | Pastor | F04 | None: the printed section was crossed out | Proposed |
| D-04 | Current marriage requirements | Pastor | F04 | Confirm the "one year notice" rule still applies | Proposed |
| D-05 | Official EN and VI mission statement | Pastor | About | Publish the 1997 Vietnamese text as the original, with a church-reviewed English translation | Decided |
| D-06 | Logo and branding | Pastor / staff | Design | Use the existing logo if one exists; otherwise a typographic wordmark | Proposed |
| D-07 | Actual ministries and groups | Staff | F12 | None: collect a list | Proposed |
| D-08 | Facebook page and livestream links | Staff | F11, F14 | None: collect URLs | Decided |
| D-09 | Religious education registration form fields | RE coordinator | F08 | Start from the current paper form, then remove anything not needed. Published as a printable PDF only. | Decided |
| D-10 | Does Sunday school registration need payment? | Pastor | F08 | No online payment; families pay in person as today | Open |
| D-11 | Online Mass intention requests? | Pastor | F09 | R1: instructions only. R2: request form, staff call back to confirm, no online payment | Open |
| D-12 | Mass intention review and confirmation | Office | F09 | None: document how the office does it today | Open |
| D-13 | How staff retrieve registration records | RE coordinator + developer | F15 | No registration, student or class records on the website; records stay with the parish | Decided (2026-12-13, Nathan) |
| D-14 | Bulletin uploads in the dashboard? | Pastor / staff | F05 | Yes: a simple "upload this week's PDF" module | Proposed |
| D-15 | Bulletin editor later? | Pastor | Later | Defer; revisit 6 months after launch | Proposed |
| D-16 | Email notification workflow | Pastor / staff | F13 | Weekly bulletin email plus a "send to subscribers" button staff use deliberately; never automatic | Proposed |
| D-17 | SMS within budget? | Pastor + developer | F13c | Defer: fixed 10DLC registration fees alone use about half the budget, and Vietnamese diacritics cut segments to 70 characters | Proposed |
| D-18 | Final technology stack | Developer | Everything technical | Astro 7 + TypeScript on one Cloudflare Worker (`@astrojs/cloudflare` 15, `cf` CLI), D1, R2, Cloudflare Access. Turnstile and Resend arrive with the R2 forms. See [ADR-001](../adr/ADR-001-technology-stack.md) | Decided (2026-12-15, Nathan) |
| D-19 | Domain name and ownership | Pastor | Launch | A church-owned .org, registered in a church-owned account | Proposed |
| D-20 | Data retention and privacy policy | Pastor + diocese | F09, F13 | Covers only Mass intention requests and email subscribers (no children's data exists to retain); check diocesan policy | Proposed |
| D-21 | Staff access and account ownership | Pastor | Auth, launch | Church email address owns all accounts; at least two people hold owner access; developer is an admin | Proposed |
| D-22 | Information architecture | Developer | Navigation, URLs | Follow the Sacred Heritage design: Our parish (history, mission), Mass times, Parish life (bulletin, faith formation, parish groups, plus news & events and photo gallery), Prayer cards, Contact. Replaces the draft sitemap in docs/03-ux; validate with the card sort | Proposed |
| D-23 | Prayer cards feature | Pastor | Prayer cards | From the design: a rotating set of short prayers. Only prayers the parish approves are published. All five (Hope, Mercy, Peace, Faith, Love) approved by Nathan | Decided 2026-12-15 |
| D-24 | Live translation | Nathan | Dashboard, public pages | Staff write in one language; the other is machine-translated on save, goes live at once, and is marked as automatic until staff edit it (ADR-004). The mobile redesign is dropped | Decided 2026-12-15 |
| D-26 | Page addresses | Nathan | URLs, language switch | One address per page in both languages: the homepage is `/`, Mass times is `/mass-times/`, and so on. The language comes from the visitor's choice (a cookie), then their browser, then English. `/en/…` and `/vi/…` only switch the language and return to the plain address (`/home/` goes to `/`). Trade-offs accepted: search engines index one language, and a shared link opens in the reader's language | Decided 2026-12-15 |
| D-27 | Interface in React | Nathan | All components | Components and page bodies are React (`.tsx`) inside Astro, which still handles routing, data loading, the staff dashboard's form handling and the Worker build. The prayer fan and photo viewer are React islands; everything else renders on the server, and pages without an island load no framework code. Reasons: portfolio, easier upkeep, and other developers know React. See [ADR-005](../adr/ADR-005-react-components.md) | Decided 2026-12-15 |
| D-28 | Dashboard redesign | Nathan | Staff dashboard | The dashboard is a working tool, not a page of the website: a burgundy sidebar (a top bar with a Menu button on phones), one page header with the page's main action, a Home page of everyday jobs and what needs attention, lists instead of tables, and on edit pages a side panel for status, publish, pin, preview and delete. Sans-serif for everything you read and click; the serif only for page titles. Styles in `src/styles/admin.css` | Decided 2026-12-16 |
| D-29 | Announcement pictures, formatting buttons, homepage news | Nathan | Announcements and events | An announcement can carry one picture with a description in both languages (migration 0003, R2 `announcements/`, served only while published). Text boxes for announcements and events get Bold, Italic, Link and list buttons (Ctrl/⌘+B, I, K) that write the same plain-text marks staff can type; *italic* is new in `markup.ts`. Every current announcement reaches the homepage by itself, newest first, up to 6; “Keep at the top” (formerly Pin) holds up to 3 above the rest | Decided 2026-12-16 |
| D-30 | Remove the gold ornament | Nathan | All public pages | The circle-and-line rose-window ornament above section and page titles is removed everywhere; headings stand on their own | Decided 2026-12-16 |
| D-31 | Homepage Mass schedule as “This week” | Nathan | Homepage | Chosen from seven designs shown before commit (order of service, engraved card, hymn board, this week, lancet windows, church photo, bilingual light). The band shows Sunday to Saturday like a wall calendar: today highlighted, the next Mass marked, days without Mass say so, holy days on one line below; a list of days on phones. Heading left-aligned with a rule, like News & events | Decided 2026-12-17 |
| D-32 | Live Mass on the homepage | Nathan | Homepage, Livestream page, dashboard | Staff paste the live video's Facebook link and press “We’re live”; the homepage (right under the welcome) and the Livestream page show the Facebook player, muted until tapped, with “Watch on Facebook” always beside it (FR-51). It comes off by itself after 3 hours; staff can end it or add an hour. Chosen over automatic detection (needs a Facebook app and page token) and showing it at Mass times (could show nothing). CSP allows frames from www.facebook.com only. Migration 0004 adds `live_now` | Decided 2026-12-17 |
| D-33 | Site-wide polish, same look | Nathan | Every public page | One size for page titles (`--title`) and one for homepage section headings (`--section`), one section spacing (`--section-pad`), one button shape, one photo-frame line, sentence-case labels. The etching no longer shows a grey box; Mass times sit two across on phones; each pledge line sits level with its Vietnamese original. Colours, fonts and photographs are unchanged | Decided 2026-12-22 |
| D-34 | New layouts, same look | Nathan | Homepage, Our parish, Parish life, Parish groups, Faith formation, Contact, footer | Pages rebuilt from the parts already in use: arched windows, gold rules, burgundy bands (`ActionBand`), captioned photographs. No new colours, fonts or facts | Proposed 2026-12-22 |
| D-25 | Premium redesign, same look | Nathan | All public pages | Keep the Sacred Heritage colours, fonts and etching. Remove template tells (all-caps labels, arrow links, dot-joined meta, menu-only pages, repeated facts). Add elements from the church itself: lancet-window photo frames, rose-window ornament, paper grain, a drawn bulletin cover, a dark history section with the parish dates. Inner pages open with a sand header instead of the shared photo-on-the-right template | Decided 2026-12-15 |

> D-01, D-02, D-05, D-08 and D-09 are marked Decided in the master plan doc. Their content (contacts,
> schedules, mission text, links, form) still has to arrive from the church and be verified before it is
> published.

## Checkpoint approvals

| Date | Checkpoint | Approved by | Notes |
| --- | --- | --- | --- |
| 2026-12-15 | D-18 stack approved; R1 build started on `feat/r1-mvp` | Nathan | Visual design (Checkpoint 4) is applied from the Figma file "Sacred Heritage" on top of the working build. |
| 2026-12-13 | 2. Requirements (v1.0) | Nathan | Includes the upload caps (10 MB per image, 20 MB per PDF), the 3-pin limit and the 2.5 s LCP target. Open items in srs.md §6 remain gated on their decisions. |
