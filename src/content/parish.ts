/**
 * Developer-maintained parish content (scope.md: "content files in the repository, not database rows").
 *
 * BR-01: church facts are published only after the church verifies them in writing. Every block has
 * `verified` and `lastVerified`. Unverified blocks are hidden on the live site and shown with a warning
 * banner only in local development or preview builds (PUBLIC_SHOW_UNVERIFIED=true).
 *
 * When the parish confirms a block, set `verified: true` and `lastVerified: 'YYYY-MM-DD'`, and say where the
 * confirmation came from beside the block.
 *
 * 2026-12-15, approved for publication by Nathan Bui (parish technology lead): contact, Mass and confession
 * times (from the parish's listing on parishesonline.com), history, mission and Mass intentions.
 * Still unconfirmed: sacraments, religious education, ministries, office email and hours, Facebook.
 */
import type { RecurringMass } from '../lib/domain/mass';

type T = { en: string; vi: string };

export interface Verified { verified: boolean; lastVerified: string | null }

/** True when unverified content may be rendered (with a warning banner). Never true in a production build by default. */
export const SHOW_UNVERIFIED = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_UNVERIFIED === 'true';
export const visible = (v: Verified) => v.verified || SHOW_UNVERIFIED;

/** Links used by the design. These are public pages, not parish facts, so they are always shown. */
export const links = {
  diocese: 'https://worcesterdiocese.org/',
  parishDirectory: 'https://worcesterdiocese.org/parishfinder',
  centennialStory: 'https://catholicfreepress.org/news/our-lady-of-vilna-parish-celebrates-100-year-anniversary',
};

export const contact: Verified & {
  street: string; city: string; region: string; postal: string;
  phone: string | null; phoneDisplay: string | null; fax: string | null; email: string | null;
  officeHours: T | null; facebookUrl: string | null;
} = {
  verified: true,
  lastVerified: '2026-12-15', // parishesonline.com listing
  street: '151 Sterling Street',
  city: 'Worcester',
  region: 'MA',
  postal: '01610',
  phone: '+15087521825', // E.164 (D-01)
  phoneDisplay: '508-752-1825',
  fax: '508-752-9245',
  email: null,
  officeHours: null,
  facebookUrl: null, // D-08
};

export const mapsUrl = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${contact.street}, ${contact.city}, ${contact.region} ${contact.postal}`)}`;

/**
 * D-02. Weekend and weekday Masses, and the evening Mass on holy days (parishesonline.com listing, 2026-12-15).
 * The listing gives no language for Saturday 4:00 PM; it is the English Mass, as in the design.
 */
export const massSchedule: Verified & { masses: RecurringMass[]; holyDays: { time: string; language: RecurringMass['language'] } | null } = {
  verified: true,
  lastVerified: '2026-12-15',
  masses: [
    { id: 'sat-1600', weekday: 6, time: '16:00', language: 'en' },
    { id: 'sat-1800', weekday: 6, time: '18:00', language: 'vi' },
    { id: 'sun-0800', weekday: 0, time: '08:00', language: 'vi' },
    { id: 'sun-1000', weekday: 0, time: '10:00', language: 'vi' },
    { id: 'wed-1800', weekday: 3, time: '18:00', language: 'vi' },
    { id: 'thu-1800', weekday: 4, time: '18:00', language: 'vi' },
    { id: 'fri-1800', weekday: 5, time: '18:00', language: 'vi' },
  ],
  holyDays: { time: '18:45', language: 'vi' },
};

/** D-02. Confession (parishesonline.com listing, 2026-12-15). `days` is the first and last weekday, 0 = Sunday. */
export const confessionSchedule: Verified & { slots: { days: [number, number]; time: string; detail: T }[] } = {
  verified: true,
  lastVerified: '2026-12-15',
  slots: [
    { days: [3, 5], time: '17:45', detail: { en: 'In Vietnamese, or by appointment', vi: 'Bằng tiếng Việt, hoặc hẹn trước' } },
    { days: [6, 6], time: '17:30', detail: { en: 'In Vietnamese', vi: 'Bằng tiếng Việt' } },
  ],
};

export const massIntentions: Verified & { text: T } = {
  verified: true,
  lastVerified: '2026-12-15',
  text: {
    en: 'To request a Mass intention, please contact the parish office by phone or in person. The office will confirm the date with you.',
    vi: 'Để xin lễ, xin vui lòng liên lạc văn phòng giáo xứ qua điện thoại hoặc trực tiếp. Văn phòng sẽ xác nhận ngày lễ với quý vị.',
  },
};

/**
 * History as written in the design (Our history page and home section). The dates come from that text,
 * the 1997 pledge (mission, below) and the centennial article; they are confirmed with the rest of the block.
 */
