# Visual design (Checkpoint 4)

Figma: [Our Lady of Vilna Parish · Sacred Heritage](https://www.figma.com/design/MqzR7lOscrVn4Sv6ftsTwH/Our-Lady-of-Vilna-Parish--%E2%80%A2--Sacred-Heritage?node-id=0-1)
(page "01 / Parish home", the "Sterling Street" redesign; the earlier version is archived and hidden in the file).

Applied to the code on 2026-12-15.

## Where the design lives in code

| Design | Code |
| --- | --- |
| Palette, surfaces, spacing, radii | `src/styles/tokens.css` (names follow the file's "01 • Palette" and "03 • Layout" collections) |
| Type: Newsreader (headings), Be Vietnam Pro (text), Lora italic (card titles) | Self-hosted with `@fontsource`, Vietnamese subsets included |
| Symbols (façade, bell, globe, arrows, …) | `src/components/ui/Icon.tsx`, exported from the file's components |
| Masthead, menus, footer, photo credits dialog | `src/components/site/SiteHeader.tsx` and `SiteFooter.tsx` (menus are `<details>`, credits use the native popover: both work without JavaScript). The footer has the staff sign-in link to `/admin/`. |
| Staff dashboard (D-28) | `src/layouts/Admin.astro` (header, messages, side panel slot), `src/components/admin/AdminNav.tsx` (sidebar and phone menu) and `src/styles/admin.css`. Home is `src/pages/admin/index.astro`. |
| Home: Welcome, Weekend Mass, Parish life, Prayer cards, Parish history | `src/views/HomePage.tsx` |
| Inner page opening (sand header, title, lede, lancet photo) | `src/components/ui/PageHead.tsx` |
| Weekend Mass timetable (band and page) | `src/components/ui/MassBoard.tsx` |
| Prayer cards fan | `src/components/islands/PrayerFan.tsx`: Construct Design's fan-cards (`paper="sand"`), a React island again |
| Photographs and etching | `public/images/` (WebP, exported from the file at 2×) |

## Deliberate differences from the file

- **Release 1 features the design doesn't draw** are placed in its visual language: a "News & events" section on the
  homepage (pinned announcements, next 3 events, latest bulletin, livestream), the bulletin archive on the Liên Kết
  bulletin page, sacrament pages under Faith formation, and News & events and Photo gallery added to the Parish life
  menu. Schedule-change notices appear as a strip under the Weekend Mass band and on Mass times (FR-14).
- **Body text is 18 px on phones** (the file uses 15–16 px) to meet NFR-02.
- **Next Mass** (FR-11) is a line under "Weekend Mass" in the band.
- **The fan is Construct Design's fan-cards, ported, not rebuilt.** Its CSS, motion curves, timings and demo table are
  the original's. One change was forced by the site: the per-card values the original sets as inline styles are
  classes, and the spread is set through the DOM, because the Content Security Policy blocks inline styles. Colours are
  the sand paper in the parish palette; card titles use Lora italic as in the Figma card.
- **Sound is off until the visitor turns it on.** The original ticks after the first click anywhere on the page; here
  the Sound button must be pressed first. Pause remains (WCAG 2.2.2), and with reduced motion the fan is shown open
  and still.
- **Prayer cards:** the file has one prayer (Peace). The other four were written to match their cards and were
  approved on 2026-12-15, so all five are live. A new card stays hidden until `approved: true`.
- The file's prototype dialogs for Mission, Mass times, Faith formation and Parish groups are real pages instead.

## Photo credits (CC BY-SA 4.0)

The three church photographs are by Farragutful on Wikimedia Commons; the etching is an AI-assisted adaptation of
the Sterling Street photograph. Attribution is in the footer's "Photo credits" dialog and must stay on the site.
Adapted images are shared under the same license.

## Redesign, December 2026 (D-25)

Same palette, fonts and etching; new layouts. The rules:

- Burgundy for headings and links only, like the red in a missal. Gold for ornament and fine rules.
- No all-caps labels, no "→" on links, no meta joined with middle dots, no page that is only a list of links.
- Each fact appears once per page (the footer is the only repeat).
- Elements come from the church: the lancet-window frame (`ArchFrame`) (the rose-window ornament was removed in D-30),
  the Liên Kết bulletin drawn as its cover (`BulletinCover`), the parish dates (`Timeline`), the weekend board (`MassBoard`).
- Inner pages open with `PageHead`: a sand band, the title, one plain sentence, and an arch-framed photo where one fits.
- Photographs carry captions, as in print.
