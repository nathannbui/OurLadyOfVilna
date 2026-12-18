/**
 * D-32. A live Mass: the Facebook player (muted autoplay) beside a short invitation and a direct link,
 * which always works even where the player does not (FR-51).
 */
import Icon from './Icon';
import { t, href, formatTime, clockParts, type Lang } from '../../lib/i18n';
import { facebookEmbedSrc, facebookShareUrl } from '../../lib/facebook';
import type { LiveNow as Live } from '../../lib/db';
import type { RecurringMass } from '../../lib/domain/mass';
import { cx } from '../../lib/cx';
import styles from './LiveNow.module.css';

interface Props { lang: Lang; live: Live; mass: RecurringMass | null; headingLevel?: 'h1' | 'h2'; showPageLink?: boolean; className?: string | undefined }

export default function LiveNow({ lang, live, mass, headingLevel = 'h2', showPageLink = true, className }: Props) {
  const s = t(lang);
  const H = headingLevel;
  // Only a full video address plays here; a share link shows a picture that opens Facebook.
  const shareOnly = !!facebookShareUrl(live.videoUrl);
  // "Sunday Mass, 10:00 AM" / "Thánh lễ Chúa Nhật, 10:00 sáng" when the stream began near a scheduled Mass.
  const clock = mass ? clockParts(mass.time, lang) : null;
  const title = mass && clock
    ? `${lang === 'vi' ? `${s.livestream.mass} ${s.days[mass.weekday]}` : `${s.days[mass.weekday]} ${s.livestream.mass}`}, ${clock.clock} ${clock.period}`
    : s.livestream.liveTitle;
  return (
    <section className={cx(styles.live, className)} aria-labelledby="live-h">
      {shareOnly ? (
        // Facebook's player needs the video's full address; with only a share link it says "Video unavailable".
        <a className={cx(styles.player, styles.poster)} href={live.videoUrl} rel="noopener noreferrer" target="_blank">
          <img src="/images/parish-mass.webp" alt="" width={1360} height={907} />
          <span className={styles.play}><Icon name="play" size={30} /></span>
          <span className={styles.posterText}>{s.livestream.watch}<span className="visually-hidden"> ({s.livestream.opensFacebook})</span></span>
        </a>
      ) : (
        <div className={styles.player}>
          <iframe
            src={facebookEmbedSrc(live.videoUrl)}
            title={s.livestream.player}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            loading="eager"
            referrerPolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      )}
      <div className={styles.copy}>
        <p className={styles.tag}><span className={styles.dot} aria-hidden="true"></span>{s.livestream.liveNow}</p>
        <H id="live-h" className={styles.title}>{title}</H>
        <p className={styles.from}>{s.livestream.liveFrom}{mass && <> ({s.lang[mass.language]})</>}</p>
        <p className={styles.intro}>{shareOnly ? s.livestream.liveIntroLink : s.livestream.liveIntro}</p>
        <p className={styles.started}>{s.livestream.started} <time dateTime={live.startedAt.toISOString()}>{formatTime(live.startedAt, lang)}</time></p>
        <p className={styles.actions}>
          <a className="button" href={live.videoUrl} rel="noopener noreferrer" target="_blank">
            {s.livestream.watch}<Icon name="external" size={18} /><span className="visually-hidden"> ({s.livestream.opensFacebook})</span>
          </a>
          {showPageLink && <a className={styles.page} href={href(lang, 'mass-times', 'livestream')}>{s.livestream.open}<Icon name="arrow" size={18} /></a>}
        </p>
      </div>
    </section>
  );
}
