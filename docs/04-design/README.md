# Visual design (Checkpoint 4)

Figma: [Our Lady of Vilna Parish · Sacred Heritage](https://www.figma.com/design/MqzR7lOscrVn4Sv6ftsTwH/Our-Lady-of-Vilna-Parish--%E2%80%A2--Sacred-Heritage?node-id=0-1)
(page "01 / Parish home", the "Sterling Street" redesign; the earlier version is archived and hidden in the file).

Applied to the code on 2026-12-15.

## Where the design lives in code

| Design | Code |
| --- | --- |
| Palette, surfaces, spacing, radii | `src/styles/tokens.css` (names follow the file's "01 • Palette" and "03 • Layout" collections) |
| Type: Newsreader (headings), Be Vietnam Pro (text), Lora italic (card titles) | Self-hosted with `@fontsource`, Vietnamese subsets included |
| Symbols (façade, bell, globe, arrows, …) | `src/components/Icon.astro`, exported from the file's components |
| Masthead, menus, footer, photo credits dialog | `src/layouts/Base.astro` (menus are `<details>`, credits use the native popover: both work without JavaScript) |
| Home: Welcome, Weekend Mass, Parish life, Prayer cards, Parish history | `src/pages/[lang]/index.astro` |
| Inner page template ("page-body": trail, title, copy, photo) | `src/components/PageSpread.astro` |
| Weekend Mass timetable (band and page) | `src/components/MassTimetable.astro` |
| Prayer cards fan | `src/components/PrayerFan.astro` |
| Photographs and etching | `public/images/` (WebP, exported from the file at 2×) |

## Deliberate differences from the file

- **Release 1 features the design doesn't draw** are placed in its visual language: a "News & events" section on the
  homepage (pinned announcements, next 3 events, latest bulletin, livestream), the bulletin archive on the Liên Kết
  bulletin page, sacrament pages under Faith formation, and News & events and Photo gallery added to the Parish life
  menu. Schedule-change notices appear as a strip under the Weekend Mass band and on Mass times (FR-14).
- **Body text is 18 px on phones** (the file uses 15–16 px) to meet NFR-02.
- **Next Mass** (FR-11) is a line under "Weekend Mass" in the band.
- **Sound toggle on the prayer cards is left out.** The file has no audio, and the site does not play sound unasked.
  Pause remains (WCAG 2.2.2), and the fan does not move at all for visitors who prefer reduced motion.
- **Prayer cards:** the file has one prayer (Peace). The other four are drafts in `src/content/parish.ts` and stay
  hidden on the live site until approved.
- The file's prototype dialogs for Mission, Mass times, Faith formation and Parish groups are real pages instead.

## Photo credits (CC BY-SA 4.0)

The three church photographs are by Farragutful on Wikimedia Commons; the etching is an AI-assisted adaptation of
the Sterling Street photograph. Attribution is in the footer's "Photo credits" dialog and must stay on the site.
Adapted images are shared under the same license.
