/** The parish's history: the story, a photograph of the church, and the dates. */
import PageHead from '../components/ui/PageHead';
import Verified from '../components/ui/Verified';
import Timeline from '../components/ui/Timeline';
import { t, type Lang } from '../lib/i18n';
import { history, links } from '../content/parish';
import { cx } from '../lib/cx';
import styles from './HistoryPage.module.css';

export default function HistoryPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={s.history.title.replace('\n', ' ')} parent={{ label: s.nav.ourParish, path: ['our-parish'] }} />
      <div className="container page-body">
        <Verified lang={lang} block={history} showDate>
          <div className="split">
            <div>
              <p className={cx('reading', styles.first)}>{history.text[lang]}</p>
              <p><a className="more" href={links.centennialStory} rel="noopener noreferrer">{s.history.readStory}</a></p>
            </div>
            <figure className="photo">
              <img src="/images/church-sterling-street.webp" alt={s.history.photoAlt} width={1114} height={899} loading="eager" decoding="async" />
              <figcaption>{s.contact.streetCaption}</figcaption>
            </figure>
          </div>
          <div className={styles.dates}>
            <h2>{s.history.dates}</h2>
            <Timeline lang={lang} items={history.timeline} label={s.history.dates} />
          </div>
        </Verified>
      </div>
    </>
  );
}
