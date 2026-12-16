/** One event (US-09): what it is, then when and where, a map link and an .ics download. */
import PageHead from '../components/ui/PageHead';
import AutoNote from '../components/ui/AutoNote';
import Text from '../components/ui/Text';
import { t, formatDate, formatTime, type Lang } from '../lib/i18n';
import type { ParishEvent } from '../lib/db';
import { localize } from '../lib/domain/content';
import styles from './EventPage.module.css';

export default function EventPage({ lang, ev }: { lang: Lang; ev: ParishEvent }) {
  const s = t(lang);
  const title = localize(ev.title, lang);
  const mapHref = ev.location ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.location)}` : null;
  return (
    <>
      <PageHead lang={lang} title={title.text} titleLang={title.untranslated ? title.lang : undefined} parent={{ label: s.news.back, path: ['parish-life', 'news'] }} />
      <div className="container page-body">
        {title.untranslated && <p className="badge badge--warn">{s.untranslated}</p>}
        <AutoNote lang={lang} values={[ev.title, ev.description]} />
        <div className={styles.event}>
          <div>
            {ev.imageKey && <img className={styles.img} src={`/media/${ev.imageKey}`} alt={localize(ev.imageAlt, lang).text} />}
            <Text lang={lang} value={ev.description} rich label={false} />
          </div>
          <div className={styles.side}>
            <dl className={styles.facts}>
              <div>
                <dt className="label">{s.events.when}</dt>
                <dd>
                  <time dateTime={ev.startsAt.toISOString()}>{formatDate(ev.startsAt, lang)}<br />{formatTime(ev.startsAt, lang)}</time>
                  {ev.endsAt && <> – <time dateTime={ev.endsAt.toISOString()}>{formatTime(ev.endsAt, lang)}</time></>}
                </dd>
              </div>
              {ev.location && (
                <div>
                  <dt className="label">{s.events.where}</dt>
                  <dd>{ev.location}{mapHref && <><br /><a className="more" href={mapHref} rel="noopener noreferrer">{s.events.openMap}</a></>}</dd>
                </div>
              )}
            </dl>
            <p className={styles.cal}><a className="button" href={`/calendar/${ev.slug}.ics?lang=${lang}`} download>{s.events.addToCalendar}</a></p>
          </div>
        </div>
      </div>
    </>
  );
}
