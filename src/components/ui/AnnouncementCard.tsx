/** An announcement on a list: when it was posted, its title and its first lines. */
import { announcementDate, type Announcement } from '../../lib/db';
import { localize } from '../../lib/domain/content';
import { excerpt } from '../../lib/markup';
import { href, formatDate, t, type Lang } from '../../lib/i18n';
import Text from './Text';
import AutoNote from './AutoNote';

interface Props { lang: Lang; item: Announcement; headingLevel?: 'h2' | 'h3' }

export default function AnnouncementCard({ lang, item, headingLevel: H = 'h3' }: Props) {
  const body = localize(item.body, lang);
  const d = announcementDate(item);
  return (
    <article className={item.imageKey ? 'entry entry--pic' : 'entry'}>
      <time className="entry__date" dateTime={d.toISOString()}>
        <span className="entry__day">{formatDate(d, lang, { day: 'numeric' })}</span>
        <span className="entry__month">{formatDate(d, lang, { month: 'short' })}</span>
      </time>
      <div>
        {item.kind === 'schedule_change' && <p className="entry__kind">{t(lang).news.scheduleChange}</p>}
        <H className="entry__title"><a href={href(lang, 'parish-life', 'news', item.slug)}><Text lang={lang} value={item.title} /></a></H>
        {body.text && <p className="entry__meta" lang={body.lang}>{excerpt(body.text)}</p>}
        <AutoNote lang={lang} values={[item.title, item.body]} variant="tag" />
      </div>
      {item.imageKey && <img className="entry__pic" src={`/media/${item.imageKey}`} alt="" loading="lazy" decoding="async" width={160} height={120} />}
    </article>
  );
}
