import ParishHero from './ParishHero';
import Icon from '../components/ui/Icon';
import { t, href, type Lang } from '../lib/i18n';
import { photoCredits } from '../content/parish';
import styles from './OurParishPage.module.css';

export default function OurParishPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  const sections = [
    { path: 'history', title: s.sub.history, image: 'hero-etching', text: s.history.title.replace('\n', ' ') },
    { path: 'mission', title: s.sub.mission, image: 'contact-altar', text: s.mission.caption },
  ];
  return (
    <>
      <ParishHero label="Worcester, Massachusetts" title={s.nav.ourParish} intro={s.ourParish.intro}
        frame="portrait" image={{ src: '/images/parish-sanctuary.webp', alt: lang === 'vi'
          ? 'Các linh mục cùng cộng đoàn cầu nguyện dưới Thánh giá tại cung thánh'
          : 'Priests and parishioners in prayer beneath the sanctuary crucifix' }}
        action={{ label: s.nav.massTimes, href: href(lang, 'mass-times') }} />
      <div className={`container ${styles.grid}`}>
        {sections.map(section => (
          <a key={section.path} href={href(lang, 'our-parish', section.path)}>
            <img src={`/images/${section.image}.webp`} alt="" />
            <h2>{section.title}<Icon name="arrow" size={28} /></h2>
            <p>{section.text}</p>
          </a>
        ))}
      </div>
      <button type="button" className="link-button" popoverTarget="photo-credits">{s.footer.credits}</button>
      <div id="photo-credits" className="dialog" popover="auto" role="dialog" aria-labelledby="photo-credits-title">
        <div className="dialog__head">
          <h2 id="photo-credits-title">{s.credits.title}</h2>
          <button type="button" className="dialog__close" popoverTarget="photo-credits" popoverTargetAction="hide" aria-label={s.closeMenu}><Icon name="close" size={22} /></button>
        </div>
        <p className="dialog__by">{s.credits.author}</p>
        <p>{s.credits.text}</p>
        <ul className="dialog__links">
          <li><a href={photoCredits.street} rel="noopener noreferrer">{s.credits.street}</a></li>
          <li><a href={photoCredits.entrance} rel="noopener noreferrer">{s.credits.entrance}</a></li>
          <li><a href={photoCredits.garden} rel="noopener noreferrer">{s.credits.garden}</a></li>
          <li><a href={photoCredits.licenseUrl} rel="noopener noreferrer license">{s.credits.license}</a></li>
          <li><a href={photoCredits.fan} rel="noopener noreferrer">{s.credits.fan}</a></li>
        </ul>
      </div>
    </>
  );
}
