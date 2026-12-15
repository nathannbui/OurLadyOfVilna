import type { Lang } from './i18n';
/** The three page photographs from the design, with alt text in both languages. */
const alt = {
  street: { en: 'Our Lady of Vilna on Sterling Street', vi: 'Nhà thờ Đức Mẹ Vilna trên đường Sterling' },
  entrance: { en: 'The entrance to Our Lady of Vilna', vi: 'Lối vào nhà thờ Đức Mẹ Vilna' },
  garden: { en: 'Mary in the parish garden', vi: 'Tượng Đức Mẹ trong vườn giáo xứ' },
};
export const pagePhoto = (which: keyof typeof alt, lang: Lang) => ({ src: `/images/page-${which === 'street' ? 'sterling-street' : which}.webp`, alt: alt[which][lang] });
