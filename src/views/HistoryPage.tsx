/** The parish's history: three chapters, the church from above, the centennial, and the dates. */
import PageHead from '../components/ui/PageHead';
import Verified from '../components/ui/Verified';
import Timeline from '../components/ui/Timeline';
import { t, type Lang } from '../lib/i18n';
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
                  {ci === history.chapters.length - 1 && (
                    <figure className={cx('photo', styles.chapterPhoto)}>
                      <img src="/images/centennial-cake.webp" alt={s.history.centennialAlt} width={1147} height={878} loading="lazy" decoding="async" />
                      <figcaption>{s.history.centennialCaption}</figcaption>
                    </figure>
                  )}
                </section>
              ))}
            </div>
            <aside className={styles.aside}>
              <figure className="photo">
                <img src="/images/church-aerial.webp" alt={s.history.aerialAlt} width={1320} height={845} loading="eager" decoding="async" />
                <figcaption>{s.history.aerialCaption}</figcaption>
              </figure>
            </aside>
          </div>
          <section className={styles.dates} aria-labelledby="dates-h">
            <h2 id="dates-h">{s.history.dates}</h2>
            <Timeline lang={lang} items={history.timeline} label={s.history.dates} />
          </section>
        </Verified>
      </div>
    </>
  );
}