export const history: Verified & { text: T; timeline: { year: string; text: T }[] } = {
  verified: true,
  lastVerified: '2026-12-15',
  timeline: [
    { year: '1925', text: { en: 'Lithuanian families found the parish of Our Lady of Vilna.', vi: 'Các gia đình người Litva thành lập Giáo xứ Đức Mẹ Vilna.' } },
    { year: '1926', text: { en: 'The first Mass is celebrated in the church on Sterling Street.', vi: 'Thánh lễ đầu tiên được cử hành trong ngôi nhà thờ trên đường Sterling.' } },
    { year: '1997', text: { en: 'The Vietnamese Martyrs Catholic Community in Worcester writes its pledge.', vi: 'Cộng đoàn Các Thánh Tử Đạo Việt Nam tại Worcester viết bản tôn chỉ.' } },
    { year: '2001', text: { en: 'The parish welcomes the Vietnamese Martyrs Catholic Community.', vi: 'Giáo xứ chào đón Cộng đoàn Các Thánh Tử Đạo Việt Nam.' } },
    { year: '2025', text: { en: 'Our Lady of Vilna marks one hundred years.', vi: 'Giáo xứ Đức Mẹ Vilna mừng kỷ niệm 100 năm.' } },
  ],
  text: {
    en: 'Lithuanian families founded Our Lady of Vilna in 1925. They celebrated the first Mass in this church a year later. In 2001, the parish welcomed Worcester’s Vietnamese Martyrs Catholic Community.',
    vi: 'Các gia đình người Litva thành lập Giáo Xứ Đức Mẹ Vilna năm 1925 và cử hành Thánh lễ đầu tiên trong ngôi nhà thờ này một năm sau đó. Năm 2001, giáo xứ chào đón Cộng đoàn Các Thánh Tử Đạo Việt Nam tại Worcester.',
  },
};

/**
 * D-05: the 1997 Vietnamese pledge is the original; the English is its translation.
 * Both are taken from the design and still need the parish's confirmation and the reviewer's check (BR-03).
 */
export const mission: Verified & { vi: string[]; en: string[] } = {
  verified: true,
  lastVerified: '2026-12-15',
  vi: [
    'Chúng tôi thuộc Cộng Đoàn Các Thánh Tử Đạo Việt Nam – Giáo Phận Worcester.',
    'Cùng qui tụ với nhau để tôn thờ phụng sự Thiên Chúa.',
    'Chúng tôi đồng lòng hiệp ý lòng liên kết với nhau để làm chứng nhân cho Chúa.',
    'Bằng việc sống đức tin, thực thi tinh thần mến Chúa yêu người.',
    'Chúng tôi sẵn sàng nhận lãnh trách nhiệm: rao truyền Phúc Âm, đưa dẫn mọi người tìm về với Chúa.',
    'Tương trợ lẫn nhau và cùng nhau xây dựng cộng đoàn lớn mạnh.',
    'Là những Ki-tô hữu, chúng tôi quyết tâm thực thi tôn chỉ của cộng đoàn.',
  ],
  en: [
    'We belong to the Vietnamese Martyrs Community of the Diocese of Worcester.',
    'We gather together to worship and serve God.',
    'We unite in heart and mind to bear witness to God.',
    'We live our faith through loving God and loving others.',
    'We are ready to proclaim the Gospel and lead others to God.',
    'We support one another and work together to build a stronger community.',
    'As Christians, we are committed to fulfilling the mission of our community.',
  ],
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
    steps: { en: ['Contact the parish office to begin.'], vi: ['Xin liên hệ văn phòng giáo xứ để bắt đầu.'] },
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
    intro: { en: 'All are welcome to the sacrament of Reconciliation.', vi: 'Mọi người đều được đón nhận đến với bí tích Hòa Giải.' },
    requirements: { en: ['None. All are welcome.'], vi: ['Mọi người đều được đón nhận.'] },
    steps: { en: ['Check confession times with the parish, or ask for an appointment.'], vi: ['Xin hỏi giáo xứ về giờ giải tội, hoặc xin hẹn trước.'] },
    contact: { en: 'Pastor', vi: 'Cha xứ' },
  },
];

/** F08 details beyond the design's text. No registration data is ever collected online (BR-02). */
export const religiousEducation: Verified & {
  schedule: T | null; ages: T | null; fees: T | null; register: T; formPdf: string | null;
} = {
  verified: false,
  lastVerified: null,
  schedule: null,
  ages: null,
  fees: null, // D-10 is Open
  register: {
    en: 'Print the registration form, fill it in by hand, and bring it to the parish office.',
    vi: 'Xin in phiếu ghi danh, điền bằng tay và mang đến văn phòng giáo xứ.',
  },
  formPdf: null, // e.g. "/forms/re-registration.pdf" once D-09 delivers the paper form
};

/** D-07. The design describes groups in general; individual groups are listed here once the parish confirms them. */
export const ministries: Verified & { groups: { name: T; description: T; contact: T }[] } = {
  verified: false,
  lastVerified: null,
  groups: [],
};

