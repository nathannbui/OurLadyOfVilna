/** The parish pledge. D-05: the Vietnamese is the original; on the English page it is printed beside the translation. */
import PageHead from '../components/ui/PageHead';
import Verified from '../components/ui/Verified';
import { t, type Lang } from '../lib/i18n';
import { mission } from '../content/parish';
import { pagePhoto } from '../lib/photos';
import { cx } from '../lib/cx';
import styles from './MissionPage.module.css';

export default function MissionPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  const lines = (which: 'en' | 'vi', original = false) => (
    <ol className={cx(styles.pledge, original && styles.original)} lang={which}>{mission[which].map((l) => <li key={l}>{l}</li>)}</ol>
  );
  return (
    <>
      <PageHead lang={lang} title={s.mission.title} lede={s.mission.caption} parent={{ label: s.nav.ourParish, path: ['our-parish'] }} photo={pagePhoto('garden', lang)} />
      <div className="container page-body">
        <Verified lang={lang} block={mission} showDate>
          {lang === 'en' ? (
            <>
              <div className={styles.parallel}>
                <div><h2 className={styles.parallelHead}>{s.mission.translation}</h2>{lines('en')}</div>
                <div><h2 className={styles.parallelHead}>{s.mission.original}</h2>{lines('vi', true)}</div>
              </div>
              <p className="small muted">{s.mission.originalNote}</p>
            </>
          ) : lines('vi')}
        </Verified>
      </div>
    </>
  );
}
