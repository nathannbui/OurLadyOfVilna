/** The bulletin: this week's first, then the archive by year, newest first (FR-62, US-14 AC2). */
import PageHead from '../components/ui/PageHead';
import { t, href, formatDate, type Lang } from '../lib/i18n';
import type { Bulletin } from '../lib/db';
import styles from './BulletinPage.module.css';

export default function BulletinPage({ lang, bulletins }: { lang: Lang; bulletins: Bulletin[] }) {
  const s = t(lang);
  const [latest, ...rest] = bulletins;
  const years = [...new Set(rest.map((b) => b.date.slice(0, 4)))];
  const fmt = (d: string) => formatDate(new Date(`${d}T12:00:00Z`), lang, { dateStyle: 'long', timeZone: 'UTC' });
  const pdf = <span className="visually-hidden"> ({s.bulletins.pdf})</span>;
  return (
    <>
      <PageHead lang={lang} title={s.sub.bulletin} lede={s.life.bulletinText} parent={{ label: s.nav.parishLife, path: ['parish-life'] }}>
        <p><a className="more" href={href(lang, 'our-parish', 'mission')}>{s.life.readPledge}</a></p>
      </PageHead>
      <div className="container page-body">
        {latest ? (
          <>
            <section className={styles.latest} aria-labelledby="latest-h">
              <h2 id="latest-h">{s.news.bulletinOf(fmt(latest.date))}</h2>
              <a className="button" href={`/media/${latest.fileKey}`} type="application/pdf">{s.news.openBulletin}{pdf}</a>
            </section>
            {years.length > 0 && (
              <section className={styles.archive} aria-labelledby="archive-h">
                <h2 id="archive-h">{s.news.earlier}</h2>
                {years.map((y) => (
                  <section aria-labelledby={`y${y}`} className={styles.year} key={y}>
                    <h3 id={`y${y}`}>{y}</h3>
                    <ul>
                      {rest.filter((b) => b.date.startsWith(y)).map((b) => <li key={b.id}><a href={`/media/${b.fileKey}`} type="application/pdf">{fmt(b.date)}{pdf}</a></li>)}
                    </ul>
                  </section>
                ))}
              </section>
            )}
          </>
        ) : <p className="muted">{s.bulletins.none}</p>}
      </div>
    </>
  );
}
