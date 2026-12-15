# ADR-003: Media storage and uploads

**Status:** Accepted, 2026-12-15 · **Related:** FR-60 to FR-73, BR-30 to BR-34, NFR-06

## Decision
- Accepted types are checked by their first bytes, never by name or claimed type: JPEG, PNG, WebP and PDF.
  Caps: 10 MB per image, 20 MB per PDF (BR-31).
- Files are stored in R2 as `bulletins|photos|events/<128-bit random hex>.<ext>`. Original names are never
  stored or shown (BR-32).
- Photos are resized in the browser to a 2000 px full image and a 600 px thumbnail (WebP, JPEG fallback). This
  also strips EXIF, including GPS location.
- `/media/<key>` serves a file only if **published** content references it. Staff see drafts through
  `/admin/media/<key>`, which sits behind authentication.
- Deleting or replacing an item deletes its file from R2.

## Consequences
- Draft photos (which may show minors before consent is confirmed) are never publicly reachable.
- No paid image transformation service is needed.
