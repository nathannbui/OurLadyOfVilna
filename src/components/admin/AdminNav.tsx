/**
 * The dashboard's navigation: the parish mark, the menu in two groups, and who is signed in.
 * Server-rendered, no JavaScript: on phones the menu is a <details> disclosure under a top bar.
 */
import Icon, { type IconName } from '../ui/Icon';

interface Item { href: string; label: string; icon: IconName; exact?: boolean }
const GROUPS: { label: string | null; items: Item[] }[] = [
  { label: null, items: [{ href: '/admin/', label: 'Home', icon: 'home', exact: true }] },
  { label: 'Content', items: [
    { href: '/admin/announcements/', label: 'Announcements', icon: 'bell' },
    { href: '/admin/events/', label: 'Events', icon: 'calendar' },
    { href: '/admin/bulletins/', label: 'Bulletins', icon: 'file' },
    { href: '/admin/albums/', label: 'Photo albums', icon: 'image' },
    { href: '/admin/livestream/', label: 'Livestream', icon: 'play' },
  ] },
  { label: 'Parish', items: [
    { href: '/admin/staff/', label: 'Staff', icon: 'users' },
    { href: '/admin/activity/', label: 'Activity', icon: 'clock' },
  ] },
];

interface Props { path: string; name: string; role: string }

function Menu({ path, name, role }: Props) {
  const current = (i: Item) => (i.exact ? path === i.href : path.startsWith(i.href));
  return (
    <>
      <nav className="adm-nav" aria-label="Dashboard">
        {GROUPS.map((g) => (
          <div key={g.label ?? 'top'}>
            {g.label && <p className="adm-nav__group">{g.label}</p>}
            <ul>
              {g.items.map((i) => (
                <li key={i.href}>
                  <a href={i.href} aria-current={current(i) ? 'page' : undefined}><Icon name={i.icon} size={20} />{i.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="adm-me">
        <span className="adm-me__name">{name}</span>
        <span className="adm-me__role">{role === 'owner' ? 'Owner' : 'Editor'}</span>
        <a href="/"><Icon name="external" size={18} />View the website</a>
        <a href="/cdn-cgi/access/logout"><Icon name="logout" size={18} />Sign out</a>
      </div>
    </>
  );
}

const Brand = () => (
  <>
    <Icon name="facade" size={30} />
    <span><span className="adm-brand__name">Our Lady of Vilna</span><span className="adm-brand__sub">Staff dashboard</span></span>
  </>
);

/**
 * Desktop: a fixed sidebar. Phones: a top bar whose Menu button opens the same menu (a <details>, so it works
 * without JavaScript). Each copy is display:none at the other size, so only one is ever in the page's reading order.
 */
export default function AdminNav(props: Props) {
  return (
    <>
      <div className="adm-side__desktop">
        <a className="adm-brand" href="/admin/"><Brand /></a>
        <Menu {...props} />
      </div>
      <details className="adm-side__phone">
        <summary>
          <span className="adm-brand"><Brand /></span>
          <span className="adm-menu__toggle"><Icon name="menu" size={18} />Menu</span>
        </summary>
        <div className="adm-side__phone-panel"><Menu {...props} /></div>
      </details>
    </>
  );
}
