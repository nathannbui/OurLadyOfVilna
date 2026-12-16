/** Our parish: its history and its pledge, each with a way in. */
import PageHead from '../components/ui/PageHead';
import { t, href, type Lang } from '../lib/i18n';
import { history, mission, visible } from '../content/parish';
import { pagePhoto } from '../lib/photos';
import { cx } from '../lib/cx';
import styles from './OurParishPage.module.css';

export default function OurParishPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={s.nav.ourParish} lede={s.ourParish.intro} photo={{ ...pagePhoto('street', lang), position: '50% 30%' }} />
      <div className={cx('container page-body', styles.two)}>
        <div>
          <section className="block">
            <h2><a href={href(lang, 'our-parish', 'history')}>{s.history.title.replace('\n', ' ')}</a></h2>
            {visible(history) && <>
              {!history.verified && <p className="notice">{s.unverifiedBanner}</p>}
              <p className="reading">{history.text[lang]}</p>
            </>}
            <p><a className="more" href={href(lang, 'our-parish', 'history')}>{s.sub.history}</a></p>
          </section>
        </div>
        <div>
          <section className="block">
            <h2><a href={href(lang, 'our-parish', 'mission')}>{s.mission.title}</a></h2>
            {visible(mission) && <>
              {!mission.verified && <p className="notice">{s.unverifiedBanner}</p>}
              <figure className={styles.quote}>
                <blockquote lang={lang}><p>{mission[lang][1]}</p></blockquote>
                <figcaption>{s.mission.firstLine}</figcaption>
              </figure>
            </>}
            <p><a className="more" href={href(lang, 'our-parish', 'mission')}>{s.mission.title}</a></p>
          </section>
        </div>
      </div>
    </>
  );
}
