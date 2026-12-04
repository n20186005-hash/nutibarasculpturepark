import details from './guide-visit-details.json';
type VisitText = {access: string; route?: string[]};
type Visit = {location: string; es?: VisitText; en?: VisitText; zh?: VisitText};

export const visitDetails: Record<string, Visit> = details;

export const visitLabels = {
  es: {
    photoInfo: 'Información y fotografía del lugar', facts: 'Información práctica', location: 'Ubicación', official: 'Información del lugar',
    visitInfo: 'Consultar la ficha del lugar', schedule: 'Horario y entradas',
    transport: 'Cómo llegar', reviews: 'Opiniones de visitantes', reviewsLink: 'Ver valoraciones y opiniones en Google Maps',
    whereQuestion: '¿Dónde queda?', scheduleQuestion: '¿Dónde consulto los horarios y las entradas?',
    publicInfo: 'Consulta la ficha del lugar antes de organizar tu visita. Las salas y los eventos tienen su propio acceso.',
  },
  en: {
    photoInfo: 'Attraction information and photograph', facts: 'Visitor information', location: 'Location', official: 'Visitor information',
    visitInfo: 'Check the attraction listing', schedule: 'Opening hours and admission',
    transport: 'Getting there', reviews: 'Visitor reviews', reviewsLink: 'View ratings and reviews on Google Maps',
    whereQuestion: 'Where is it?', scheduleQuestion: 'Where can I check opening hours and admission?',
    publicInfo: 'Check the attraction listing before planning your visit. Indoor venues and events have their own entry arrangements.',
  },
  zh: {
    photoInfo: '景点信息与实景照片', facts: '基础信息', location: '地点', official: '参观信息',
    visitInfo: '查看景点参观信息', schedule: '开放时间与门票',
    transport: '交通方式', reviews: '游客评价', reviewsLink: '在 Google 地图查看评分与评价',
    whereQuestion: '景点在哪里？', scheduleQuestion: '去哪里查开放时间与票价？',
    publicInfo: '出发前查看景点参观信息。室内场馆与活动按各自的入场安排开放。',
  },
};
