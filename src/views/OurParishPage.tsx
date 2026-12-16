import ParishHero from './ParishHero';
import Icon from '../components/ui/Icon';
import { t, href, type Lang } from '../lib/i18n';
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
        image={{ src: '/images/church-sterling-street.webp', alt: s.history.photoAlt }} action={{ label: s.nav.massTimes, href: href(lang, 'mass-times') }} />
      <div className={`container ${styles.grid}`}>
        {sections.map(section => (
          <a key={section.path} href={href(lang, 'our-parish', section.path)}>
            <img src={`/images/${section.image}.webp`} alt="" />
            <h2>{section.title}<Icon name="arrow" size={28} /></h2>
            <p>{section.text}</p>
          </a>
        ))}
      </div>
    </>
  );
}
