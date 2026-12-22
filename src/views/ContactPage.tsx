/** Contact (D-34): every detail in one list beside the altar, what to do next, then Mass this weekend. */
import ActionBand from '../components/ui/ActionBand';
import MassBoard from '../components/ui/MassBoard';
import Verified from '../components/ui/Verified';
import { callAction, directionsAction } from '../lib/actions';
import { t, href, type Lang } from '../lib/i18n';
import { contact, clergy, massSchedule, visible } from '../content/parish';
import styles from './ContactPage.module.css';

export default function ContactPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  const weekend = massSchedule.masses.filter((m) => m.weekday === 6 || m.weekday === 0);
  return (
    <>
      <div className={styles.hero}>
        <div className={`container ${styles.layout}`}>
          <div>
            <h1>{s.contact.title}</h1>
            <Verified lang={lang} block={contact} showDate>
              <dl className={styles.details}>
                <div><dt>{s.contact.visit}</dt><dd><address>{contact.street}<br />{contact.city}, {contact.region} {contact.postal}</address></dd></div>
                {contact.rectory && <div><dt>{s.contact.rectory}</dt><dd>{contact.rectory}</dd></div>}
                {contact.phone && <div><dt>{s.contact.phone}</dt><dd><a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a></dd></div>}
                {contact.email && <div><dt>{s.contact.email}</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>}
                {contact.fax && <div><dt>{s.contact.fax}</dt><dd>{contact.fax}</dd></div>}
                {contact.officeHours && <div><dt>{s.contact.hours}</dt><dd>{contact.officeHours[lang]}</dd></div>}
                {contact.facebookUrl && <div><dt>{s.contact.facebook}</dt><dd><a href={contact.facebookUrl} rel="noopener noreferrer">Facebook</a></dd></div>}
                {visible(clergy) && clergy.people.map((p) => <div key={p.name}><dt>{p.role[lang]}</dt><dd>{p.name}</dd></div>)}
              </dl>
            </Verified>
          </div>
          <img className={styles.photo} src="/images/contact-altar.webp" alt={s.contact.altarAlt} width={1600} height={1067} />
        </div>
      </div>
      <ActionBand actions={[...directionsAction(lang), ...callAction(lang)]} />
      <div className={`container ${styles.visit}`}>
        <figure className="photo">
          <img src="/images/church-sterling-street.webp" alt={s.history.photoAlt} width={1114} height={899} loading="lazy" decoding="async" />
          <figcaption>{s.contact.streetCaption}</figcaption>
        </figure>
        <section>
          <h2>{s.massTimes.weekend}</h2>
          <Verified lang={lang} block={massSchedule}><MassBoard lang={lang} masses={weekend} days={[6, 0]} /></Verified>
          <p><a className="more" href={href(lang, 'mass-times')}>{s.band.details}</a></p>
        </section>
      </div>
    </>
  );
}
