import type { Lang } from './i18n';
/**
 * The page photographs, with alt text in both languages: three from the design (Wikimedia Commons) and two of
 * parish life (procession, lion dance), used with permission.
 */
const photos = {
  street: { file: 'page-sterling-street', en: 'Our Lady of Vilna on Sterling Street', vi: 'Nhà thờ Đức Mẹ Vilna trên đường Sterling' },
  entrance: { file: 'page-entrance', en: 'The entrance to Our Lady of Vilna', vi: 'Lối vào nhà thờ Đức Mẹ Vilna' },
  garden: { file: 'page-garden', en: 'Mary in the parish garden', vi: 'Tượng Đức Mẹ trong vườn giáo xứ' },
  procession: { file: 'page-procession', en: 'Altar servers carrying the cross and candles in procession', vi: 'Các em giúp lễ cầm thánh giá và nến trong cuộc rước' },
  lionDance: { file: 'page-lion-dance', en: 'Lion dancers in the church', vi: 'Múa lân trong nhà thờ' },
};
export const pagePhoto = (which: keyof typeof photos, lang: Lang) => ({ src: `/images/${photos[which].file}.webp`, alt: photos[which][lang] });
