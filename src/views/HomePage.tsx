/**
 * Homepage, after the Figma frames "EN / VI • Desktop 1440 • Tablet 834 • Mobile 390":
 * Welcome, Weekend Mass, This week, The pledge, Parish life, Prayer cards, A century on Sterling Street (D-25).
 * BR-20: next Mass, latest bulletin, up to 3 pinned announcements and the next 3 events.
 * The prayer fan is an island, passed in from the Astro page as `fan`.
 */
import { Fragment, type ReactNode } from 'react';
import Icon from '../components/ui/Icon';
import Ornament from '../components/ui/Ornament';
import ArchFrame from '../components/ui/ArchFrame';
import BulletinCover from '../components/ui/BulletinCover';
import MassBoard from '../components/ui/MassBoard';
import AnnouncementCard from '../components/ui/AnnouncementCard';
import EventCard from '../components/ui/EventCard';
import Text from '../components/ui/Text';
import { t, href, formatDate, formatClock, otherLang, type Lang } from '../lib/i18n';
import type { Announcement, ParishEvent, Bulletin } from '../lib/db';
import type { nextMass } from '../lib/domain/mass';
import { massSchedule, history, mission, contact, visible, mapsUrl, links } from '../content/parish';
import { pagePhoto } from '../lib/photos';
import { cx } from '../lib/cx';
import styles from './HomePage.module.css';

interface Props {
  lang: Lang;
  scheduleChanges: Announcement[];
  pinned: Announcement[];
  upcoming: ParishEvent[];
  bulletin: Bulletin | null;
  hasStreams: boolean;
  next: ReturnType<typeof nextMass>;
  fan?: ReactNode;
}

