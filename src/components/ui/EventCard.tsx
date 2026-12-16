/** An event on a list: the date set like a notice-board stub, then what and where. */
import { formatDate, formatTime, href, type Lang } from '../../lib/i18n';
import type { ParishEvent } from '../../lib/db';
import Text from './Text';
import AutoNote from './AutoNote';

interface Props { lang: Lang; event: ParishEvent; headingLevel?: 'h2' | 'h3' }

export default function EventCard({ lang, event, headingLevel: H = 'h3' }: Props) {
  return (
    <article className="entry">
      <time className="entry__date" dateTime={event.startsAt.toISOString()}>
        <span className="entry__day">{formatDate(event.startsAt, lang, { day: 'numeric' })}</span>
        <span className="entry__month">{formatDate(event.startsAt, lang, { month: 'short' })}</span>
      </time>
      <div>
        <H className="entry__title"><a href={href(lang, 'parish-life', 'events', event.slug)}><Text lang={lang} value={event.title} /></a></H>
        <p className="entry__meta">
          {formatDate(event.startsAt, lang, { weekday: 'long' })}, {formatTime(event.startsAt, lang)}{event.location && <>, {event.location}</>}
        </p>
        <AutoNote lang={lang} values={[event.title, event.description]} variant="tag" />
      </div>
    </article>
  );
}
