import { Fragment, type ReactNode } from 'react';
import ParishHero from './ParishHero';
import Verified from '../components/ui/Verified';
import Timeline from '../components/ui/Timeline';
import Ornament from '../components/ui/Ornament';
import { t, href, type Lang } from '../lib/i18n';
import { history, visible } from '../content/parish';
import styles from './HistoryPage.module.css';

export default function HistoryPage({ lang, children }: { lang: Lang; children: ReactNode }) {
  const s = t(lang);
  const photos = [
    { src: 'church-sterling-street', alt: s.history.photoAlt },
    { src: 'parish-nave', alt: lang === 'vi' ? 'Ánh sáng qua các cửa kính màu hai bên lối đi dẫn đến bàn thờ' : 'Stained glass windows light the center aisle leading to the altar' },
    { src: 'parish-mass', alt: lang === 'vi' ? 'Cộng đoàn tham dự Thánh lễ' : 'The congregation gathered for Mass' },
  ];
  return (
    <>
      <ParishHero label={s.nav.ourParish} parent={href(lang, 'our-parish')} title={s.history.title}
        frame="etching" image={{ src: '/images/hero-etching.webp', alt: s.history.photoAlt }}
        intro={visible(history) ? history.text[lang] : ""} />
      <Verified lang={lang} block={history} showDate>
        <section className={styles.dates} aria-labelledby="dates-h">
          <div className="container">
            <h2 id="dates-h">{lang === 'vi' ? 'Những dấu mốc lịch sử' : 'Parish milestones'}</h2>
            <Timeline lang={lang} items={history.timeline} label={s.history.dates} />
          </div>
        </section>
        <div className={`container ${styles.story}`}>
          <nav aria-label={s.history.label}>
            {history.chapters.map((chapter, i) => (
              <a key={chapter.title.en} href={`#chapter-${i}`}><span>0{i + 1}</span>{chapter.title[lang]}</a>
            ))}
          </nav>
          {history.chapters.map((chapter, i) => (
            <Fragment key={chapter.title.en}>
              <section className={styles.chapter} id={`chapter-${i}`}>
                {photos[i] && <img src={`/images/${photos[i].src}.webp`} alt={photos[i].alt} loading="lazy" />}
                <div>
                  <div className={styles.number}>{lang === 'vi' ? 'Chương' : 'Chapter'} 0{i + 1}</div>
                  <h2>{chapter.title[lang]}</h2>
                  {chapter.body.map(p => <p key={p.en} className="reading">{p[lang]}</p>)}
                </div>
              </section>
              {i === 1 && (
                <article className={styles.anniversary} id="anniversary-2017" aria-labelledby="anniversary-title">
                  <p className={styles.years}>1977 – 2017</p>
                  <h2 id="anniversary-title">{lang === 'vi'
                    ? 'Mừng 40 năm Cộng đoàn Công giáo Việt Nam tại Worcester'
                    : 'Celebrating 40 years of Vietnamese Catholic life in Worcester'}</h2>
                  <p className="reading">{lang === 'vi'
                    ? 'Tháng 11 năm 2017, Cộng đoàn Các Thánh Tử Đạo Việt Nam quy tụ tại nhà thờ Đức Mẹ Vilna để dâng Thánh lễ tạ ơn nhân dịp kỷ niệm 40 năm thành lập. Trong buổi liên hoan, các em nhỏ cất tiếng hát và đoàn múa lân đi giữa những bàn tiệc.'
                    : 'In November 2017, the Vietnamese Martyrs Catholic Community gathered at Our Lady of Vilna for a Mass of thanksgiving. At the reception, children sang beneath the anniversary banner and a white lion danced among the tables.'}</p>
                  {children}
                </article>
              )}
            </Fragment>
          ))}
          <Ornament align="center" />
        </div>
      </Verified>
    </>
  );
}
