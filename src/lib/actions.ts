/** Ready-made entries for the ActionBand, shown only once the parish's contact details are verified. */
import { contact, mapsUrl, visible } from '../content/parish';
import type { Action } from '../components/ui/ActionBand';
import { t, type Lang } from './i18n';

export const directionsAction = (lang: Lang): Action[] => visible(contact)
  ? [{ icon: 'pin', title: t(lang).welcome.directions, detail: `${contact.street}, ${contact.city}, ${contact.region} ${contact.postal}`, href: mapsUrl() }]
  : [];
export const callAction = (lang: Lang): Action[] => visible(contact) && contact.phone
  ? [{ icon: 'phone', title: t(lang).life.call, detail: contact.phoneDisplay ?? contact.phone, href: `tel:${contact.phone}` }]
  : [];
export const emailAction = (lang: Lang): Action[] => visible(contact) && contact.email
  ? [{ icon: 'mail', title: t(lang).life.write, detail: contact.email, href: `mailto:${contact.email}` }]
  : [];
