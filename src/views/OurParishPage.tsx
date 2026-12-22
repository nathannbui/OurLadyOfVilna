import ParishHero from './ParishHero';
import { t, href, type Lang } from '../lib/i18n';
import { clergy, history, mission, visible } from '../content/parish';
import styles from './OurParishPage.module.css';

export default function OurParishPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  return (
    <>
      <ParishHero label="Worcester, Massachusetts" title={s.nav.ourParish} intro={s.ourParish.intro}
        frame="portrait" image={{ src: '/images/parish-sanctuary.webp', alt: lang === 'vi'
          ? 'Các linh mục cùng cộng đoàn cầu nguyện dưới Thánh giá tại cung thánh'
          : 'Priests and parishioners in prayer beneath the sanctuary crucifix' }}
        action={{ label: s.nav.massTimes, href: href(lang, 'mass-times') }} />
      {visible(history) && (
        <section className={`container ${styles.history}`} aria-labelledby="history-h">
          <img src="/images/church-sterling-street.webp" alt={s.history.photoAlt} width={1114} height={899} loading="lazy" decoding="async" />
          <div>
            <h2 id="history-h">{s.history.title.replace('\n', ' ')}</h2>
            <p className="reading">{history.chapters[0]!.body[0]![lang]}</p>
            <a className="button button--secondary" href={href(lang, 'our-parish', 'history')}>{s.sub.history}</a>
          </div>
        </section>
      )}
      {visible(mission) && (
        <section className={styles.mission} aria-labelledby="mission-h">
          <div className="container">
            <div>
              <h2 id="mission-h">{s.mission.title}</h2>
              <p>{s.mission.caption}</p>
              <a className="more" href={href(lang, 'our-parish', 'mission')}>{lang === 'vi' ? 'Đọc trọn bản tôn chỉ' : 'Read the whole pledge'}</a>
            </div>
            <blockquote lang={lang}>{mission[lang].slice(1, 4).map((line) => <p key={line}>{line.replace('tôn thờ', 'tôn\u00a0thờ')}</p>)}</blockquote>
          </div>
        </section>
      )}
      {visible(clergy) && clergy.people.length > 0 && (
        <section className={`container ${styles.clergy}`} aria-labelledby="clergy-h">
          <h2 id="clergy-h">{s.contact.clergy}</h2>
          <dl>{clergy.people.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.role[lang]}</dd></div>)}</dl>
        </section>
      )}
    </>
  );
}
