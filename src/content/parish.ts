/**
 * Developer-maintained parish facts (scope.md: "content files in the repository, not database rows").
 *
 * BR-01: nothing here is published until the church verifies it in writing. Every block carries
 * `verified` and `lastVerified`. Unverified blocks are hidden on the live site and shown with a
 * warning banner only in local development or preview builds (PUBLIC_SHOW_UNVERIFIED=true).
 *
 * EVERY VALUE BELOW IS A PLACEHOLDER until the discovery checklist comes back.
 */
import type { RecurringMass } from '../lib/domain/mass';

type T = { en: string; vi: string };

export interface Verified { verified: boolean; lastVerified: string | null }

/** True when unverified content may be rendered (with a warning banner). Never true in a production build by default. */
export const SHOW_UNVERIFIED = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_UNVERIFIED === 'true';
export const visible = (v: Verified) => v.verified || SHOW_UNVERIFIED;

export const contact: Verified & {
  street: string; city: string; region: string; postal: string;
  phone: string | null; phoneDisplay: string | null; email: string | null;
  officeHours: T; facebookUrl: string | null; dioceseUrl: string;
} = {
  verified: false,
  lastVerified: null,
  street: '[Street address to confirm, D-01]',
  city: 'Worcester',
  region: 'MA',
  postal: '[ZIP]',
  phone: null, // E.164, e.g. "+15085550100"
  phoneDisplay: null, // e.g. "(508) 555-0100"
  email: null,
  officeHours: { en: '[Office hours to confirm]', vi: '[Giờ văn phòng sẽ được xác nhận]' },
  facebookUrl: null, // D-08
  dioceseUrl: 'https://www.worcesterdiocese.org/',
};

export const mapsUrl = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Our Lady of Vilna, ${contact.street}, ${contact.city}, ${contact.region} ${contact.postal}`)}`;

/** D-02. SAMPLE rows so the layout can be reviewed; replace with the verified schedule. */
export const massSchedule: Verified & { masses: RecurringMass[]; note: T | null } = {
  verified: false,
  lastVerified: null,
  masses: [
    { id: 'sat-vigil', weekday: 6, time: '17:00', language: 'vi' },
    { id: 'sun-1', weekday: 0, time: '09:00', language: 'vi' },
    { id: 'sun-2', weekday: 0, time: '11:30', language: 'bilingual' },
  ],
  note: null,
};

export const confessionSchedule: Verified & { slots: { weekday: number; start: string; end: string }[]; note: T | null } = {
  verified: false,
  lastVerified: null,
  slots: [{ weekday: 6, start: '16:00', end: '16:45' }],
  note: { en: 'Or by appointment with the pastor.', vi: 'Hoặc hẹn trước với cha xứ.' },
};

export const massIntentions: Verified & { text: T } = {
  verified: false,
  lastVerified: null,
  text: {
    en: 'To request a Mass intention, please contact the parish office by phone or in person. The office will confirm the date with you.',
    vi: 'Để xin lễ, xin vui lòng liên lạc văn phòng giáo xứ qua điện thoại hoặc trực tiếp. Văn phòng sẽ xác nhận ngày lễ với quý vị.',
  },
};

/** D-05: the 1997 Vietnamese text is the original; the English is a church-reviewed translation. */
export const about: Verified & { who: T; missionVi: string; missionEn: string; history: T; leadership: { name: string; role: T }[] } = {
  verified: false,
  lastVerified: null,
  who: {
    en: 'Our Lady of Vilna Parish is home to the Vietnamese Martyrs Catholic Community in Worcester. [Full text to come from the parish.]',
    vi: 'Giáo Xứ Đức Mẹ Vilna là ngôi nhà của Cộng Đoàn Công Giáo Các Thánh Tử Đạo Việt Nam tại Worcester. [Nội dung đầy đủ sẽ do giáo xứ cung cấp.]',
  },
  missionVi: '[Nguyên văn tôn chỉ năm 1997 — chờ giáo xứ cung cấp]',
  missionEn: '[Church-reviewed English translation of the 1997 mission statement]',
  history: { en: '[Official parish history to come from the parish.]', vi: '[Lịch sử giáo xứ sẽ do giáo xứ cung cấp.]' },
  leadership: [{ name: '[Pastor name]', role: { en: 'Pastor', vi: 'Cha Xứ' } }],
};

