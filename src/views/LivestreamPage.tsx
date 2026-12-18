/** Livestreamed Masses. FR-51, US-12: always a direct link; no embedded player is needed for this to work. */
import PageHead from '../components/ui/PageHead';
import AutoNote from '../components/ui/AutoNote';
import Text from '../components/ui/Text';
import LiveNow from '../components/ui/LiveNow';
import { t, type Lang } from '../lib/i18n';
import type { Livestream, LiveNow as Live } from '../lib/db';
import type { RecurringMass } from '../lib/domain/mass';
import styles from './LivestreamPage.module.css';

export default function LivestreamPage({ lang, streams, fallback, live, liveMass }: { lang: Lang; streams: Livestream[]; fallback: string | null; live: Live | null; liveMass: RecurringMass | null }) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={s.livestream.title} lede={s.livestream.intro} parent={{ label: s.nav.massTimes, path: ['mass-times'] }} />
      <div className="container page-body">
        {live && <LiveNow lang={lang} live={live} mass={liveMass} showPageLink={false} className={styles.live} />}
        {streams.length ? (
          <ul className={styles.streams}>
            {streams.map((ls) => (
              <li key={ls.id}>
                <h2>{(ls.label.en || ls.label.vi) ? <Text lang={lang} value={ls.label} /> : s.livestream.watch}</h2>
                {(ls.scheduleNote.en || ls.scheduleNote.vi) && <p className={styles.note}><Text lang={lang} value={ls.scheduleNote} /></p>}
                <AutoNote lang={lang} values={[ls.label, ls.scheduleNote]} variant="tag" />
                <a className="button" href={ls.url} rel="noopener noreferrer" target="_blank">{s.livestream.watch}<span className="visually-hidden"> ({s.livestream.opensFacebook})</span></a>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <p className="notice">{s.livestream.none}</p>
            {fallback && <a className="button" href={fallback} rel="noopener noreferrer" target="_blank">{s.livestream.watch}</a>}
          </>
        )}
      </div>
    </>
  );
}
