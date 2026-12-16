# Architecture and data (Checkpoint 5)

Decisions: [ADR-001](../adr/ADR-001-technology-stack.md) (stack), [ADR-002](../adr/ADR-002-staff-authentication.md)
(authentication), [ADR-003](../adr/ADR-003-media-and-uploads.md) (media).

## Shape

One Cloudflare Worker serves everything: public pages (rendered on request, in React views, ADR-005), `/media/*`, and the
`/admin` dashboard behind Cloudflare Access. D1 holds the data; R2 holds files.

## Data model (`migrations/0001_init.sql`)

| Table | Holds | Personal data |
| --- | --- | --- |
| `staff` | Dashboard users, role, removal date | Staff name and church email |
| `announcements` | EN/VI title and body, type, cancelled Masses, publish/expiry, pin | None |
| `events` | EN/VI title and description, start/end, location, picture | None |
| `albums`, `photos` | Album metadata, consent confirmation, photo keys, EN/VI alt text | None (alt text never names children, BR-30) |
| `livestreams` | Facebook links, EN/VI labels and notes | None |
| `bulletins` | Bulletin date, file key, size | None |
| `audit_log` | Actor ID, action, item type, item ID, time (BR-42) | Staff ID only |

The data model contains no tables or fields for children, students, religious education registrations or
classes (see the [decision log](../planning/decision-log.md#standing-decisions)). `test/privacy.test.ts` fails
the build if one appears.

Still to do for Checkpoint 5: C4 diagrams and the STRIDE threat model.
