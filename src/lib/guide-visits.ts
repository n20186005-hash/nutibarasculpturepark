import type { GuideLocale } from './city-guides';
import experiences from './guide-experiences.json';
import details from './guide-visit-details.json';
type VisitText = {access?: string; route?: string[]};
type Visit = {location: string; es?: VisitText; en?: VisitText; zh?: VisitText};

export const visitDetails: Record<string, Visit> = details;

type Experience = {background: string; advice?: string; photo?: string; faq?: string[]};
export const guideExperiences: Partial<Record<string, Record<GuideLocale, Experience> & {related: string}>> = experiences;

export const visitLabels = {
  es: {
    explore: 'Explora el lugar', visitLength: 'Tiempo recomendado',
    minutes: 'minutos', venueType: 'Tipo de visita', reference: 'Referencia para llegar',
    hours: 'Horarios y acceso', admission: 'Entradas y precios', lodging: 'Dónde alojarse',
    tips: 'Antes de ir', directions: 'Dirección y mapa', timeQuestion: '¿Cuánto tiempo conviene reservar?',
    ticketQuestion: '¿Cómo se organiza la entrada?', planQuestion: '¿Qué conviene preparar antes de salir?',
    about: (title: string) => `Sobre ${title}`, advice: 'Consejos para la visita', photography: 'Dónde hacer fotos',
    nearbyQuestion: '¿Con qué otra visita puedo combinar este lugar?',
    photoInfo: 'Información y fotografía del lugar', facts: 'Información práctica', location: 'Ubicación', official: 'Información del lugar',
    visitInfo: 'Consultar la ficha del lugar', schedule: 'Horario y entradas',
    transport: 'Cómo llegar', reviews: 'Opiniones de visitantes', reviewsLink: 'Ver valoraciones y opiniones en Google Maps',
    whereQuestion: '¿Dónde queda?', scheduleQuestion: '¿Dónde consulto los horarios y las entradas?',
    publicInfo: 'Consulta la ficha del lugar antes de organizar tu visita. Las salas y los eventos tienen su propio acceso.',
  },
  en: {
    explore: 'Explore the site', visitLength: 'Suggested visit length',
    minutes: 'minutes', venueType: 'Visit type', reference: 'Arrival landmark or stop',
    hours: 'Hours and access', admission: 'Admission and prices', lodging: 'Where to stay',
    tips: 'Before you go', directions: 'Address and map', timeQuestion: 'How much time should I allow?',
    ticketQuestion: 'How does admission work?', planQuestion: 'What should I plan before leaving?',
    about: (title: string) => `About ${title}`, advice: 'Planning your visit', photography: 'Where to take photos',
    nearbyQuestion: 'What can I pair with this visit?',
    photoInfo: 'Attraction information and photograph', facts: 'Visitor information', location: 'Location', official: 'Visitor information',
    visitInfo: 'Check the attraction listing', schedule: 'Opening hours and admission',
    transport: 'Getting there', reviews: 'Visitor reviews', reviewsLink: 'View ratings and reviews on Google Maps',
    whereQuestion: 'Where is it?', scheduleQuestion: 'Where can I check opening hours and admission?',
    publicInfo: 'Check the attraction listing before planning your visit. Indoor venues and events have their own entry arrangements.',
  },
  zh: {
    explore: '初到景点', visitLength: '建议预留',
    minutes: '分钟', venueType: '参观类型', reference: '到达参考站点或地标',
    hours: '开放时间与入场', admission: '门票价格', lodging: '住宿建议',
    tips: '游览须知', directions: '地址与地图', timeQuestion: '建议预留多长时间？',
    ticketQuestion: '入场或购票怎么安排？', planQuestion: '出发前最值得先安排什么？',
    about: (title: string) => `关于${title}`, advice: '游览建议', photography: '拍照机位',
    nearbyQuestion: '同一天可以搭配去哪一处？',
    photoInfo: '景点信息与实景照片', facts: '基础信息', location: '地点', official: '参观信息',
    visitInfo: '查看景点参观信息', schedule: '开放时间与门票',
    transport: '交通方式', reviews: '游客评价', reviewsLink: '在 Google 地图查看评分与评价',
    whereQuestion: '景点在哪里？', scheduleQuestion: '去哪里查开放时间与票价？',
    publicInfo: '出发前查看景点参观信息。室内场馆与活动按各自的入场安排开放。',
  },
};
