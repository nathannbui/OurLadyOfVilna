/**
 * Homepage, after the Figma frames "EN / VI • Desktop 1440 • Tablet 834 • Mobile 390":
 * Welcome, Mass schedule, News & events, The pledge, Parish life, Prayer cards, A century on Sterling Street (D-25).
 * BR-20: next Mass, latest bulletin, up to 6 current announcements (pinned first, then newest) and the next 3 events.
 * The prayer fan is an island, passed in from the Astro page as `fan`.
 */
import { Fragment, type ReactNode } from 'react';
import Icon from '../components/ui/Icon';
import ArchFrame, { type FocalPoint } from '../components/ui/ArchFrame';
import HomeNews from './HomeNews';
import MassBoard from '../components/ui/MassBoard';
import LiveNow from '../components/ui/LiveNow';
import Text from '../components/ui/Text';
import { t, href, otherLang, type Lang } from '../lib/i18n';
import type { Announcement, ParishEvent, Bulletin, LiveNow as Live } from '../lib/db';
import { massAt, type nextMass } from '../lib/domain/mass';
import { massSchedule, history, mission, contact, visible, mapsUrl, links } from '../content/parish';
import { parishPhoto } from '../lib/photos';
import { cx } from '../lib/cx';
import { parishDateKey, weekdayOf, toParish } from '../lib/domain/time';
import styles from './HomePage.module.css';


interface Props {
  lang: Lang;
  scheduleChanges: Announcement[];
  featured: Announcement[];
  upcoming: ParishEvent[];
  bulletin: Bulletin | null;
  hasStreams: boolean;
  next: ReturnType<typeof nextMass>;
  /** D-32: the stream staff marked live, while it is live. */
  live: Live | null;
  fan?: ReactNode;
}

