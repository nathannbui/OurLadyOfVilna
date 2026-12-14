# User stories and acceptance criteria

Checkpoint 2 · v1.0 · Approved by Nathan, 2026-12-13

Format: *As a [user], I want [goal], so that [reason].* Acceptance criteria use Given / When / Then and are
written so each can become an automated or manual test. Stories are grouped into epics that match the
features in [scope.md](../01-initiation/scope.md). Sizes (S/M/L) are rough and will be refined at Checkpoint 6.

Personas are placeholders until UX research (Checkpoint 3): **Bà Lan** (72, reads Vietnamese, phone only),
**Minh** (parent, bilingual), **Sarah** (English-speaking visitor), **Thu** (office staff).

---

## Epic E1: Bilingual site (F01)

### US-01 · Read the site in my language · Must · R1 · M
As a Vietnamese-speaking parishioner, I want every page in Vietnamese, so that I understand it fully.
- **AC1** Given I open any public page, when I choose Tiếng Việt, then the same page loads in Vietnamese at a `/vi/` URL.
- **AC2** Given I'm on `/vi/…`, when I tap English, then I land on the English version of the same page, not the homepage.
- **AC3** Given I chose Vietnamese earlier on this phone, when I return to the site root, then I'm sent to the Vietnamese homepage.
- **AC4** All Vietnamese diacritics render correctly on the page, in page titles and in link previews.

### US-02 · See untranslated items rather than nothing · Must · R1 · S
As a parishioner, I want to still see an announcement that hasn't been translated yet, so that I don't miss news.
- **AC1** Given an announcement has only English text, when I view the Vietnamese site, then I see the English text with a "Chưa được dịch / not yet translated" label.
- **AC2** The item appears in the same lists and order as translated items.

## Epic E2: Mass and confession (F02, F03)

### US-03 · Find the Sunday Mass time fast · Must · R1 · M
As Bà Lan, I want the next Mass time on the homepage, so that I don't have to search.
- **AC1** Given it is Saturday 6 pm parish time, when I open the homepage, then it shows the next scheduled Mass with day, time and language.
- **AC2** Given a Mass was cancelled by an active schedule-change notice, then the indicator skips it and shows the notice.
- **AC3** The indicator is correct across the daylight-saving change (BR-04).
- **AC4** In usability testing, a first-time visitor finds the Sunday Mass time in under 30 seconds.

### US-04 · See the full weekly schedule · Must · R1 · S
As Sarah, I want the full Mass and confession schedule, so that I can plan a visit.
- **AC1** The Worship page lists each Mass with day, time and language, and the confession times.
- **AC2** Each schedule shows "Last verified: [date]".
- **AC3** The schedule is readable at 320 px width and at 200% zoom without sideways scrolling.

### US-05 · Post a schedule change · Should · R1 · S
As Thu, I want to post a holiday or cancellation notice, so that people don't come at the wrong time.
- **AC1** Given I create an announcement marked "schedule change" with an expiry date, when it is published, then it appears beside the schedule and on the homepage.
- **AC2** After its expiry, it disappears from both without any action.

## Epic E3: Sacraments (F04)

### US-06 · Learn how to arrange a baptism or wedding · Must · R1 · S
As Minh, I want clear sacrament requirements and a contact, so that I can start the process.
- **AC1** Baptism, Marriage and Reconciliation each have a page in both languages with requirements, steps and a tappable contact.
- **AC2** Given a sacrament page is not yet verified by the church, then it is not reachable from navigation (BR-01).

## Epic E4: Announcements (F06)

### US-07 · Publish an announcement myself · Must · R1 · M
As Thu, I want to write and publish an announcement in both languages, so that news goes out without the developer.
- **AC1** Given I'm signed in, when I fill an English and/or Vietnamese title and body and press Publish, then it appears on the public site within a minute.
- **AC2** Given no title in either language, when I press Save, then I see "Add a title in English or Vietnamese" and nothing is saved (BR-10).
- **AC3** Given an expiry date earlier than the publish date, then saving is refused with a clear message (BR-13).
- **AC4** Script tags or HTML in the body are shown as text or removed, never executed (NFR-07).
- **AC5** After one training session, staff complete this unaided in usability testing (BG-07).

### US-08 · Schedule and expire announcements · Must · R1 · S
As Thu, I want to set when an announcement appears and disappears, so that I can prepare it ahead.
- **AC1** Given a future publish date, the item is hidden publicly until that time.
- **AC2** Given an expiry date in the past, the item is no longer in public lists.

### US-09 · Pin important news · Should · R1 · S
As Thu, I want to pin key announcements to the homepage, so that everyone sees them.
- **AC1** Up to 3 pinned announcements show on the homepage, most recent first.
- **AC2** Given 3 are pinned, when I pin a 4th, I'm asked which one to unpin (BR-21).

## Epic E5: Events (F07)

### US-10 · Post an event · Must · R1 · M
As Thu, I want to post an event with date, time and place, so that parishioners can attend.
- **AC1** Given valid fields, when I publish, then the event shows in upcoming events in date order.
- **AC2** Given an end before the start, saving is refused (BR-14).
- **AC3** The homepage shows the next 3 upcoming published events.

### US-11 · See what's coming up · Must · R1 · S
As a parishioner, I want a list of upcoming events, so that I can join in.
- **AC1** Events move to "Past events" after they end (BR-15).
- **AC2** Each event has a detail page with a tappable address that opens my map app.
- **AC3** *(Could)* I can download an .ics file to add it to my calendar.

## Epic E6: Livestream (F11)

