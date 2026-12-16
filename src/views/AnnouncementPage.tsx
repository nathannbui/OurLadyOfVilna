/** One announcement (US-08). */
import PageHead from '../components/ui/PageHead';
import AutoNote from '../components/ui/AutoNote';
import Text from '../components/ui/Text';
import { t, formatDate, type Lang } from '../lib/i18n';
import { announcementDate, type Announcement } from '../lib/db';
import { localize } from '../lib/domain/content';
import { cx } from '../lib/cx';
import styles from './AnnouncementPage.module.css';

export default function AnnouncementPage({ lang, item }: { lang: Lang; item: Announcement }) {
  const s = t(lang);
  const title = localize(item.title, lang);
  return (
    <>
      <PageHead lang={lang} title={title.text} titleLang={title.untranslated ? title.lang : undefined} parent={{ label: s.news.back, path: ['parish-life', 'news'] }}>
        <p className={styles.meta}>
          {item.kind === 'schedule_change' && <><span className="badge badge--warn">{s.news.scheduleChange}</span>{' '}</>}
          {s.news.posted} {formatDate(announcementDate(item), lang, { dateStyle: 'long' })}
        </p>
      </PageHead>
      <div className="container page-body">
        <AutoNote lang={lang} values={[item.title, item.body]} />
        <div className={cx('reading', styles.body)}><Text lang={lang} value={item.body} rich /></div>
      </div>
    </>
  );
}
