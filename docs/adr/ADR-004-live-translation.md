# ADR-004: Live translation of staff-written content

**Status:** Accepted, 2026-12-15 · **Related:** D-24, BR-12, FR-05, BR-30

## Context
Staff post news, events, photo albums and livestream links in the dashboard, and every item has an English and a
Vietnamese version. Typing both is slow, so in practice one is often left empty and visitors see the other language
with a "not yet translated" label (BR-12). Nathan asked for translation that happens live, without code changes.

## Decision
- When staff save, any field written in only one language is translated into the other on the server, using
  Cloudflare Workers AI through the Worker's `AI` binding. The model is `@cf/aisingapore/gemma-sea-lion-v4-27b-it`
  (SEA-LION v4, made for Southeast Asian languages); `@cf/meta/m2m100-1.2b` is the fallback for short plain text.
- The model is told to keep formatting, links, times and names exactly, and to use standard Vietnamese Catholic
  terms. Answers that are empty, the wrong length, or missing a link from the source are refused.
- Each row records which of its fields are machine-made (`auto_lang`, migration 0002). The rules, in
  `src/lib/domain/translation.ts` and tested:
  - A staff edit to a machine-made field makes it theirs. It is never overwritten again.
  - If the source text changes and the machine-made side was not touched, it is translated again.
- Machine-made text goes live at once. Visitors reading it see "Translated automatically from …" on the item's page,
  and "Auto-translated" in lists. The dashboard marks the field until someone edits it.
- If translation fails or is unavailable, the save still succeeds, the field stays empty (or keeps its previous
  machine text), and staff are told.
- Developer-maintained text (`src/content/parish.ts`, `src/lib/i18n.ts`) is not machine-translated. Prayers,
  schedules and parish facts keep their human translation and review (`docs/content/translation-review.md`).

## Consequences
- Text staff write is sent to Workers AI, on the same Cloudflare account that hosts the site. The model page states
  zero data retention. Staff must still never name children in descriptions (BR-30).
- Cost is per use, at fractions of a cent per item, within Workers AI's daily free allocation for a parish's volume.
- Saving takes a few seconds longer when something is translated.
- Local development and CI do not reach Workers AI (`remoteBindings: false`). Saves in dev say translation did not
  work, unless `DEV_FAKE_TRANSLATE=1` is set, which marks text `[VI] …` / `[EN] …` to exercise the flow.
