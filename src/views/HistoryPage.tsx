/** The parish's history: three chapters, the church from the street, the dates, and where the history comes from. */
import PageHead from '../components/ui/PageHead';
import Verified from '../components/ui/Verified';
import Timeline from '../components/ui/Timeline';
import { t, formatDate, type Lang } from '../lib/i18n';
import { history } from '../content/parish';
import { cx } from '../lib/cx';
import styles from './HistoryPage.module.css';

export default function HistoryPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={s.history.title.replace('\n', ' ')} lede={history.text[lang]} parent={{ label: s.nav.ourParish, path: ['our-parish'] }} />
      <div className="container page-body">
        <Verified lang={lang} block={history} showDate>
          <div className={styles.layout}>
            <div>
              {history.chapters.map((c, ci) => (
                <section className={styles.chapter} key={c.title.en} aria-labelledby={`chapter-${ci}`}>
                  <h2 id={`chapter-${ci}`}>{c.title[lang]}</h2>
                  {c.body.map((p, pi) => <p key={pi} className={cx('reading', ci === 0 && pi === 0 && styles.first)}>{p[lang]}</p>)}
                </section>
              ))}
            </div>
            <aside className={styles.aside}>
              <figure className="photo">
                <img src="/images/church-sterling-street.webp" alt={s.history.photoAlt} width={1114} height={899} loading="eager" decoding="async" />
                <figcaption>{s.contact.streetCaption}</figcaption>
              </figure>
            </aside>
          </div>
          <section className={styles.dates} aria-labelledby="dates-h">
            <h2 id="dates-h">{s.history.dates}</h2>
            <Timeline lang={lang} items={history.timeline} label={s.history.dates} />
          </section>
          <section className={styles.sources} aria-labelledby="sources-h">
            <h2 id="sources-h">{s.history.sources}</h2>
            <p className="small muted">{s.history.sourcesNote}</p>
            <ul>
              {history.sources.map((src) => (
                <li key={src.url}>
                  <a href={src.url} rel="noopener noreferrer" lang="en">{src.title}</a>
                  <span className="small muted">{', '}{src.publisher}{src.date && `, ${formatDate(new Date(`${src.date}T12:00:00Z`), lang, { dateStyle: 'long', timeZone: 'UTC' })}`}</span>
                </li>
              ))}
            </ul>
          </section>
        </Verified>
      </div>
    </>
  );
}
