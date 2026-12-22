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
/**
 * D-26: every page has one address in both languages ("/mass-times/"). The language switch links to the same
 * address under /en/ or /vi/; the middleware remembers that choice and redirects back to the plain address.
 */
export function switchPath(pathname: string, to: Lang): string {
  const rest = pathname.replace(/^\/(en|vi)(?=\/|$)/, '');
  return `/${to}${rest || '/'}`;
}

/** Builds a page path: href(lang, 'mass-times') → "/mass-times/". The language is kept for call sites' clarity. */
export function href(_lang: Lang, ...segments: string[]): string {
  const path = segments.filter(Boolean).join('/');
  return `/${path ? `${path}/` : ''}`;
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

// Strings marked "design" come from the Figma file; the rest are drafts for the bilingual reviewer.
const en = {
  langName: 'English',
  switchTo: 'Tiếng Việt',
  switchLabel: 'Đọc bằng tiếng Việt',
  skip: 'Skip to main content',
  parishName: 'Our Lady of Vilna Parish',
  parishNameAlt: 'Giáo Xứ Đức Mẹ Vilna',
  brandName: 'Our Lady of Vilna',
  brandSub: 'Parish',
  communityName: 'Vietnamese Martyrs Catholic Community',
  menu: 'Menu',
  closeMenu: 'Close',
  home: 'Home',
  nav: {
    ourParish: 'Our parish', massTimes: 'Mass times', parishLife: 'Parish life', prayerCards: 'Prayer cards', contact: 'Contact',
    ourParishAll: 'About the parish', parishLifeAll: 'All of parish life',
  },
  sub: {
    history: 'Our history', mission: 'Our mission', bulletin: 'Liên Kết bulletin', faithFormation: 'Faith formation',
    parishGroups: 'Parish groups', newsEvents: 'News & events', gallery: 'Photo gallery', livestream: 'Livestream',
    sacraments: 'Sacraments',
  },
  untranslated: 'Not yet translated',
  auto: { note: 'Translated automatically from Vietnamese.', tag: 'Auto-translated' },
  lastVerified: 'Last verified',
  unverifiedBanner: 'Preview: this information has not been verified by the parish yet and will not be published until it is.',
  comingSoon: 'This information is being confirmed with the parish. Please check the parish directory in the meantime.',
  welcome: {
    place: 'Worcester, Massachusetts',
    intro: 'Home of the Vietnamese Martyrs Catholic Community in Worcester.',
    viewMassTimes: 'Mass times',
    directions: 'Get directions',
    illustration: 'An illustration of Our Lady of Vilna on Sterling Street',
  },
  band: {
    title: 'Mass schedule', details: 'Mass & confession details', next: 'Next Mass', changes: 'Schedule change',
    weekdays: 'Weekdays', noMassShort: 'No Mass', today: 'Today',
    holy: 'Holy days', obligation: 'Days of obligation',
    saturdayVigil: 'Saturday vigil', comingSoon: 'Mass times are being confirmed with the parish.',
  },
  news: {
    label: 'This week', title: 'News & events', thisWeek: 'This week at the parish',
    bulletinOf: (date: string) => `Liên Kết for ${date}`, openBulletin: 'Open the bulletin', earlier: 'Earlier bulletins',
    nothingYet: 'Nothing has been posted for this week yet.', announcements: 'Announcements', none: 'No announcements right now.',
    back: 'News & events', posted: 'Posted', scheduleChange: 'Schedule change', allNews: 'All news & events',
    upcoming: 'Upcoming events', past: 'Past events', noEvents: 'No upcoming events right now.',
    latestBulletin: 'This week’s bulletin', readBulletin: 'Read the bulletin', watchOnline: 'Watch Mass online',
  },
  life: {
    label: 'Our community', title: 'Parish life', groupsTitle: 'Join a parish group', faithTitle: 'Preparing for the sacraments',
    intro: 'Read the Liên Kết bulletin, find out about sacrament preparation, or get involved in a parish group.',
    bulletinText: 'Our parish bulletin takes its name from the Vietnamese word for connection. Read the pledge our community made in Worcester on February 16, 1997.',
    readPledge: 'Read the community pledge',
    faithText: 'Preparing a child for First Communion or Confirmation? Contact the parish office for class times, registration dates and the documents your family will need.',
    findOffice: 'Find the parish office',
    groupsText: 'If you’d like to sing at Mass, help a neighbor or meet other families, tell the parish office what interests you and which Mass you attend.',
    contactParish: 'Contact the parish',
    celebrateTitle: 'Celebrating together', celebrateText: 'Lion dances, songs and áo dài: see photographs from the parish’s 100th anniversary in October 2025.',
    seePhotos: 'See the celebration', call: 'Call the parish office', write: 'Email the parish office',
    gardenAlt: 'Statue of Mary in the parish garden',
  },
  prayer: {
    label: 'Prayer cards', title: 'Prayer cards', previous: 'Previous prayer', next: 'Next prayer',
    pause: 'Pause', play: 'Play', sound: 'Sound', of: 'of', choose: 'Choose a prayer card',
    topics: 'Find a prayer', all: 'All prayers',
  },
  history: {
    label: 'Our history', title: 'A century on\nSterling Street', readStory: 'Read the centennial story in the Catholic Free Press',
    dates: 'Dates in the parish’s history',
    photoAlt: 'The church seen from Sterling Street',
  },
  ourParish: { intro: 'Our Lady of Vilna is home to the Vietnamese Martyrs Catholic Community in Worcester, Massachusetts. We celebrate Mass in English and Vietnamese.' },
  mission: {
    title: 'Our mission', caption: 'The pledge of the Vietnamese Martyrs Catholic Community, Worcester, February 16, 1997',
    originalNote: 'The pledge was written in Vietnamese. The original is printed beside this translation.', original: 'The Vietnamese original', translation: 'In English', firstLine: 'From the community’s pledge',
  },
  massTimes: {
    title: 'Mass times', weekend: 'Weekend Mass', weekday: 'Weekday Mass', confession: 'Confession', intentions: 'Mass intentions', holyDays: 'Holy days of obligation', to: 'to', devotions: 'Devotions',
    note: 'For weekday Mass, confession, holy days and changes to the weekend schedule, please check with the parish before visiting.',
    lede: 'Every weekend in Vietnamese and English.', notListed: 'Weekday Mass, confession and holy days are not listed here yet. The parish office can tell you the current times.',
    where: 'Where', entranceCaption: 'The main doors of the church.', online: 'Watching from home',
  },
  livestream: {
    title: 'Livestream', intro: 'Mass is streamed on the parish Facebook page.', watch: 'Watch on Facebook',
    none: 'The livestream link will appear here. In the meantime, visit the parish Facebook page.',
    opensFacebook: 'opens Facebook in a new tab',
    liveNow: 'Live now', liveTitle: 'Mass is live', liveFrom: 'Live from Our Lady of Vilna',
    liveIntro: 'Join us from home. The video starts muted: tap it to turn on the sound.',
    liveIntroLink: 'Join us from home on the parish Facebook page.',
    started: 'Started at', player: 'Live video from Our Lady of Vilna, on Facebook', mass: 'Mass',
    open: 'Livestream page',
  },
  sacraments: { title: 'Sacraments', requirements: 'Requirements', steps: 'How to begin', contact: 'Who to contact' },
  re: {
    schedule: 'Class schedule', ages: 'Ages and grades', fees: 'Fees', register: 'How to register', form: 'Registration form (PDF, to print)',
    paperOnly: 'This website does not collect any information about children.',
  },
  groups: { contactPerson: 'Contact' },
  events: { when: 'When', where: 'Where', addToCalendar: 'Add to my calendar', openMap: 'Open in maps' },
  gallery: { title: 'Photo gallery', photos: 'photos', none: 'No albums yet.', prev: 'Previous photo', next: 'Next photo', close: 'Close', of: 'of' },
  bulletins: { archive: 'Bulletin archive', latest: 'Latest bulletin', none: 'No bulletins have been posted yet.', pdf: 'PDF' },
  contact: {
    title: 'Contact', visit: 'Visit us', office: 'Parish office', phone: 'Phone', fax: 'Fax', email: 'Email', hours: 'Office hours',
    officeText: 'The parish office’s phone number and hours are kept up to date in the Diocese of Worcester’s parish directory.',
    lede: 'How to find the church and reach the parish office.', streetCaption: 'Our Lady of Vilna seen from Sterling Street.',
    altarAlt: 'A priest celebrating Mass at the altar of Our Lady of Vilna', altarCaption: 'Mass at the altar of Our Lady of Vilna.',
    directory: 'Parish directory', directions: 'Get directions', facebook: 'Facebook page',
    rectory: 'Rectory', clergy: 'Clergy',
  },
  footer: {
    diocese: 'Diocese of Worcester', visit: 'Visit us', contact: 'Contact', directory: 'Parish directory', office: 'Parish office phone and hours', staff: 'Staff sign-in',
    top: 'Back to top', privacy: 'This website uses no tracking cookies. It remembers your language choice on this device only.',
  },
  credits: {
    title: 'Photo credits', author: 'Photographs by Farragutful, via Wikimedia Commons',
    text: 'The church and garden photographs were cropped and color adjusted. The AI-assisted etching adapts the Sterling Street photograph, changing the landscaping and omitting the foreground statue and flagpole.',
    parish: 'Photographs of the 100th anniversary and of parish life are used with permission.',
    license: 'CC BY-SA 4.0', street: 'Sterling Street', entrance: 'Church entrance', garden: 'Parish garden', fan: 'Construct Design',
  },
  lang: { vi: 'Vietnamese', en: 'English', bilingual: 'Bilingual' },
  days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  am: 'AM', pm: 'PM',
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
  brandName: 'Đức Mẹ Vilna',
  brandSub: 'Giáo xứ',
  communityName: 'Cộng đoàn Các Thánh Tử Đạo Việt Nam',
  menu: 'Danh mục',
  closeMenu: 'Đóng',
  home: 'Trang chủ',
  nav: {
    ourParish: 'Giáo xứ', massTimes: 'Giờ lễ', parishLife: 'Sinh hoạt', prayerCards: 'Thẻ cầu nguyện', contact: 'Liên hệ',
    ourParishAll: 'Về giáo xứ', parishLifeAll: 'Tất cả sinh hoạt',
  },
  sub: {
    history: 'Lịch sử giáo xứ', mission: 'Tôn chỉ', bulletin: 'Bản tin Liên Kết', faithFormation: 'Giáo lý',
    parishGroups: 'Các hội đoàn', newsEvents: 'Tin tức & sinh hoạt', gallery: 'Hình ảnh', livestream: 'Thánh lễ trực tuyến',
    sacraments: 'Bí tích',
  },
  untranslated: 'Chưa được dịch',
  auto: { note: 'Được dịch tự động từ tiếng Anh.', tag: 'Dịch tự động' },
  lastVerified: 'Xác nhận lần cuối',
  unverifiedBanner: 'Bản xem trước: thông tin này chưa được giáo xứ xác nhận và sẽ không được đăng cho đến khi được xác nhận.',
  comingSoon: 'Thông tin này đang được giáo xứ xác nhận. Trong lúc chờ, xin xem danh bạ giáo xứ.',
  welcome: {
    place: 'Worcester, Massachusetts',
    intro: 'Mái nhà của Cộng đoàn Các Thánh Tử Đạo Việt Nam tại Worcester.',
    viewMassTimes: 'Giờ lễ',
    directions: 'Chỉ đường',
    illustration: 'Tranh minh họa nhà thờ Đức Mẹ Vilna trên đường Sterling',
  },
  band: {
    title: 'Lịch Thánh lễ', details: 'Chi tiết giờ lễ và giải tội', next: 'Thánh lễ kế tiếp', changes: 'Thay đổi giờ lễ',
    weekdays: 'Ngày thường', noMassShort: 'Không có lễ', today: 'Hôm nay',
    holy: 'Ngày lễ', obligation: 'Lễ buộc',
    saturdayVigil: 'Lễ vọng thứ Bảy', comingSoon: 'Giờ lễ đang được giáo xứ xác nhận.',
  },
  news: {
    label: 'Tuần này', title: 'Tin tức & sinh hoạt', thisWeek: 'Tuần này tại giáo xứ',
    bulletinOf: (date: string) => `Liên Kết ngày ${date}`, openBulletin: 'Mở bản tin', earlier: 'Các bản tin trước',
    nothingYet: 'Tuần này chưa có thông báo nào.', announcements: 'Thông báo', none: 'Hiện chưa có thông báo.',
    back: 'Tin tức & sinh hoạt', posted: 'Đăng ngày', scheduleChange: 'Thay đổi giờ lễ', allNews: 'Tất cả tin tức & sinh hoạt',
    upcoming: 'Sinh hoạt sắp tới', past: 'Sinh hoạt đã qua', noEvents: 'Hiện chưa có sinh hoạt sắp tới.',
    latestBulletin: 'Bản tin tuần này', readBulletin: 'Đọc bản tin', watchOnline: 'Xem thánh lễ trực tuyến',
  },
  life: {
    label: 'Cộng đoàn', title: 'Đời sống giáo xứ', groupsTitle: 'Tham gia hội đoàn', faithTitle: 'Chuẩn bị lãnh nhận bí tích',
    intro: 'Tìm hiểu về bản tin Liên Kết, các lớp giáo lý chuẩn bị lãnh nhận bí tích và các hội đoàn trong giáo xứ.',
    bulletinText: 'Bản tin Liên Kết lưu giữ lời cam kết của Cộng đoàn Các Thánh Tử Đạo Việt Nam tại Worcester ngày 16 tháng 2 năm 1997.',
    readPledge: 'Đọc tôn chỉ',
    faithText: 'Nếu gia đình đang chuẩn bị cho con rước lễ lần đầu hoặc lãnh nhận bí tích Thêm Sức, xin liên hệ văn phòng giáo xứ để biết giờ học, ngày ghi danh và giấy tờ cần thiết.',
    findOffice: 'Tìm văn phòng giáo xứ',
    groupsText: 'Nếu quý vị muốn hát lễ, giúp đỡ người lân cận hay làm quen với các gia đình khác, xin cho văn phòng giáo xứ biết nguyện vọng và giờ lễ quý vị thường tham dự.',
    contactParish: 'Liên hệ giáo xứ',
    celebrateTitle: 'Cùng nhau mừng lễ', celebrateText: 'Múa lân, ca hát và tà áo dài: xem hình ảnh mừng 100 năm thành lập giáo xứ, tháng 10 năm 2025.',
    seePhotos: 'Xem hình ngày lễ', call: 'Gọi văn phòng giáo xứ', write: 'Gửi email cho văn phòng giáo xứ',
    gardenAlt: 'Tượng Đức Mẹ trong vườn giáo xứ',
  },
  prayer: {
    label: 'Phút cầu nguyện', title: 'Thẻ cầu nguyện', previous: 'Lời cầu nguyện trước', next: 'Lời cầu nguyện sau',
    pause: 'Tạm dừng', play: 'Tiếp tục', sound: 'Âm thanh', of: '/', choose: 'Chọn một thẻ cầu nguyện',
    topics: 'Tìm lời cầu nguyện', all: 'Tất cả',
  },
  history: {
    label: 'Lịch sử giáo xứ', title: 'Một thế kỷ trên\nđường Sterling', readStory: 'Đọc bài viết kỷ niệm 100 năm trên Catholic Free Press',
    dates: 'Những mốc thời gian của giáo xứ',
    photoAlt: 'Nhà thờ nhìn từ đường Sterling',
  },
  ourParish: { intro: 'Giáo Xứ Đức Mẹ Vilna là mái nhà của Cộng đoàn Các Thánh Tử Đạo Việt Nam tại Worcester, Massachusetts. Giáo xứ cử hành Thánh lễ bằng tiếng Anh và tiếng Việt.' },
  mission: {
    title: 'Tôn chỉ', caption: 'Tôn chỉ của Cộng đoàn Các Thánh Tử Đạo Việt Nam, Worcester, ngày 16 tháng 2 năm 1997',
    originalNote: '', original: 'Nguyên bản tiếng Việt', translation: 'Bản tiếng Anh', firstLine: 'Trích tôn chỉ của cộng đoàn',
  },
  massTimes: {
    title: 'Giờ lễ', weekend: 'Lễ cuối tuần', weekday: 'Lễ ngày thường', confession: 'Giải tội', intentions: 'Xin lễ', holyDays: 'Lễ buộc', to: 'đến', devotions: 'Lòng sùng kính',
    note: 'Xin liên hệ giáo xứ trước khi đến để xác nhận giờ lễ ngày thường, giờ giải tội, lễ trọng và những thay đổi vào cuối tuần.',
    lede: 'Mỗi cuối tuần bằng tiếng Việt và tiếng Anh.', notListed: 'Giờ lễ ngày thường, giờ giải tội và lễ trọng chưa được đăng ở đây. Văn phòng giáo xứ sẽ cho quý vị biết giờ hiện tại.',
    where: 'Địa điểm', entranceCaption: 'Cửa chính nhà thờ.', online: 'Tham dự tại nhà',
  },
  livestream: {
    title: 'Thánh lễ trực tuyến', intro: 'Thánh lễ được phát trực tuyến trên trang Facebook của giáo xứ.', watch: 'Xem trên Facebook',
    none: 'Đường dẫn trực tuyến sẽ được đăng tại đây. Trong lúc chờ, xin vào trang Facebook của giáo xứ.',
    opensFacebook: 'mở Facebook trong thẻ mới',
    liveNow: 'Đang trực tiếp', liveTitle: 'Thánh lễ đang được truyền trực tiếp', liveFrom: 'Trực tiếp từ Giáo xứ Đức Mẹ Vilna',
    liveIntro: 'Mời quý vị cùng tham dự từ nhà. Video bắt đầu không có tiếng: chạm vào video để mở tiếng.',
    liveIntroLink: 'Mời quý vị cùng tham dự từ nhà trên trang Facebook của giáo xứ.',
    started: 'Bắt đầu lúc', player: 'Video trực tiếp từ Giáo xứ Đức Mẹ Vilna, trên Facebook', mass: 'Thánh lễ',
    open: 'Trang Thánh lễ trực tuyến',
  },
  sacraments: { title: 'Bí tích', requirements: 'Điều kiện', steps: 'Cách bắt đầu', contact: 'Liên lạc' },
  re: {
    schedule: 'Lịch học', ages: 'Độ tuổi và lớp', fees: 'Học phí', register: 'Cách ghi danh', form: 'Phiếu ghi danh (PDF, để in)',
    paperOnly: 'Trang mạng này không thu nhận bất cứ thông tin nào về các em.',
  },
  groups: { contactPerson: 'Liên lạc' },
  events: { when: 'Thời gian', where: 'Địa điểm', addToCalendar: 'Thêm vào lịch', openMap: 'Mở bản đồ' },
  gallery: { title: 'Hình ảnh', photos: 'hình', none: 'Chưa có album.', prev: 'Hình trước', next: 'Hình sau', close: 'Đóng', of: '/' },
  bulletins: { archive: 'Các bản tin trước', latest: 'Bản tin mới nhất', none: 'Chưa có bản tin.', pdf: 'PDF' },
  contact: {
    title: 'Liên hệ', visit: 'Địa chỉ', office: 'Văn phòng giáo xứ', phone: 'Điện thoại', fax: 'Fax', email: 'Email', hours: 'Giờ văn phòng',
    officeText: 'Số điện thoại và giờ làm việc của văn phòng giáo xứ được cập nhật trong danh bạ giáo xứ của Giáo phận Worcester.',
    lede: 'Cách tìm đến nhà thờ và liên lạc văn phòng giáo xứ.', streetCaption: 'Nhà thờ Đức Mẹ Vilna nhìn từ đường Sterling.',
    altarAlt: 'Linh mục cử hành Thánh lễ tại bàn thờ nhà thờ Đức Mẹ Vilna', altarCaption: 'Thánh lễ tại bàn thờ nhà thờ Đức Mẹ Vilna.',
    directory: 'Danh bạ giáo xứ', directions: 'Chỉ đường', facebook: 'Trang Facebook',
    rectory: 'Nhà xứ', clergy: 'Linh mục',
  },
  footer: {
    diocese: 'Giáo phận Worcester', visit: 'Địa chỉ', contact: 'Liên hệ', directory: 'Danh bạ giáo xứ', office: 'Điện thoại và giờ văn phòng giáo xứ', staff: 'Đăng nhập cho nhân viên',
    top: 'Về đầu trang', privacy: 'Trang mạng này không dùng cookie theo dõi. Trang chỉ ghi nhớ ngôn ngữ quý vị chọn trên thiết bị này.',
  },
  credits: {
    title: 'Nguồn hình ảnh', author: 'Ảnh của Farragutful, trên Wikimedia Commons',
    text: 'Ảnh nhà thờ và khu vườn đã được cắt và chỉnh màu. Tranh minh họa được phỏng theo ảnh đường Sterling với sự hỗ trợ của AI, có thay đổi cảnh quan và lược bỏ bức tượng cùng cột cờ ở tiền cảnh.',
    parish: 'Ảnh mừng 100 năm và ảnh sinh hoạt giáo xứ được sử dụng với sự cho phép.',
    license: 'CC BY-SA 4.0', street: 'Đường Sterling', entrance: 'Lối vào nhà thờ', garden: 'Vườn giáo xứ', fan: 'Construct Design',
  },
  lang: { vi: 'Tiếng Việt', en: 'Tiếng Anh', bilingual: 'Song ngữ' },
  days: ['Chúa Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
  daysShort: ['CN', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
  am: 'sáng', pm: 'chiều',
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
/** Splits "09:30" into the design's clock face and meridiem: { clock: "9:30", period: "AM" } / { "9:30", "sáng" }. */
export function clockParts(hhmm: string, lang: Lang): { clock: string; period: string } {
  const [h, m] = hhmm.split(':').map(Number) as [number, number];
  const d = dict[lang];
  return { clock: `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}`, period: h < 12 ? d.am : d.pm };
}
/** "09:30" → "9:30 AM" / "9:30 sáng" */
export function formatClock(hhmm: string, lang: Lang) {
  const { clock, period } = clockParts(hhmm, lang);
  return `${clock} ${period}`;
}
