/**
 * F01: language routing and interface strings.
 * BR-03: the Vietnamese strings below are DRAFTS for the bilingual reviewer. They are marked in
 * docs/content/translation-review.md and must be reviewed before launch.
 */
import type { Lang } from './domain/content';
export type { Lang };

export const LANGS: Lang[] = ['en', 'vi'];
export const LANG_COOKIE = 'lang';
export const isLang = (v: unknown): v is Lang => v === 'en' || v === 'vi';
export const otherLang = (l: Lang): Lang => (l === 'en' ? 'vi' : 'en');

/** FR-02: the same page in the other language. Paths are `/{lang}/...` with identical slugs. */
export function switchPath(pathname: string, to: Lang): string {
  const rest = pathname.replace(/^\/(en|vi)(?=\/|$)/, '');
  return `/${to}${rest || '/'}`;
}

/** Builds a localized path: href('vi', 'worship') → "/vi/worship/". */
export function href(lang: Lang, ...segments: string[]): string {
  const path = segments.filter(Boolean).join('/');
  return `/${lang}/${path ? `${path}/` : ''}`;
}

/** FR-03 and US-01 AC3: cookie first, then the browser's languages, then English. */
export function preferredLang(cookieValue: string | undefined, acceptLanguage: string | null): Lang {
  if (isLang(cookieValue)) return cookieValue;
  const first = (acceptLanguage ?? '')
    .split(',')
    .map((part) => part.trim().split(';')[0]?.toLowerCase() ?? '')
    .find((tag) => tag.startsWith('vi') || tag.startsWith('en'));
  return first?.startsWith('vi') ? 'vi' : 'en';
}

const en = {
  langName: 'English',
  switchTo: 'Tiếng Việt',
  switchLabel: 'Đọc bằng tiếng Việt',
  skip: 'Skip to main content',
  parishName: 'Our Lady of Vilna Parish',
  parishNameAlt: 'Giáo Xứ Đức Mẹ Vilna',
  communityName: 'Vietnamese Martyrs Catholic Community',
  menu: 'Menu',
  closeMenu: 'Close menu',
  call: 'Call',
  nav: {
    home: 'Home', about: 'About Us', worship: 'Worship', sacraments: 'Sacraments',
    re: 'Religious Education', community: 'Community', news: 'News & Bulletins', contact: 'Contact Us',
  },
  sub: {
    massSchedule: 'Mass schedule', confession: 'Confession', livestream: 'Livestream', intentions: 'Mass intentions',
    baptism: 'Baptism', marriage: 'Marriage', reconciliation: 'Reconciliation',
    ministries: 'Ministries & groups', events: 'Events', gallery: 'Photo gallery',
    announcements: 'Announcements', bulletins: 'Bulletins',
  },
  untranslated: 'Not yet translated',
  lastVerified: 'Last verified',
  unverifiedBanner: 'Preview: this information has not been verified by the parish yet and will not be published until it is.',
  comingSoon: 'This information is being confirmed with the parish. Please call the office in the meantime.',
  home: {
    welcome: 'Welcome',
    nextMass: 'Next Mass',
    noUpcomingMass: 'Please see the full schedule or call the office.',
    fullSchedule: 'Full Mass schedule',
    scheduleChanges: 'Schedule changes',
    pinned: 'Important news',
    latestBulletin: 'This week’s bulletin',
    readBulletin: 'Read the bulletin',
    noBulletin: 'No bulletin has been posted yet.',
    upcomingEvents: 'Upcoming events',
    allEvents: 'All events',
    noEvents: 'No upcoming events right now.',
    watchOnline: 'Watch Mass online',
    newHere: 'New here?',
    newHereText: 'Everyone is welcome. Here is how to find us and when to come.',
    directions: 'Get directions',
    allNews: 'All announcements',
  },
  lang: { vi: 'Vietnamese', en: 'English', bilingual: 'Bilingual' },
  days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  worship: {
    title: 'Worship', massTitle: 'Mass schedule', confessionTitle: 'Confession', holidayTitle: 'Holy days and holidays',
    holidayText: 'Holiday and holy-day Mass times are announced in the bulletin and on this site before each feast.',
    intentionsTitle: 'Mass intentions',
    language: 'Language', time: 'Time', day: 'Day',
  },
  livestream: {
    title: 'Livestream', intro: 'Mass is streamed on the parish Facebook page.', watch: 'Watch on Facebook',
    none: 'The livestream link will appear here. In the meantime, visit the parish Facebook page.',
    opensFacebook: 'Opens Facebook in a new tab',
  },
  sacraments: { title: 'Sacraments', requirements: 'Requirements', steps: 'How to begin', contact: 'Who to contact', notYet: 'Details for this sacrament are being confirmed with the parish. Please call the office.' },
  re: {
    title: 'Religious Education', program: 'About the program', schedule: 'Class schedule', ages: 'Ages and grades',
    fees: 'Fees', register: 'How to register', form: 'Registration form (PDF, to print)',
    paperOnly: 'Registration is done on paper at the parish. Print the form, fill it in, and bring it to the parish office. This website does not collect any information about children.',
  },
  community: { title: 'Community', ministries: 'Ministries and groups', contactPerson: 'Contact' },
  events: {
    title: 'Events', upcoming: 'Upcoming events', past: 'Past events', when: 'When', where: 'Where',
    addToCalendar: 'Add to my calendar', openMap: 'Open in maps', back: 'All events', none: 'No upcoming events right now.',
  },
  gallery: { title: 'Photo gallery', photos: 'photos', none: 'No albums yet.', back: 'All albums', prev: 'Previous photo', next: 'Next photo', close: 'Close', of: 'of' },
  news: { title: 'News & Bulletins', announcements: 'Announcements', none: 'No announcements right now.', back: 'All announcements', posted: 'Posted', scheduleChange: 'Schedule change' },
  bulletins: { title: 'Bulletins', latest: 'Latest Liên Kết bulletin', archive: 'Bulletin archive', none: 'No bulletins yet.', pdf: 'PDF' },
  about: { title: 'About Us', who: 'Who we are', mission: 'Our mission', missionOriginal: 'Original Vietnamese text (1997)', history: 'Parish history', leadership: 'Pastor and leadership' },
  contact: {
    title: 'Contact Us', address: 'Address', phone: 'Phone', email: 'Email', hours: 'Office hours',
    directions: 'Get directions', facebook: 'Facebook page', diocese: 'Diocese of Worcester',
  },
  footer: { privacy: 'Privacy', privacyText: 'This website does not use tracking cookies. It remembers your language choice on this device only.', staff: 'Staff sign-in' },
  notFound: { title: 'Page not found', text: 'We couldn’t find that page.', home: 'Go to the homepage' },
};