### US-12 · Watch Mass online · Must · R1 · S
As a homebound parishioner, I want a reliable link to the livestream, so that I can watch Mass.
- **AC1** The livestream page always shows a direct "Watch on Facebook" link.
- **AC2** Given the Facebook embed fails or is blocked, the direct link is still visible and works.
- **AC3** Given I'm staff, when I update the livestream link, the public page shows the new link.

## Epic E7: Bulletins (F05, gated on D-14)

### US-13 · Upload this week's bulletin · Must · R1 · S
As Thu, I want to upload the bulletin PDF, so that people can read it online.
- **AC1** Given a PDF under the size cap and a bulletin date, when I upload, then it becomes the "latest bulletin" on the homepage.
- **AC2** Given a non-PDF file renamed to .pdf, the upload is refused (BR-31).
- **AC3** Given a bulletin already exists for that date, I'm asked to confirm replacing it (BR-33).

### US-14 · Read the bulletin and past issues · Must · R1 · S
As a parishioner, I want to open the latest bulletin and find old ones, so that I can catch up.
- **AC1** The latest bulletin opens from the homepage in one tap.
- **AC2** The archive lists bulletins grouped by year, newest first.

## Epic E8: Photo gallery (F10)

### US-15 · Share event photos · Should · R1 · M
As Thu, I want to upload an album of photos, so that the community sees parish life.
- **AC1** Photos are resized before storage to a full-size image and a thumbnail.
- **AC2** An album cannot be published until every photo has alt text (BR-34).
- **AC3** Given the album shows minors, I must tick "Photo consent policy met" before publishing (BR-30).

### US-16 · Browse photos on my phone · Should · R1 · S
As a parishioner, I want to browse albums, so that I can see recent events.
- **AC1** Albums list newest first; tapping a photo opens it full screen with swipe or next/previous buttons, usable by keyboard.

## Epic E9: Religious education info (F08)

### US-17 · Find RE information and the form · Must · R1 · S
As Minh, I want the program details and the registration form, so that I can register my child at the parish.
- **AC1** The RE page shows the program description, schedule, age groups, fee information (D-10) and how to hand in the form, in both languages.
- **AC2** The registration form downloads as a printable PDF.
- **AC3** The page shows no online form, upload field or email-to-submit option for registration.

### US-18 · Keep children's data off the site · Must · all releases · S
As the pastor, I want the website never to hold children's information, so that the parish carries no online risk for minors' data.
- **AC1** The data model contains no table, column or storage bucket for children, students, classes or RE registrations (checked at Checkpoint 5 review).
- **AC2** No public endpoint accepts RE registration data (checked by an automated route test).
- **AC3** Logs and error reports contain no form contents (NFR-08).

## Epic E10: Static pages (F12, F14)

### US-19 · Learn about the parish · Must · R1 · S
As Sarah, I want to read about the parish's history and mission, so that I understand the community.
- **AC1** About shows the history, the mission (Vietnamese original with church-reviewed English, D-05) and leadership.

### US-20 · Contact the parish and get directions · Must · R1 · S
As Sarah, I want the address, phone and directions, so that I can visit or call.
- **AC1** Tapping the phone number starts a call on a phone.
- **AC2** Tapping the address opens directions in my map app.
- **AC3** Office hours and email are shown.

### US-21 · Find a ministry · Should · R1 · S
As a parishioner, I want a list of ministries and contacts, so that I can get involved.
- **AC1** Each ministry has a name, short description and contact, in both languages.

## Epic E11: Staff access and dashboard

### US-22 · Sign in as myself · Must · R1 · M
As Thu, I want to sign in with my own church email, so that only I can act as me.
- **AC1** Given I'm on the allowlist, I can reach the dashboard after signing in.
- **AC2** Given I'm not on the allowlist, I'm refused and see no dashboard data.
- **AC3** Every dashboard action re-checks access on the server, not just the page (NFR-06).

### US-23 · Manage staff access · Must · R1 · S
As an owner, I want to add and remove staff, so that access follows who works at the parish.
- **AC1** A removed person is refused on their next request.
- **AC2** Given only two owners remain, removing or demoting one is refused (BR-41).

### US-24 · See what changed · Must · R1 · S
As an owner, I want an activity log, so that I can see who changed what.
- **AC1** Each create, edit, publish, delete, upload and staff change appears with who, what and when.
- **AC2** The log never shows the content of forms or personal details (BR-42).

### US-25 · Preview before publishing · Should · R1 · S
As Thu, I want to preview an item, so that I catch mistakes before people see them.
- **AC1** Draft items have a preview that matches the public layout in both languages and are invisible to the public.

## Epic E12: Release 2

### US-30 · Subscribe to updates · Should · R2 · M
As a parishioner, I want weekly bulletin emails in my language, so that I don't miss news.
- **AC1** Subscribing requires ticking a consent box; consent time is recorded (BR-50).
- **AC2** Every email has a one-click unsubscribe that deletes my details (BR-51).

### US-31 · Send an update to subscribers · Should · R2 · S
As Thu, I want to send a published item to subscribers, so that news reaches inboxes.
- **AC1** Sending requires a deliberate action and confirmation showing the recipient count; nothing sends automatically (BR-52).

### US-32 · Request a Mass intention · Could · R2 · M · gated on D-11
As a parishioner, I want to request a Mass intention online, so that I don't have to call during office hours.
- **AC1** The form collects only the requester's name, contact, intention and preferred dates, with a bilingual privacy notice.
- **AC2** Staff see requests only in the protected view and can mark them confirmed or delete them.
- **AC3** Requests are deleted 90 days after the Mass date (BR-53, proposed).
