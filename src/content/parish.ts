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
 * Parish history, researched 2026-12-15 from The Catholic Free Press (2025 centennial and 2017 40th-anniversary
 * articles) and Global True Lithuania, written in our own words. Sources are not shown on the page (Nathan, 2026-12-15).
 * `text` is the short version used on the homepage and Our parish; `chapters` is the full history page.
 * Timeline entries marked `key` also appear on the homepage. The 1997 pledge date comes from the pledge itself.
 * Vietnamese: names of priests and sisters are kept as the sources spell them; a native speaker should
 * add their Vietnamese diacritics when reviewing (docs/content/translation-review.md).
 */
export const history: Verified & {
  text: T;
  chapters: { title: T; body: T[] }[];
  timeline: { year: string; text: T; key?: boolean; anchor?: string }[];
} = {
  verified: true,
  lastVerified: '2026-12-15',
  text: {
    en: 'Lithuanian families founded Our Lady of Vilna in 1925 and celebrated the first Mass in their new church on Sterling Street in October 1926. Since 2001 the parish has also been home to Worcester’s Vietnamese Martyrs Catholic Community.',
    vi: 'Các gia đình người Litva thành lập Giáo Xứ Đức Mẹ Vilna năm 1925 và cử hành Thánh lễ đầu tiên trong ngôi thánh đường mới trên đường Sterling vào tháng 10 năm 1926. Từ năm 2001, giáo xứ cũng là mái nhà của Cộng đoàn Các Thánh Tử Đạo Việt Nam tại Worcester.',
  },
  chapters: [
    {
      title: { en: 'A parish of their own', vi: 'Một giáo xứ của riêng mình' },
      body: [
        {
          en: 'In 1912, Lithuanian families in south Worcester found the walk to St. Casimir’s, the city’s Lithuanian church, too long, and asked for a parish closer to home. They formed a committee, bought land around 1915 and saved for years. When the bishop worried about the cost, they wrote to Pope Pius XI, who approved the new parish.',
          vi: 'Năm 1912, các gia đình người Litva ở phía nam Worcester thấy đường đến nhà thờ Thánh Casimir, nhà thờ của người Litva trong thành phố, quá xa, nên xin lập một giáo xứ gần nhà hơn. Họ lập một ủy ban, mua đất vào khoảng năm 1915 và dành dụm trong nhiều năm. Khi Đức Giám mục lo ngại về chi phí, họ viết thư lên Đức Giáo hoàng Piô XI, và ngài đã chấp thuận cho lập giáo xứ mới.',
        },
        {
          en: 'On May 16, 1925, Bishop Thomas M. O’Leary established Our Lady of Vilna and named Father Julius Caplikas its first pastor. The first Mass was celebrated a week later, in a hall rented from Sacred Heart Parish. The bishop blessed the cornerstone of the new church on July 4, 1926, and the parish celebrated its first Mass inside on October 24 of that year.',
          vi: 'Ngày 16 tháng 5 năm 1925, Đức Giám mục Thomas M. O’Leary thành lập Giáo Xứ Đức Mẹ Vilna và bổ nhiệm Cha Julius Caplikas làm cha sở tiên khởi. Thánh lễ đầu tiên được cử hành một tuần sau đó, tại hội trường thuê của Giáo xứ Thánh Tâm. Đức Giám mục làm phép viên đá góc của ngôi thánh đường mới ngày 4 tháng 7 năm 1926, và giáo xứ cử hành Thánh lễ đầu tiên bên trong vào ngày 24 tháng 10 cùng năm.',
        },
        {
          en: 'Father C. A. Vasys led the parish from 1929 to 1968. He was followed by Father Michael F. Tamulevicius and then by Father Alphonse Volungis, who had grown up in the parish. The Gothic Revival church still carries its founders’ language: Lithuanian inscriptions, and the Lithuanian names of the saints pictured behind the altar.',
          vi: 'Cha C. A. Vasys coi sóc giáo xứ từ năm 1929 đến năm 1968. Kế nhiệm ngài là Cha Michael F. Tamulevicius, rồi đến Cha Alphonse Volungis, người lớn lên trong chính giáo xứ. Ngôi thánh đường theo lối kiến trúc Gothic Phục hưng vẫn còn giữ ngôn ngữ của những người sáng lập: những dòng chữ tiếng Litva, và tên tiếng Litva của các thánh được vẽ phía sau bàn thờ.',
        },
      ],
    },
    {
      title: { en: 'A home for the Vietnamese community', vi: 'Mái nhà của cộng đoàn Việt Nam' },
      body: [
        {
          en: 'Worcester’s Vietnamese Catholic community began in 1977 with Father Anthony Dai, who had left Vietnam in 1975, Venerini Sister Theresa Khen Doan and about four families. Father Dai first celebrated Mass in a home; the community then gathered at St. John’s Parish. In 1988, when Pope John Paul II canonized the 117 Vietnamese Martyrs, Father Dai and Sister Theresa led a pilgrimage to Rome.',
          vi: 'Cộng đoàn Công giáo Việt Nam tại Worcester bắt đầu năm 1977 với Cha Anthony Dai, người rời Việt Nam năm 1975, Sơ Theresa Khen Doan dòng Venerini và khoảng bốn gia đình. Ban đầu Cha Dai dâng Thánh lễ tại một tư gia; sau đó cộng đoàn sinh hoạt tại Giáo xứ Thánh Gioan. Năm 1988, khi Đức Giáo hoàng Gioan Phaolô II tôn phong 117 Thánh Tử Đạo Việt Nam, Cha Dai và Sơ Theresa đã hướng dẫn một đoàn hành hương sang Rôma.',
        },
        {
          en: 'After Father Dai died in 1995, Father Phuong Van Nguyen served the community. By 2001 it had outgrown St. John’s, and with Bishop Daniel P. Reilly’s permission it moved to Our Lady of Vilna that December. The Lithuanian parishioners welcomed the newcomers. Father Nguyen served both congregations and became pastor when Father Volungis retired in 2002.',
          vi: 'Sau khi Cha Dai qua đời năm 1995, Cha Phuong Van Nguyen tiếp tục phục vụ cộng đoàn. Đến năm 2001, nhà thờ Thánh Gioan đã trở nên chật chội, và với sự cho phép của Đức Giám mục Daniel P. Reilly, cộng đoàn dời về Giáo Xứ Đức Mẹ Vilna vào tháng 12 năm ấy. Các giáo dân người Litva đã đón tiếp cộng đoàn mới. Cha Nguyen phục vụ cả hai cộng đoàn và trở thành cha sở khi Cha Volungis nghỉ hưu năm 2002.',
        },
        {
          en: 'Father Nguyen died unexpectedly in 2004, and Father Peter Tam M. Bui became pastor. The parish has kept renovating the church and kept growing: by the community’s 40th anniversary in 2017, about a thousand people came to Mass each weekend.',
          vi: 'Cha Nguyen đột ngột qua đời năm 2004, và Cha Peter Tam M. Bui trở thành cha sở. Giáo xứ tiếp tục tu sửa thánh đường và ngày càng lớn mạnh: đến dịp kỷ niệm 40 năm của cộng đoàn vào năm 2017, mỗi cuối tuần có khoảng một nghìn người tham dự Thánh lễ.',
        },
      ],
    },
  ],
  timeline: [
    { year: '1912', text: { en: 'Lithuanian families in south Worcester ask for a parish of their own.', vi: 'Các gia đình người Litva ở phía nam Worcester xin lập giáo xứ riêng.' } },
    { year: '1925', key: true, text: { en: 'Bishop Thomas M. O’Leary establishes Our Lady of Vilna on May 16.', vi: 'Ngày 16 tháng 5, Đức Giám mục Thomas M. O’Leary thành lập Giáo Xứ Đức Mẹ Vilna.' } },
    { year: '1926', key: true, text: { en: 'The first Mass in the new church on Sterling Street, October 24.', vi: 'Thánh lễ đầu tiên trong ngôi thánh đường mới trên đường Sterling, ngày 24 tháng 10.' } },
    { year: '1977', key: true, text: { en: 'The Vietnamese Catholic community begins at St. John’s Parish.', vi: 'Cộng đoàn Công giáo Việt Nam bắt đầu tại Giáo xứ Thánh Gioan.' } },
    { year: '1988', text: { en: 'The 117 Vietnamese Martyrs are canonized in Rome.', vi: '117 Thánh Tử Đạo Việt Nam được tôn phong hiển thánh tại Rôma.' } },
    { year: '1997', text: { en: 'The Vietnamese Martyrs Catholic Community in Worcester writes its pledge.', vi: 'Cộng đoàn Các Thánh Tử Đạo Việt Nam tại Worcester viết bản tôn chỉ.' } },
    { year: '2001', key: true, text: { en: 'The Vietnamese community moves to Our Lady of Vilna in December.', vi: 'Tháng 12, cộng đoàn Việt Nam dời về Giáo Xứ Đức Mẹ Vilna.' } },
    { year: '2017', key: true, anchor: 'anniversary-2017', text: { en: 'The Vietnamese community marks 40 years in Worcester.', vi: 'Cộng đoàn Việt Nam mừng 40 năm tại Worcester.' } },
    { year: '2025', key: true, text: { en: 'Our Lady of Vilna marks one hundred years.', vi: 'Giáo Xứ Đức Mẹ Vilna mừng kỷ niệm 100 năm.' } },
  ],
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
 * Prayer categories (Prayer cards page): help a visitor find a prayer for what they are carrying.
 * Each card belongs to one category; a category with no visible cards is not shown.
 */
export interface PrayerCategory { id: string; label: T; cards: PrayerCard['id'][] }
export const prayerCategories: PrayerCategory[] = [
  { id: 'hard-days', label: { en: 'For hard days', vi: 'Những ngày khó khăn' }, cards: ['hope', 'strength', 'faith'] },
  { id: 'troubled-heart', label: { en: 'For a troubled heart', vi: 'Khi lòng bất an' }, cards: ['mercy', 'peace'] },
  { id: 'thanks', label: { en: 'To give thanks', vi: 'Để tạ ơn' }, cards: ['gratitude', 'love'] },
];

/**
 * Prayer cards. "Peace" is the design's own prayer; the others were written to match their card images.
 * Hope, Mercy, Faith and Love were approved in December 2026; Strength and Gratitude (pictures cropped from
 * parish photographs) are approved by merging the pull request that adds them. The fan holds at most seven.
 * Only `approved` cards are shown in production, so a new card stays a draft (visible in preview builds only) until someone sets `approved: true`.
 */
export interface PrayerCard {
  id: 'hope' | 'love' | 'mercy' | 'faith' | 'peace' | 'strength' | 'gratitude';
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
    id: 'strength', approved: true, image: '/images/card-strength.webp',
    title: { en: 'Strength', vi: 'Sức mạnh' }, caption: { en: 'A cross held high', vi: 'Thánh giá giương cao' },
    heading: { en: 'A prayer for strength', vi: 'Xin ơn sức mạnh' },
    prayer: {
      en: 'Lord, when I am tired and the day is heavy, carry me. Give me strength for what I must do, and courage to keep going. Amen.',
      vi: 'Lạy Chúa, khi con mệt mỏi và ngày sống nặng nề, xin Chúa nâng đỡ con. Xin ban cho con sức mạnh để làm điều con phải làm, và lòng can đảm để bước tiếp. Amen.',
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
    id: 'gratitude', approved: true, image: '/images/card-gratitude.webp',
    title: { en: 'Gratitude', vi: 'Tạ ơn' }, caption: { en: 'The cup of thanksgiving', vi: 'Chén tạ ơn' },
    heading: { en: 'A prayer of thanks', vi: 'Lời tạ ơn' },
    prayer: {
      en: 'Lord, thank you for this day, for the people I love, and for every gift I did not notice. Teach me to live with a grateful heart. Amen.',
      vi: 'Lạy Chúa, con cảm tạ Chúa vì ngày hôm nay, vì những người con thương yêu, và vì mọi hồng ân con chưa kịp nhận ra. Xin dạy con sống với một tâm hồn biết ơn. Amen.',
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

/** CC BY-SA 4.0 attribution for the photographs (shown at /photo-credits/). */
export const photoCredits = {
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  street: 'https://commons.wikimedia.org/wiki/File:Our_Lady_of_Vilna_-_Worcester_01.jpg',
  entrance: 'https://commons.wikimedia.org/wiki/File:Our_Lady_of_Vilna_-_Worcester_02.jpg',
  garden: 'https://commons.wikimedia.org/wiki/File:Our_Lady_of_Vilna_-_Worcester_06.jpg',
  fan: 'https://www.tobiadonadon.com/projects/construct/design?block=fan-cards',
};