export interface Sacrament extends Verified {
  slug: 'baptism' | 'marriage' | 'reconciliation';
  title: T; intro: T; requirements: { en: string[]; vi: string[] }; steps: { en: string[]; vi: string[] }; contact: T;
}
/** D-03 and D-04 are still Proposed, so every page is hidden from navigation until verified (FR-21). */
export const sacraments: Sacrament[] = [
  {
    slug: 'baptism', verified: false, lastVerified: null,
    title: { en: 'Baptism', vi: 'Bí Tích Rửa Tội' },
    intro: { en: 'Baptism welcomes a person into the Church.', vi: 'Bí tích Rửa Tội đón nhận một người vào Hội Thánh.' },
    requirements: { en: ['[Requirements to confirm with the pastor, D-03]'], vi: ['[Điều kiện sẽ được cha xứ xác nhận, D-03]'] },
    steps: { en: ['Call the parish office to begin.'], vi: ['Xin gọi văn phòng giáo xứ để bắt đầu.'] },
    contact: { en: 'Parish office', vi: 'Văn phòng giáo xứ' },
  },
  {
    slug: 'marriage', verified: false, lastVerified: null,
    title: { en: 'Marriage', vi: 'Bí Tích Hôn Phối' },
    intro: { en: 'Couples preparing for marriage in the Church are warmly welcomed.', vi: 'Giáo xứ hân hoan đón tiếp các đôi chuẩn bị lãnh nhận bí tích Hôn Phối.' },
    requirements: { en: ['[Notice period and preparation to confirm, D-04]'], vi: ['[Thời gian báo trước và chương trình dự bị sẽ được xác nhận, D-04]'] },
    steps: { en: ['Contact the pastor before setting a date.'], vi: ['Xin liên lạc cha xứ trước khi định ngày cưới.'] },
    contact: { en: 'Pastor', vi: 'Cha xứ' },
  },
  {
    slug: 'reconciliation', verified: false, lastVerified: null,
    title: { en: 'Reconciliation', vi: 'Bí Tích Hòa Giải' },
    intro: { en: 'Confession is offered at the times on the Worship page, or by appointment.', vi: 'Giờ giải tội có trong trang Thánh Lễ, hoặc hẹn trước với cha xứ.' },
    requirements: { en: ['None. All are welcome.'], vi: ['Mọi người đều được đón nhận.'] },
    steps: { en: ['Come at a scheduled confession time, or call to make an appointment.'], vi: ['Đến vào giờ giải tội, hoặc gọi để hẹn.'] },
    contact: { en: 'Pastor', vi: 'Cha xứ' },
  },
];

/** F08. No registration data is ever collected online (BR-02). D-09 form, D-10 fee wording. */
export const religiousEducation: Verified & {
  program: T; schedule: T; ages: T; fees: T | null; register: T; formPdf: string | null;
} = {
  verified: false,
  lastVerified: null,
  program: { en: '[Program description to come from the RE coordinator.]', vi: '[Mô tả chương trình sẽ do ban giáo lý cung cấp.]' },
  schedule: { en: '[Class day and time]', vi: '[Ngày và giờ học]' },
  ages: { en: '[Ages and grades]', vi: '[Độ tuổi và lớp]' },
  fees: null, // D-10 is Open; leave null to hide the fees section
  register: {
    en: 'Print the registration form, fill it in by hand, and bring it to the parish office.',
    vi: 'Xin in phiếu ghi danh, điền bằng tay và mang đến văn phòng giáo xứ.',
  },
  formPdf: null, // e.g. "/forms/re-registration.pdf" once D-09 delivers the paper form
};

/** D-07. */
export const ministries: Verified & { groups: { name: T; description: T; contact: T }[] } = {
  verified: false,
  lastVerified: null,
  groups: [
    { name: { en: '[Ministry name]', vi: '[Tên hội đoàn]' }, description: { en: '[Short description]', vi: '[Mô tả ngắn]' }, contact: { en: '[Contact person]', vi: '[Người liên lạc]' } },
  ],
};
