/**
 * The footer and the photo-credits dialog. Server-rendered React, no JavaScript in the browser:
 * the credits open with the native Popover API (popovertarget).
 * "Staff sign-in" goes to /admin/, which Cloudflare Access protects (staff sign in with a one-time code).
 */
import Icon from '../ui/Icon';
import { t, otherLang, type Lang } from '../../lib/i18n';
import { contact, visible, mapsUrl, links, photoCredits } from '../../content/parish';

export default function SiteFooter({ lang }: { lang: Lang }) {
  const s = t(lang);
  const other = otherLang(lang);
  const showContact = visible(contact);

  return (
    <>
      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div className="site-footer__names">
            <Icon name="facade" size={56} className="site-footer__mark" />
            <p className="site-footer__name">{s.parishName}</p>
            <p className="site-footer__alt" lang={other}>{s.parishNameAlt}</p>
            <p className="site-footer__community">{s.communityName}</p>
          </div>
          {showContact && (
            <address className="site-footer__address">
              {contact.street}<br />{contact.city}, {contact.region} {contact.postal}<br />
              {contact.phone && <><a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a><br /></>}
              <a href={mapsUrl()} rel="noopener noreferrer">{s.welcome.directions}</a>
            </address>
          )}
          <ul className="site-footer__links">
            <li><a href={links.parishDirectory} rel="noopener noreferrer">{s.footer.office}</a></li>
            <li><a href={links.diocese} rel="noopener noreferrer">{s.footer.diocese}</a></li>
            <li><button type="button" className="link-button" popoverTarget="photo-credits">{s.footer.credits}</button></li>
          </ul>
        </div>
        <div className="container site-footer__small">
          <p>{s.footer.privacy}</p>
          <p><a className="site-footer__staff" href="/admin/" rel="nofollow">{s.footer.staff}</a></p>
        </div>
      </footer>

      <div id="photo-credits" className="dialog" popover="auto" role="dialog" aria-labelledby="photo-credits-title">
        <div className="dialog__head">
          <h2 id="photo-credits-title">{s.credits.title}</h2>
          <button type="button" className="dialog__close" popoverTarget="photo-credits" popoverTargetAction="hide" aria-label={s.closeMenu}><Icon name="close" size={22} /></button>
        </div>
        <p className="dialog__by">{s.credits.author}</p>
        <p>{s.credits.text}</p>
        <p>{s.credits.parish}</p>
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
