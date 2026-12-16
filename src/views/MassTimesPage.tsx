/** Mass times. FR-14: active schedule-change notices sit above the schedule until they expire. */
import Icon from '../components/ui/Icon';
import AutoNote from '../components/ui/AutoNote';
import Verified from '../components/ui/Verified';
import MassBoard from '../components/ui/MassBoard';
import Text from '../components/ui/Text';
import { t, href, formatClock, type Lang } from '../lib/i18n';
import type { Announcement } from '../lib/db';
import { massSchedule, confessionSchedule, massIntentions, contact, visible, mapsUrl } from '../content/parish';
import styles from './MassTimesPage.module.css';

export default function MassTimesPage({ lang, changes, hasStreams }: { lang: Lang; changes: Announcement[]; hasStreams: boolean }) {
  const s = t(lang);
  const hasConfession = visible(confessionSchedule) && confessionSchedule.slots.length > 0;
  return (
    <>
      <div className={styles.hero}>
        <div className={`container ${styles.layout}`}>
          <div>
            <h1>{s.massTimes.title}</h1>
            {changes.map((a) => (
              <section className={styles.change} aria-label={s.band.changes} key={a.id}>
                <p className="entry__kind">{s.band.changes}</p>
                <h2><a href={href(lang, 'parish-life', 'news', a.slug)}><Text lang={lang} value={a.title} /></a></h2>
                <AutoNote lang={lang} values={[a.title, a.body]} />
                <Text lang={lang} value={a.body} rich label={false} />
              </section>
            ))}
            <Verified lang={lang} block={massSchedule} showDate>
              <MassBoard lang={lang} masses={massSchedule.masses} holyDays={massSchedule.holyDays} />
            </Verified>
            {!hasConfession && !massSchedule.masses.some(m => m.weekday > 0 && m.weekday < 6) && <p>{s.massTimes.notListed}</p>}
            <div className={styles.links}>
              {visible(contact) && <a href={mapsUrl()} rel="noopener noreferrer"><Icon name="pin" size={20} />{s.welcome.directions}</a>}
              <a href={href(lang, 'mass-times', 'livestream')}><Icon name="play" size={20} />{hasStreams ? s.news.watchOnline : s.sub.livestream}</a>
            </div>
          </div>
          <figure className={styles.figure}>
            <img className={styles.photo} src="/images/mass-times.webp" width={992} height={1323}
              alt={lang === 'vi' ? 'Linh mục dang tay cầu nguyện tại bàn thờ trong Thánh lễ' : 'A priest prays with arms raised at the altar during Mass'} />
            {visible(contact) && <figcaption>{contact.street}, {contact.city}, {contact.region} {contact.postal}</figcaption>}
          </figure>
        </div>
      </div>
      <div className={`container ${styles.details}`}>
          {hasConfession && (
            <section>
              <h2>{s.massTimes.confession}</h2>
              <Verified lang={lang} block={confessionSchedule} showDate quiet>
                <dl className={styles.confession}>
                  {confessionSchedule.slots.map(({ days: [from, to], time, detail }) => (
                    <div key={`${from}-${time}`}>
                      <dt>{from === to ? s.days[from] : `${s.days[from]} ${s.massTimes.to} ${s.days[to]}`}</dt>
                      <dd><time dateTime={time}>{formatClock(time, lang)}</time>{detail[lang]}</dd>
                    </div>
                  ))}
                </dl>
              </Verified>
            </section>
          )}
          {visible(massIntentions) && (
            <section>
              <h2>{s.massTimes.intentions}</h2>
              <p className="reading">{massIntentions.text[lang]}</p>
              <a className="more" href={href(lang, 'contact')}>{s.life.contactParish}</a>
            </section>
          )}
      </div>
    </>
  );
}
