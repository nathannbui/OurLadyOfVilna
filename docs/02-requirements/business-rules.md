# Business rules

Checkpoint 2 · v1.0 · Approved by Nathan, 2026-12-13

Business rules are the policies the system must enforce regardless of screen or technology. Rules marked
**(domain)** become pure, unit-tested functions in code; the rest are process or content rules.

## Content and verification

| ID | Rule | Source |
| --- | --- | --- |
| BR-01 | Church facts (schedules, contacts, leadership, sacrament requirements) are published only after the church verifies them in writing. Each schedule shows its last verified date. | BG-02, R-01 |
| BR-02 | The system never collects, stores, uploads, logs or transmits information about children, students, RE registrations or classes. | Standing decision 2026-12-13 |
| BR-03 | Machine translation is never published without review by a bilingual reviewer. | R-02, A-02 |
| BR-04 | Times are stored and computed in the parish time zone, America/New_York, including daylight-saving changes. **(domain)** | FR-11 |

## Announcements and events

| ID | Rule | Source |
| --- | --- | --- |
| BR-10 | An item needs a title in at least one language to be saved, and a title in English **or** Vietnamese to be published. **(domain)** | FR-30, FR-40 |
| BR-11 | A published item is publicly visible when now ≥ publish date (if set) and now < expiry date (if set). **(domain)** | FR-31 |
| BR-12 | When the visitor's language is missing for an item, show the other language and a "not yet translated" label; never hide the item. **(domain)** | FR-05 |
| BR-13 | An announcement's expiry date must be after its publish date. **(domain)** | FR-31 |
| BR-14 | An event's end, if set, must be at or after its start. **(domain)** | FR-40 |
| BR-15 | An event is "upcoming" until its end (or its start if there is no end); then it moves to past events. **(domain)** | FR-41 |
| BR-16 | The next-Mass indicator shows the first scheduled Mass starting after now, skipping Masses cancelled by an active schedule-change announcement. **(domain)** | FR-11, FR-14 |

## Homepage

| ID | Rule | Source |
| --- | --- | --- |
| BR-20 | The homepage shows the next Mass, the latest bulletin, up to 6 current announcements (up to 3 kept at the top, then the newest, each with its picture) and the next 3 upcoming events. | BG-05, BG-06 |
| BR-21 | At most 3 announcements may be pinned at once; pinning a 4th asks staff to unpin one. **(domain)** | FR-32 |

## Media and uploads

| ID | Rule | Source |
| --- | --- | --- |
| BR-30 | An album showing minors may be published only after staff confirm the parish's photo consent policy is met. Captions and alt text never name children. | R-04, diocesan policy |
| BR-31 | Only JPEG, PNG and WebP images and PDF bulletins are accepted, checked by file content, not extension. Size caps: 10 MB per image before resizing, 20 MB per PDF. **(domain)** | NFR-06 |
| BR-32 | Uploaded files get random names; the original filename is not exposed. | NFR-06 |
| BR-33 | One bulletin per bulletin date; uploading another for the same date replaces it after confirmation. **(domain)** | FR-60, FR-63 |
| BR-34 | Every image has alt text before an album is published. **(domain)** | NFR-01 |

## Staff and access

| ID | Rule | Source |
| --- | --- | --- |
| BR-40 | Dashboard access requires being on the staff allowlist at the time of each request. | FR-100, FR-102 |
| BR-41 | At least two owners must exist at all times; the last two owners cannot be removed or demoted. **(domain)** | D-21 |
| BR-42 | Audit entries record actor, action, item type, item ID and time only; never form contents or personal data. | FR-105, NFR-08 |

## Release 2 (subscriptions and Mass intentions)

| ID | Rule | Source |
| --- | --- | --- |
| BR-50 | A subscriber is added only with explicit consent; consent time and channel are recorded. | FR-200 |
| BR-51 | Unsubscribing deletes the subscriber's details immediately. | FR-201, D-20 |
| BR-52 | Emails to subscribers are sent only by a deliberate staff action, never automatically. | D-16 |
| BR-53 | Mass intention requests are deleted 90 days after the requested Mass date (proposed, D-20). | D-20 |
| BR-54 | No online payment is taken for Mass intentions; staff confirm by phone or in person. | D-11 |
