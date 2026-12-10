import type {GuideLocale} from './city-guides';

type Rating = {
  score: number;
  count: number;
  date: string;
  placeId: string;
};

export const guideRatings: Partial<Record<string, Rating>> = {
  'museo-de-geociencias': {score: 4.8, count: 260, date: '2026-12-10', placeId: 'ChIJpzF4BzwpRI4R_3FVBMmE_S0'},
  'museo-del-agua': {score: 4.6, count: 1779, date: '2026-12-10', placeId: 'ChIJtS8NEqspRI4Rg3tx-l6Ss88'},
  'parques-del-rio': {score: 4.7, count: 33912, date: '2026-12-10', placeId: 'ChIJO_0OFawpRI4Rd3oqEZPjfuA'},
};

export function formatGuideRating(rating: Rating, locale: GuideLocale) {
  const numberLocale = {es: 'es-CO', en: 'en-US', zh: 'zh-CN'}[locale];
  const score = new Intl.NumberFormat(numberLocale, {minimumFractionDigits: 1}).format(rating.score);
  const count = new Intl.NumberFormat(numberLocale).format(rating.count);
  const date = new Intl.DateTimeFormat(numberLocale, {dateStyle: 'medium', timeZone: 'UTC'}).format(new Date(rating.date));
  return {
    summary: {
      es: `${score}/5 (${count} reseñas)`,
      en: `${score}/5 (${count} reviews)`,
      zh: `${score}/5（${count} 条评价）`,
    }[locale],
    source: {
      es: `Google Maps · consulta del ${date}`,
      en: `Google Maps · checked ${date}`,
      zh: `Google 地图 · ${date}查阅`,
    }[locale],
  };
}
