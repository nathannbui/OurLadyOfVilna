/** Where to ask: the parish office, reached through the diocesan directory until its details are confirmed. */
import { t, type Lang } from '../../lib/i18n';
import { contact, visible, links } from '../../content/parish';
import styles from './OfficeNote.module.css';

export default function OfficeNote({ lang }: { lang: Lang }) {
  const s = t(lang);
  const direct = visible(contact) && (contact.phone || contact.email);
  return (
    <section className={styles.office} aria-labelledby="office-h">
      <h2 id="office-h">{s.contact.office}</h2>
      {direct ? (
        <p>
          {contact.phone && <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>}
          {contact.phone && contact.email && <br />}
          {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
        </p>
      ) : (
        <>
          <p className="small muted">{s.contact.officeText}</p>
          <p><a className="more" href={links.parishDirectory} rel="noopener noreferrer">{s.contact.directory}</a></p>
        </>
      )}
    </section>
  );
}
