import type { GuideLocale } from './city-guides';
import experiences from './guide-experiences.json';
import details from './guide-visit-details.json';
type VisitText = {access: string; route?: string[]};
type Visit = {location: string; es?: VisitText; en?: VisitText; zh?: VisitText};

export const visitDetails: Record<string, Visit> = details;

type Experience = {background: string; advice: string; photo: string; faq: string[]};
export const guideExperiences: Partial<Record<string, Record<GuideLocale, Experience> & {related: string}>> = experiences;

export const visitLabels = {
  es: {
    about: (title: string) => `Sobre ${title}`, advice: 'Consejos para la visita', photography: 'Dónde hacer fotos',
    nearbyQuestion: '¿Con qué otra visita puedo combinar este lugar?',
    photoInfo: 'Información y fotografía del lugar', facts: 'Información práctica', location: 'Ubicación', official: 'Información del lugar',
    visitInfo: 'Consultar la ficha del lugar', schedule: 'Horario y entradas',
    transport: 'Cómo llegar', reviews: 'Opiniones de visitantes', reviewsLink: 'Ver valoraciones y opiniones en Google Maps',
    whereQuestion: '¿Dónde queda?', scheduleQuestion: '¿Dónde consulto los horarios y las entradas?',
    publicInfo: 'Consulta la ficha del lugar antes de organizar tu visita. Las salas y los eventos tienen su propio acceso.',
  },
  en: {
    about: (title: string) => `About ${title}`, advice: 'Planning your visit', photography: 'Where to take photos',
    nearbyQuestion: 'What can I pair with this visit?',
    photoInfo: 'Attraction information and photograph', facts: 'Visitor information', location: 'Location', official: 'Visitor information',
    visitInfo: 'Check the attraction listing', schedule: 'Opening hours and admission',
    transport: 'Getting there', reviews: 'Visitor reviews', reviewsLink: 'View ratings and reviews on Google Maps',
    whereQuestion: 'Where is it?', scheduleQuestion: 'Where can I check opening hours and admission?',
    publicInfo: 'Check the attraction listing before planning your visit. Indoor venues and events have their own entry arrangements.',
  },
  zh: {
    about: (title: string) => `关于${title}`, advice: '游览建议', photography: '拍照机位',
    nearbyQuestion: '同一天可以搭配去哪一处？',
    photoInfo: '景点信息与实景照片', facts: '基础信息', location: '地点', official: '参观信息',
    visitInfo: '查看景点参观信息', schedule: '开放时间与门票',
    transport: '交通方式', reviews: '游客评价', reviewsLink: '在 Google 地图查看评分与评价',
    whereQuestion: '景点在哪里？', scheduleQuestion: '去哪里查开放时间与票价？',
    publicInfo: '出发前查看景点参观信息。室内场馆与活动按各自的入场安排开放。',
  },
};
