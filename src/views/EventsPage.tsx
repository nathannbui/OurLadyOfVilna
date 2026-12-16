/** Every upcoming event, then the ones that have passed. */
import PageHead from '../components/ui/PageHead';
import EventCard from '../components/ui/EventCard';
import { t, type Lang } from '../lib/i18n';
import type { ParishEvent } from '../lib/db';
import { cx } from '../lib/cx';
import styles from './EventsPage.module.css';

export default function EventsPage({ lang, upcoming, past }: { lang: Lang; upcoming: ParishEvent[]; past: ParishEvent[] }) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={s.news.upcoming} parent={{ label: s.news.back, path: ['parish-life', 'news'] }} />
      <div className={cx('container page-body', styles.narrow)}>
        {upcoming.length ? <ul className="entries">{upcoming.map((e) => <li key={e.id}><EventCard lang={lang} event={e} headingLevel="h2" /></li>)}</ul> : <p className="muted">{s.news.noEvents}</p>}
        {past.length > 0 && (
          <section aria-labelledby="past-h" className={styles.past}>
            <h2 id="past-h">{s.news.past}</h2>
            <ul className="entries">{past.map((e) => <li key={e.id}><EventCard lang={lang} event={e} /></li>)}</ul>
          </section>
        )}
      </div>
    </>
  );
}
