/**
 * The masthead: identity, the main menu (Figma "Parish home • Menus"), the language switch and the phone menu.
 *
 * Server-rendered, no React in the browser: menus are <details>, so they open without JavaScript.
 * src/scripts/menus.ts (a few hundred bytes, loaded by the layout) adds one-menu-open-at-a-time, Escape to close
 * (focus returns to the menu's button) and closing on an outside click. Keeping React out of the header means
 * pages without an island (most of them) ship no framework code at all.
 * D-26: links carry no language; the switch link /{lang}{path} only sets the cookie and comes back to the same page.
 */
import Icon from '../ui/Icon';
import { t, href, switchPath, otherLang, type Lang } from '../../lib/i18n';

interface MenuProps { label: string; all: { href: string; label: string }; items: { href: string; label: string }[]; current: boolean }

/** A drop-down section of the main menu: the section's own page first, then its pages. */
function Menu({ label, all, items, current }: MenuProps) {
  return (
    <details className="menu" data-menu>
      <summary aria-current={current ? 'true' : undefined}>{label}<Icon name="down" size={14} /></summary>
      <div className="menu__panel">
        <ul>
          <li><a href={all.href}>{all.label}</a></li>
          {items.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </div>
    </details>
  );
}

interface Props {
  lang: Lang;
  /** The address the visitor sees (no language prefix). */
  path: string;
}

export default function SiteHeader({ lang, path }: Props) {
  const s = t(lang);
  const other = otherLang(lang);

  // News, events and photos are R1 features added under Parish life.
  const ourParish = [
    { href: href(lang, 'our-parish', 'history'), label: s.sub.history },
    { href: href(lang, 'our-parish', 'mission'), label: s.sub.mission },
  ];
  const parishLife = [
    { href: href(lang, 'parish-life', 'bulletin'), label: s.sub.bulletin },
    { href: href(lang, 'parish-life', 'faith-formation'), label: s.sub.faithFormation },
    { href: href(lang, 'parish-life', 'parish-groups'), label: s.sub.parishGroups },
    { href: href(lang, 'parish-life', 'news'), label: s.sub.newsEvents },
    { href: href(lang, 'parish-life', 'gallery'), label: s.sub.gallery },
  ];
  const inSection = (seg: string) => path.startsWith(href(lang, seg));


  const page = (seg: string) => (inSection(seg) ? 'page' : undefined);

  return (
    <header className="masthead" data-home={path === '/' || undefined}>
      <div className="container masthead__bar">
        <a className="identity" href={href(lang)}>
          <Icon name="facade" size={44} className="identity__mark" />
          <span className="identity__text">
            <span className="identity__name">{s.brandName}</span>
            {path === '/' && <span className="identity__sub">{s.brandSub}</span>}
            <span className="identity__alt" lang={other}>{s.parishNameAlt}</span>
          </span>
        </a>

        <nav className="primary-nav" aria-label={s.menu}>
          <ul>
            <li><Menu label={s.nav.ourParish} all={{ href: href(lang, 'our-parish'), label: s.nav.ourParishAll }} items={ourParish} current={inSection('our-parish')} /></li>
            <li><a href={href(lang, 'mass-times')} aria-current={page('mass-times')}>{s.nav.massTimes}</a></li>
            <li><Menu label={s.nav.parishLife} all={{ href: href(lang, 'parish-life'), label: s.nav.parishLifeAll }} items={parishLife} current={inSection('parish-life')} /></li>
            <li><a href={href(lang, 'prayer-cards')} aria-current={page('prayer-cards')}>{s.nav.prayerCards}</a></li>
            <li><a href={href(lang, 'contact')} aria-current={page('contact')}>{s.nav.contact}</a></li>
          </ul>
        </nav>

        <div className="masthead__tools">
          <a className="lang-switch" href={switchPath(path, other)} hrefLang={other} lang={other} rel="nofollow">
            <Icon name="globe" size={20} />
            <span>{s.switchTo}</span>
            <span className="visually-hidden" lang={lang}> ({s.switchLabel})</span>
          </a>
          <details className="mobile-menu" data-menu>
            <summary aria-label={s.menu}><Icon name="menu" size={26} /></summary>
            <div className="mobile-menu__panel">
              <ul>
                <li><a href={href(lang, 'mass-times')}>{s.nav.massTimes}</a></li>
                <li><a href={href(lang, 'parish-life')}>{s.nav.parishLife}</a></li>
                <li><a href={href(lang, 'our-parish')}>{s.nav.ourParish}</a></li>
                <li><a href={href(lang, "our-parish", "history")}>{s.sub.history}</a></li>
                <li><a href={href(lang, 'prayer-cards')}>{s.nav.prayerCards}</a></li>
                <li><a href={href(lang, 'contact')}>{s.nav.contact}</a></li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