export default function HomePage({ lang, scheduleChanges, pinned, upcoming, bulletin, hasStreams, next, fan }: Props) {
  const s = t(lang);
  const showSchedule = visible(massSchedule);
  const weekend = massSchedule.masses.filter((m) => m.weekday === 6 || m.weekday === 0);
  const hasNews = pinned.length > 0 || upcoming.length > 0 || !!bulletin || hasStreams;
  const nextMassSentence = next
    ? s.band.nextLine(s.days[new Date(`${next.date}T12:00:00Z`).getUTCDay()]!, formatClock(next.time, lang), s.lang[next.language])
    : null;
  const bulletinDate = bulletin ? formatDate(new Date(`${bulletin.date}T12:00:00Z`), lang, { dateStyle: 'long', timeZone: 'UTC' }) : null;
  const entrance = pagePhoto('entrance', lang);

  return (
    <>
      <section className={styles.welcome}>
        <div className={cx('container', styles.welcomeGrid)}>
          <div className={styles.welcomeCopy}>
            <Ornament />
            <h1 className={styles.welcomeName}>{lang === 'en' ? <>Our Lady of <br className={styles.mobile} />Vilna Parish</> : <>Giáo Xứ <br className={styles.mobile} />Đức Mẹ Vilna</>}</h1>
            <p className={styles.welcomeAlt} lang={otherLang(lang)}>{s.parishNameAlt}</p>
            <p className={styles.welcomeIntro}>
              <span className={styles.desktop}>{s.welcome.intro}</span>
              <span className={styles.mobile}>{lang === 'en' ? 'Welcome to the Vietnamese Martyrs Catholic Community.' : 'Chào mừng quý vị đến với Cộng đoàn Các Thánh Tử Đạo Việt Nam.'}</span>
            </p>
            <p className={styles.welcomeActions}>
              <a className="button" href={href(lang, 'mass-times')}>
                <span className={styles.desktop}>{s.welcome.viewMassTimes}</span>
                <span className={styles.mobile}><Icon name="calendar" size={17} />{lang === 'en' ? 'View Mass times' : 'Xem giờ lễ'}</span>
              </a>
              {visible(contact) && <a href={mapsUrl()} rel="noopener noreferrer"><Icon className={styles.mobile} name="pin" size={17} />{s.welcome.directions}</a>}
            </p>
          </div>
          <img className={styles.welcomeArt} src="/images/hero-etching.webp" alt={s.welcome.illustration} width={1460} height={974} fetchPriority="high" decoding="async" />
        </div>
      </section>

      <section className={styles.band} aria-labelledby="band-h">
        <div className="container">
          <div className={styles.bandFrame}>
            <div>
              <Ornament tone="dark" />
              <h2 id="band-h">{s.band.title}</h2>
              {nextMassSentence && <p className={styles.bandNext}>{nextMassSentence}</p>}
              {showSchedule && !massSchedule.verified && <p className={styles.bandPreview}>{s.unverifiedBanner}</p>}
            </div>
            <div>
              {showSchedule
                ? <MassBoard lang={lang} masses={weekend} tone="dark" days={[6, 0]} />
                : <p className={styles.bandPending}>{s.band.comingSoon} <a href={links.parishDirectory} rel="noopener noreferrer">{s.contact.directory}</a></p>}
              {scheduleChanges.length > 0 && (
                <ul className={styles.bandChanges}>
                  {scheduleChanges.map((a) => <li key={a.id}><span>{s.band.changes}:</span> <a href={href(lang, 'parish-life', 'news', a.slug)}><Text lang={lang} value={a.title} /></a></li>)}
                </ul>
              )}
              <p className={styles.bandMore}><a href={href(lang, 'mass-times')}>{s.band.details}</a></p>
            </div>
          </div>
        </div>
      </section>

      {hasNews && (
        <section className={cx(styles.section, styles.week)} aria-labelledby="week-h">
          <div className={cx('container', styles.weekGrid)}>
            <div>
              <Ornament />
              <h2 id="week-h">{s.news.thisWeek}</h2>
              {(pinned.length > 0 || upcoming.length > 0)
                ? (
                  <ul className="entries">
                    {pinned.map((a) => <li key={`a${a.id}`}><AnnouncementCard lang={lang} item={a} /></li>)}
                    {upcoming.map((e) => <li key={`e${e.id}`}><EventCard lang={lang} event={e} /></li>)}
                  </ul>
                )
                : <p className="muted">{s.news.nothingYet}</p>}
              <p><a className="more" href={href(lang, 'parish-life', 'news')}>{s.news.allNews}</a></p>
            </div>
            <aside className={styles.weekAside}>
              {bulletin && bulletinDate && (
                <div className={styles.weekBulletin}>
                  <BulletinCover lang={lang} href={`/media/${bulletin.fileKey}`} date={bulletinDate} className={styles.cover} />
                  <div>
                    <h3>{s.news.bulletinOf(bulletinDate)}</h3>
                    <p className="small muted">{s.life.bulletinText.split('. ')[0]}.</p>
                    <p><a className="more" href={href(lang, 'parish-life', 'bulletin')}>{s.news.earlier}</a></p>
                  </div>
                </div>
              )}
              {hasStreams && (
                <div className={styles.weekOnline}>
                  <Icon name="play" size={22} />
                  <div>
                    <h3>{s.massTimes.online}</h3>
                    <a className="more" href={href(lang, 'mass-times', 'livestream')}>{s.news.watchOnline}</a>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </section>
      )}

      {visible(mission) && (
        <section className={styles.pledge} aria-labelledby="pledge-h">
          <div className={cx('container', styles.pledgeInner)}>
            <Ornament align="center" />
            <h2 id="pledge-h" className="visually-hidden">{s.mission.title}</h2>
            <figure>
              <blockquote lang={lang}><p>{mission[lang][1]}</p></blockquote>
              <figcaption>{s.mission.firstLine}{!mission.verified && <span className={styles.pledgePreview}> ({s.unverifiedBanner})</span>}</figcaption>
            </figure>
            <p><a className="more" href={href(lang, 'our-parish', 'mission')}>{s.mission.title}</a></p>
          </div>
        </section>
      )}

      <section className={cx(styles.section, styles.life)} aria-labelledby="life-h">
        <div className={cx('container', styles.lifeGrid)}>
          <div className={styles.lifeImages}>
            <ArchFrame className={styles.lifeArch} src="/images/garden-arch.webp" alt={s.life.gardenAlt} width={846} height={956} position="50% 40%" />
            <figure className={cx('photo', styles.lifeInset)}>
              <img src={entrance.src} alt={entrance.alt} width={992} height={1240} loading="lazy" decoding="async" />
            </figure>
          </div>
          <div>
            <Ornament />
            <h2 id="life-h">{s.life.title}</h2>
            <div className={styles.lifeItem}>
              <h3><a href={href(lang, 'parish-life', 'faith-formation')}>{s.life.faithTitle}</a></h3>
              <p>{s.life.faithText}</p>
            </div>
            <div className={styles.lifeItem}>
              <h3><a href={href(lang, 'parish-life', 'parish-groups')}>{s.life.groupsTitle}</a></h3>
              <p>{s.life.groupsText}</p>
            </div>
            <p><a className="button button--secondary" href={href(lang, 'parish-life')}>{s.nav.parishLifeAll}</a></p>
          </div>
        </div>
      </section>

      {fan && (
        <section className={cx(styles.section, styles.sectionSand, styles.prayerSection)} aria-label={s.nav.prayerCards}>
          <div className="container">{fan}</div>
        </section>
      )}

      {visible(history) && (
        <section className={styles.story} aria-labelledby="story-h">
          <img className={styles.storyBg} src="/images/church-sterling-street.webp" alt="" width={1114} height={899} loading="lazy" decoding="async" />
          <div className={cx('container', styles.storyInner)}>
            <div>
              <Ornament tone="dark" />
              <h2 id="story-h">{s.history.title.split('\n').map((line, i) => <Fragment key={line}>{i > 0 && <br />}{line}</Fragment>)}</h2>
              {!history.verified && <p className={styles.storyPreview}>{s.unverifiedBanner}</p>}
              <p className={styles.storyText}>{history.text[lang]}</p>
              <p><a className="more" href={links.centennialStory} rel="noopener noreferrer">{s.history.readStory}</a></p>
            </div>
            <ol className={styles.storyDates} aria-label={s.history.dates}>
              {history.timeline.filter((d) => d.key).map((d) => <li key={d.year}><span className={styles.storyYear}>{d.year}</span><span>{d.text[lang]}</span></li>)}
            </ol>
          </div>
        </section>
      )}
    </>
  );
}