/**
 * Prayer cards. "Peace" is the design's own prayer; the other four were written to match their card images.
 * All five were approved for the live site in December 2026. Only `approved` cards are shown in production,
 * so a new card stays a draft (visible in preview builds only) until someone sets `approved: true`.
 */
export interface PrayerCard {
  id: 'hope' | 'love' | 'mercy' | 'faith' | 'peace';
  approved: boolean;
  title: T;
  caption: T;
  heading: T;
  prayer: T;
  image: string;
}
export const prayerCards: PrayerCard[] = [
  {
    id: 'hope', approved: true, image: '/images/card-hope.webp',
    title: { en: 'Hope', vi: 'Hy vọng' }, caption: { en: 'A path of light', vi: 'Con đường ánh sáng' },
    heading: { en: 'A prayer for hope', vi: 'Xin ơn hy vọng' },
    prayer: {
      en: 'Lord, when the way ahead is dark, be the light I walk toward. Keep my steps steady and my heart open to tomorrow. Amen.',
      vi: 'Lạy Chúa, khi con đường phía trước tối tăm, xin Chúa là ánh sáng con hướng về. Xin giữ bước chân con vững vàng và lòng con mở ra với ngày mai. Amen.',
    },
  },
  {
    id: 'mercy', approved: true, image: '/images/card-mercy.webp',
    title: { en: 'Mercy', vi: 'Lòng thương xót' }, caption: { en: 'Eyes that see', vi: 'Đôi mắt biết nhìn' },
    heading: { en: 'A prayer for mercy', vi: 'Xin ơn thương xót' },
    prayer: {
      en: 'Lord, look on me with mercy, and teach me to see others as you see them: with patience and forgiveness. Amen.',
      vi: 'Lạy Chúa, xin đoái nhìn con với lòng thương xót, và dạy con biết nhìn người khác như Chúa nhìn họ: với lòng nhẫn nại và tha thứ. Amen.',
    },
  },
  {
    id: 'peace', approved: true, image: '/images/card-peace.webp',
    title: { en: 'Peace', vi: 'Bình an' }, caption: { en: 'Open hands', vi: 'Đôi tay rộng mở' },
    heading: { en: 'A prayer for peace', vi: 'Xin ơn bình an' },
    prayer: {
      en: 'Lord, I place today’s worries in your hands. Give me a quiet heart and help me bring peace to my home. Amen.',
      vi: 'Lạy Chúa, con xin phó thác mọi lo âu hôm nay trong tay Chúa. Xin cho lòng con được an bình và giúp con đem bình an đến cho gia đình. Amen.',
    },
  },
  {
    id: 'faith', approved: true, image: '/images/card-faith.webp',
    title: { en: 'Faith', vi: 'Đức tin' }, caption: { en: 'Clear as crystal', vi: 'Trong như pha lê' },
    heading: { en: 'A prayer for faith', vi: 'Xin ơn đức tin' },
    prayer: {
      en: 'Lord, make my faith clear and steady. When I cannot see the whole way, help me trust that you are near. Amen.',
      vi: 'Lạy Chúa, xin cho đức tin con được trong sáng và vững bền. Khi con không thấy hết con đường, xin giúp con tin rằng Chúa luôn ở gần. Amen.',
    },
  },
  {
    id: 'love', approved: true, image: '/images/card-love.webp',
    title: { en: 'Love', vi: 'Yêu thương' }, caption: { en: 'Hands aglow', vi: 'Đôi tay rực sáng' },
    heading: { en: 'A prayer for love', vi: 'Xin ơn yêu thương' },
    prayer: {
      en: 'Lord, warm my hands with your love, so that what I give to others is patient, kind and freely given. Amen.',
      vi: 'Lạy Chúa, xin sưởi ấm đôi tay con bằng tình yêu của Chúa, để những gì con trao cho người khác luôn nhẫn nại, nhân hậu và quảng đại. Amen.',
    },
  },
];
// Order matters: the design fans them Hope, Mercy, Peace (middle), Faith, Love.
export const visiblePrayerCards = () => prayerCards.filter((c) => c.approved || SHOW_UNVERIFIED);

/** CC BY-SA 4.0 attribution for the photographs (shown in the footer's "Photo credits"). */
export const photoCredits = {
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  street: 'https://commons.wikimedia.org/wiki/File:Our_Lady_of_Vilna_-_Worcester_01.jpg',
  entrance: 'https://commons.wikimedia.org/wiki/File:Our_Lady_of_Vilna_-_Worcester_02.jpg',
  garden: 'https://commons.wikimedia.org/wiki/File:Our_Lady_of_Vilna_-_Worcester_06.jpg',
  fan: 'https://www.tobiadonadon.com/projects/construct/design?block=fan-cards',
};