type Dict = typeof en;

const vi: Dict = {
  langName: 'Tiếng Việt',
  switchTo: 'English',
  switchLabel: 'Read in English',
  skip: 'Chuyển đến nội dung chính',
  parishName: 'Giáo Xứ Đức Mẹ Vilna',
  parishNameAlt: 'Our Lady of Vilna Parish',
  communityName: 'Cộng Đoàn Công Giáo Các Thánh Tử Đạo Việt Nam',
  menu: 'Danh mục',
  closeMenu: 'Đóng danh mục',
  call: 'Gọi',
  nav: {
    home: 'Trang Chủ', about: 'Giới Thiệu', worship: 'Thánh Lễ', sacraments: 'Bí Tích',
    re: 'Giáo Lý', community: 'Cộng Đoàn', news: 'Tin Tức', contact: 'Liên Lạc',
  },
  sub: {
    massSchedule: 'Giờ Lễ', confession: 'Giải Tội', livestream: 'Trực tuyến', intentions: 'Xin lễ',
    baptism: 'Rửa Tội', marriage: 'Hôn Phối', reconciliation: 'Hòa Giải',
    ministries: 'Hội đoàn & ban ngành', events: 'Sinh hoạt', gallery: 'Hình ảnh',
    announcements: 'Thông báo', bulletins: 'Bản tin',
  },
  untranslated: 'Chưa được dịch',
  lastVerified: 'Xác nhận lần cuối',
  unverifiedBanner: 'Bản xem trước: thông tin này chưa được giáo xứ xác nhận và sẽ không được đăng cho đến khi được xác nhận.',
  comingSoon: 'Thông tin này đang được giáo xứ xác nhận. Xin vui lòng gọi văn phòng giáo xứ.',
  home: {
    welcome: 'Kính chào quý vị',
    nextMass: 'Thánh lễ kế tiếp',
    noUpcomingMass: 'Xin xem lịch lễ hoặc gọi văn phòng giáo xứ.',
    fullSchedule: 'Xem tất cả giờ lễ',
    scheduleChanges: 'Thay đổi giờ lễ',
    pinned: 'Tin quan trọng',
    latestBulletin: 'Bản tin tuần này',
    readBulletin: 'Đọc bản tin',
    noBulletin: 'Chưa có bản tin.',
    upcomingEvents: 'Sinh hoạt sắp tới',
    allEvents: 'Tất cả sinh hoạt',
    noEvents: 'Hiện chưa có sinh hoạt sắp tới.',
    watchOnline: 'Xem thánh lễ trực tuyến',
    newHere: 'Lần đầu đến với giáo xứ?',
    newHereText: 'Xin chào mừng mọi người. Đây là cách tìm đến giáo xứ và giờ lễ.',
    directions: 'Chỉ đường',
    allNews: 'Tất cả thông báo',
  },
  lang: { vi: 'Tiếng Việt', en: 'Tiếng Anh', bilingual: 'Song ngữ' },
  days: ['Chúa Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
  worship: {
    title: 'Thánh Lễ', massTitle: 'Giờ Lễ', confessionTitle: 'Giải Tội', holidayTitle: 'Lễ trọng và ngày lễ',
    holidayText: 'Giờ lễ trọng và ngày lễ được thông báo trong bản tin và trên trang này trước mỗi dịp lễ.',
    intentionsTitle: 'Xin lễ',
    language: 'Ngôn ngữ', time: 'Giờ', day: 'Ngày',
  },
  livestream: {
    title: 'Thánh lễ trực tuyến', intro: 'Thánh lễ được phát trực tuyến trên trang Facebook của giáo xứ.', watch: 'Xem trên Facebook',
    none: 'Đường dẫn trực tuyến sẽ được đăng tại đây. Trong lúc chờ, xin vào trang Facebook của giáo xứ.',
    opensFacebook: 'Mở Facebook trong thẻ mới',
  },
  sacraments: { title: 'Bí Tích', requirements: 'Điều kiện', steps: 'Cách bắt đầu', contact: 'Liên lạc', notYet: 'Chi tiết về bí tích này đang được giáo xứ xác nhận. Xin vui lòng gọi văn phòng giáo xứ.' },
  re: {
    title: 'Giáo Lý', program: 'Về chương trình', schedule: 'Lịch học', ages: 'Độ tuổi và lớp',
    fees: 'Học phí', register: 'Cách ghi danh', form: 'Phiếu ghi danh (PDF, để in)',
    paperOnly: 'Việc ghi danh được thực hiện bằng giấy tại giáo xứ. Xin in phiếu, điền vào và mang đến văn phòng giáo xứ. Trang mạng này không thu nhận bất cứ thông tin nào về các em.',
  },
  community: { title: 'Cộng Đoàn', ministries: 'Hội đoàn và ban ngành', contactPerson: 'Liên lạc' },
  events: {
    title: 'Sinh hoạt', upcoming: 'Sinh hoạt sắp tới', past: 'Sinh hoạt đã qua', when: 'Thời gian', where: 'Địa điểm',
    addToCalendar: 'Thêm vào lịch', openMap: 'Mở bản đồ', back: 'Tất cả sinh hoạt', none: 'Hiện chưa có sinh hoạt sắp tới.',
  },
  gallery: { title: 'Hình ảnh', photos: 'hình', none: 'Chưa có album.', back: 'Tất cả album', prev: 'Hình trước', next: 'Hình sau', close: 'Đóng', of: '/' },
  news: { title: 'Tin Tức', announcements: 'Thông báo', none: 'Hiện chưa có thông báo.', back: 'Tất cả thông báo', posted: 'Đăng ngày', scheduleChange: 'Thay đổi giờ lễ' },
  bulletins: { title: 'Bản tin', latest: 'Bản tin Liên Kết mới nhất', archive: 'Các bản tin trước', none: 'Chưa có bản tin.', pdf: 'PDF' },
  about: { title: 'Giới Thiệu', who: 'Chúng tôi là ai', mission: 'Tôn chỉ', missionOriginal: 'Nguyên văn tiếng Việt (1997)', history: 'Lịch sử giáo xứ', leadership: 'Cha xứ và ban điều hành' },
  contact: {
    title: 'Liên Lạc', address: 'Địa chỉ', phone: 'Điện thoại', email: 'Email', hours: 'Giờ văn phòng',
    directions: 'Chỉ đường', facebook: 'Trang Facebook', diocese: 'Giáo phận Worcester',
  },
  footer: { privacy: 'Quyền riêng tư', privacyText: 'Trang mạng này không dùng cookie theo dõi. Trang chỉ ghi nhớ ngôn ngữ quý vị chọn trên thiết bị này.', staff: 'Nhân viên đăng nhập' },
  notFound: { title: 'Không tìm thấy trang', text: 'Chúng tôi không tìm thấy trang này.', home: 'Về trang chủ' },
};

export const dict: Record<Lang, Dict> = { en, vi };
export const t = (lang: Lang) => dict[lang];

/** Dates and times shown to visitors, always in parish time (BR-04). */
export function formatDate(d: Date, lang: Lang, opts: Intl.DateTimeFormatOptions = { dateStyle: 'full' }) {
  return new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-US', { timeZone: 'America/New_York', ...opts }).format(d);
}
export function formatTime(d: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }).format(d);
}
/** "09:30" → "9:30 AM" / "09:30" */
export function formatClock(hhmm: string, lang: Lang) {
  const [h, m] = hhmm.split(':').map(Number) as [number, number];
  if (lang === 'vi') return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  const ampm = h < 12 ? 'AM' : 'PM';
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${ampm}`;
}
