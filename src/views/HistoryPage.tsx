/** The parish's history: three chapters, the church from the street, and the dates. */
import ParishHero from './ParishHero';
import Verified from '../components/ui/Verified';
import Timeline from '../components/ui/Timeline';
import { t, href, type Lang } from '../lib/i18n';
import { history } from '../content/parish';
import { cx } from '../lib/cx';
import styles from './HistoryPage.module.css';

export default function HistoryPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  return (
    <>
      <ParishHero label={s.nav.ourParish} parent={href(lang, 'our-parish')} title={s.history.title}
        frame="etching" image={{ src: '/images/hero-etching.webp', alt: s.history.photoAlt }}
        action={{ label: lang === 'vi' ? 'Các cột mốc' : 'View timeline', href: '#dates-h' }} />
      <div className="container page-body">
        <Verified lang={lang} block={history} showDate>
          <div className={styles.layout}>
            <nav className={styles.aside} aria-label={s.history.label}>
              <h2>{s.history.label}</h2>
              {history.chapters.map((chapter, i) => (
                <a key={chapter.title.en} href={`#chapter-${i}`}><span>0{i + 1}</span>{chapter.title[lang]}</a>
              ))}
              <a href="#dates-h">{s.history.dates}</a>
            </nav>
            <div>
              <p className={styles.intro}>{history.text[lang]}</p>
              {history.chapters.map((c, ci) => (
                <section className={styles.chapter} key={c.title.en} aria-labelledby={`chapter-${ci}`}>
                  <h2 id={`chapter-${ci}`}>{c.title[lang]}</h2>
                  {ci === 0 && <figure className="photo">
                    <img src="/images/parish-nave.webp" width={1360} height={907} loading="lazy"
                      alt={lang === 'vi' ? 'Ánh sáng qua các cửa kính màu hai bên lối đi dẫn đến bàn thờ' : 'Stained glass windows light the center aisle leading to the altar'} />
                    <figcaption>{lang === 'vi' ? 'Bên trong nhà thờ Đức Mẹ Vilna' : 'Inside Our Lady of Vilna'}</figcaption>
                  </figure>}
                  {ci === 1 && <figure className="photo">
                    <img src="/images/church-sterling-street.webp" alt={s.history.photoAlt} width={1114} height={899} loading="lazy" />
                    <figcaption>{s.contact.streetCaption}</figcaption>
                  </figure>}
                  {c.body.map((p, pi) => <p key={pi} className={cx('reading', ci === 0 && pi === 0 && styles.first)}>{p[lang]}</p>)}
                </section>
              ))}
              <section className={styles.dates} aria-labelledby="dates-h">
                <h2 id="dates-h">{s.history.dates}</h2>
                <Timeline lang={lang} items={history.timeline} label={s.history.dates} />
              </section>
            </div>
          </div>
        </Verified>
      </div>
    </>
  );
}
