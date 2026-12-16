/** News and events (US-08, US-09): what is coming up, and the parish's announcements. */
import PageHead from '../components/ui/PageHead';
import EventCard from '../components/ui/EventCard';
import AnnouncementCard from '../components/ui/AnnouncementCard';
import { t, href, type Lang } from '../lib/i18n';
import type { Announcement, ParishEvent } from '../lib/db';
import { cx } from '../lib/cx';
import styles from './NewsPage.module.css';

interface Props { lang: Lang; items: Announcement[]; upcoming: ParishEvent[] }

export default function NewsPage({ lang, items, upcoming }: Props) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={s.news.title} parent={{ label: s.nav.parishLife, path: ['parish-life'] }} />
      <div className={cx('container page-body split', styles.page)}>
        <section aria-labelledby="ev-h">
          <h2 id="ev-h">{s.news.upcoming}</h2>
          {upcoming.length ? <ul className="entries">{upcoming.map((e) => <li key={e.id}><EventCard lang={lang} event={e} /></li>)}</ul> : <p className="muted">{s.news.noEvents}</p>}
          <p><a className="more" href={href(lang, 'parish-life', 'events')}>{s.news.past}</a></p>
        </section>
        <section aria-labelledby="ann-h">
          <h2 id="ann-h">{s.news.announcements}</h2>
          {items.length ? <ul className="entries">{items.map((a) => <li key={a.id}><AnnouncementCard lang={lang} item={a} /></li>)}</ul> : <p className="muted">{s.news.none}</p>}
        </section>
      </div>
    </>
  );
}