export default function HomePage({ lang, scheduleChanges, featured, upcoming, bulletin, hasStreams, next, live, fan }: Props) {
  // The band marks today and the next Mass in parish time (D-31).
  const todayWeekday = weekdayOf(parishDateKey(new Date()));
  const s = t(lang);
  const showSchedule = visible(massSchedule);
  const liveMass = live && showSchedule ? massAt(massSchedule.masses, live.startedAt, toParish) : null;
  // Each line of the pledge keeps "tôn thờ" together when it wraps.
  const pledgeLine = (l: Lang) => mission[l][1]?.replace('tôn thờ', 'tôn\u00a0thờ');
  const windows: { title: string; text: string; href: string; photo: ReturnType<typeof parishPhoto>; position: FocalPoint }[] = [
    { title: s.life.faithTitle, text: s.life.faithText, href: href(lang, 'parish-life', 'faith-formation'), photo: parishPhoto(3663, lang), position: '78% 50%' },
    { title: s.life.groupsTitle, text: s.life.groupsText, href: href(lang, 'parish-life', 'parish-groups'), photo: parishPhoto(5988, lang), position: '70% 50%' },
    { title: s.life.celebrateTitle, text: s.life.celebrateText, href: `${href(lang, 'our-parish', 'history')}#anniversary-2025`, photo: parishPhoto(5994, lang), position: '78% 50%' },
  ];

  return (
    <>
      <section className={styles.welcome}>
        <div className={cx('container', styles.welcomeGrid)}>
          <div className={styles.welcomeCopy}>
            <h1 className={styles.welcomeName}>{lang === 'en' ? <>Our Lady of Vilna <br className={styles.mobile} />Parish</> : <>Giáo Xứ <br />Đức Mẹ Vilna</>}</h1>
            <p className={styles.welcomeAlt} lang={otherLang(lang)}>{s.parishNameAlt}</p>
            <p className={styles.welcomeIntro}>
              <span className={styles.desktop}>{s.welcome.intro}</span>
              <span className={styles.mobile}>{lang === 'en' ? 'Welcome to the Vietnamese Martyrs Catholic Community.' : 'Chào mừng quý vị đến với Cộng đoàn Các Thánh Tử Đạo Việt Nam.'}</span>
            </p>
            <p className={styles.welcomeActions}>
              <a className="button" href={href(lang, 'mass-times')}>
                <span className={styles.desktop}>{s.welcome.viewMassTimes}</span>
                <span className={styles.mobile}><Icon name="calendar" size={20} />{lang === 'en' ? 'View Mass times' : 'Xem giờ lễ'}</span>
              </a>
              {visible(contact) && <a href={mapsUrl()} rel="noopener noreferrer"><Icon className={styles.mobile} name="pin" size={20} />{s.welcome.directions}</a>}
            </p>
          </div>
          <img className={cx('etching-art', styles.welcomeArt)} src="/images/hero-etching.webp" alt={s.welcome.illustration} width={1460} height={974} fetchPriority="high" decoding="async" />
        </div>
      </section>

      {live && (
        <div className={styles.liveBand}>
          <div className="container"><LiveNow lang={lang} live={live} mass={liveMass} /></div>
        </div>
      )}

      <section className={styles.band} aria-labelledby="band-h">
        <div className="container">
          <h2 id="band-h">{s.band.title}</h2>
          {scheduleChanges.length > 0 && (
            <ul className={styles.bandChanges}>
              {scheduleChanges.map((a) => <li key={a.id}><span>{s.band.changes}:</span> <a href={href(lang, 'parish-life', 'news', a.slug)}><Text lang={lang} value={a.title} /></a></li>)}
            </ul>
          )}
          {showSchedule && !massSchedule.verified && <p className={styles.bandPreview}>{s.unverifiedBanner}</p>}
          {showSchedule
            ? <MassBoard lang={lang} masses={massSchedule.masses} holyDays={massSchedule.holyDays} tone="dark"
                today={todayWeekday} next={next ? { weekday: weekdayOf(next.date), time: next.time } : null} />
            : <p>{s.band.comingSoon} <a href={links.parishDirectory} rel="noopener noreferrer">{s.contact.directory}</a></p>}
          <a className={styles.bandMore} href={href(lang, 'mass-times')}>{s.band.details}<Icon name="arrow" size={22} /></a>
        </div>
      </section>

      <HomeNews lang={lang} featured={featured} upcoming={upcoming} bulletin={bulletin} hasStreams={hasStreams} />

      {visible(mission) && (
        <section className={styles.pledge} aria-labelledby="pledge-h">
          <div className={cx('container', styles.pledgeInner)}>
            <h2 id="pledge-h" className="visually-hidden">{s.mission.title}</h2>
            <figure>
              <blockquote>
                <p lang={lang}>{pledgeLine(lang)}</p>
                <p className={styles.pledgeOther} lang={otherLang(lang)}>{pledgeLine(otherLang(lang))}</p>
              </blockquote>
              <figcaption>{s.mission.firstLine}{!mission.verified && <span className={styles.pledgePreview}> ({s.unverifiedBanner})</span>}</figcaption>
            </figure>
            <p><a className="more" href={href(lang, 'our-parish', 'mission')}>{s.mission.title}</a></p>
          </div>
        </section>
      )}

      <section className={cx(styles.section, styles.life)} aria-labelledby="life-h">
        <div className="container">
          <h2 id="life-h">{s.life.title}</h2>
          <ul className={styles.windows}>
            {windows.map((w) => (
              <li key={w.title}>
                <ArchFrame {...w.photo} position={w.position} className={styles.window} />
                <h3><a href={w.href}>{w.title}</a></h3>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
          <p className={styles.lifeAll}><a className="button button--secondary" href={href(lang, 'parish-life')}>{s.nav.parishLifeAll}</a></p>
        </div>
      </section>

      {fan && (
        <section className={cx(styles.section, styles.sectionSand)} aria-label={s.nav.prayerCards}>
          <div className="container">{fan}</div>
        </section>
      )}

      {visible(history) && (
        <section className={styles.story} aria-labelledby="story-h">
          <div className="container">
            <div className={styles.storyTop}>
              <img className={styles.storyPhoto} src="/images/church-sterling-street.webp" alt={s.history.photoAlt} width={1114} height={899} loading="lazy" decoding="async" />
              <div>
                <h2 id="story-h">{s.history.title.split('\n').map((line, i) => <Fragment key={line}>{i > 0 && <br />}{line}</Fragment>)}</h2>
                {!history.verified && <p className={styles.storyPreview}>{s.unverifiedBanner}</p>}
                <p className={styles.storyText}>{history.text[lang]}</p>
                <p><a className="more" href={href(lang, 'our-parish', 'history')}>{s.sub.history}</a></p>
              </div>
            </div>
            <ol className={styles.storyDates} aria-label={s.history.dates}>
              {history.timeline.filter((d) => d.key).map((d) => <li key={d.year}><span className={styles.storyYear}>{d.year}</span><span>{d.anchor
                ? <a href={`${href(lang, 'our-parish', 'history')}#${d.anchor}`}>{d.text[lang]}</a>
                : d.text[lang]}</span></li>)}
            </ol>
          </div>
        </section>
      )}
    </>
  );
}
