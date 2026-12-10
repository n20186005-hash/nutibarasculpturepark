import type { GuideLocale } from './city-guides';
import practical from './guide-practical.json';

type Localized = Record<GuideLocale, string>;
type Practical = {
  kind: string;
  zone: string;
  duration: string;
  transit: string;
  localizedTransit?: Partial<Localized>;
  tips: Localized;
  photography?: Localized;
  hours?: Localized;
  hoursSource?: string;
  admission?: Localized;
  operator?: string;
};

export const guidePractical: Record<string, Practical> = practical;

export const lodging: Record<string, Localized> = {
  centro: {
    es: 'Para encadenar teatros, plazas y museos del centro, busca alojamiento cerca de una estación de la Línea A y organiza el regreso según termine tu actividad.',
    en: 'For theaters, squares and museums downtown, look for lodging near a Line A station and plan your return around your event’s ending time.',
    zh: '想连续逛老城广场、博物馆和剧院，可以选靠近地铁 A 线车站的住宿；晚上看演出时，把散场后的返程一起安排好。',
  },
  norte: {
    es: 'Si tu plan reúne el Jardín Botánico, el Planetario y los museos del norte, busca alojamiento con acceso directo a la Línea A para llegar a Universidad o a Hospital.',
    en: 'For the Botanical Garden, Planetarium and northern museums, choose lodging with a direct ride on Line A to Universidad or Hospital.',
    zh: '若行程以植物园、天文馆及城北博物馆为主，可选方便搭地铁 A 线的住宿，去 Universidad 或 Hospital 站不用额外换乘。',
  },
  poblado: {
    es: 'Elige Ciudad del Río o el corredor de Las Vegas si prefieres llegar andando a Industriales. Para salir a cenar por Provenza, considera El Poblado y ten en cuenta las cuestas.',
    en: 'Choose Ciudad del Río or the Las Vegas corridor for walking access to Industriales. For evenings in Provenza, consider El Poblado and factor in the slopes.',
    zh: '主要搭地铁时，可住河畔城区或拉斯维加斯大道一带，方便走到 Industriales 站。如果晚餐安排在普罗文萨，可住波夫拉多，并把坡路算进步行时间。',
  },
  belen: {
    es: 'Belén resulta práctico para combinar Nutibara con los parques del suroccidente. Si también vas al centro, compara la conexión al Metroplús desde tu alojamiento.',
    en: 'Belén works well for combining Nutibara with the southwestern parks. If downtown is also on your itinerary, check the Metroplús connection from your lodging.',
    zh: '想把努蒂巴拉山与西南城区公园一起逛，可以住贝伦。还要进市中心时，选住宿前查一下前往 Metroplús 快速公交站的步行路线。',
  },
  laureles: {
    es: 'Laureles–Estadio facilita combinar Florida Nueva con la unidad deportiva. Si hay partido, acuerda la ruta de regreso al alojamiento antes de entrar.',
    en: 'Laureles–Estadio makes it easy to combine Florida Nueva with the sports complex. On match day, decide how you will get back to your lodging before entering.',
    zh: '劳雷莱斯—体育场片区便于串联新佛罗里达社区和体育园区。比赛日可在入场前先确认回住宿的路线。',
  },
  santa: {
    es: 'Para una excursión de un día, elige alojamiento en Medellín con conexión al metro. Si quieres empezar temprano entre senderos de Santa Elena, mira alojamientos del corregimiento y acuerda el traslado.',
    en: 'For a day trip, choose lodging in Medellín with metro access. For an early start on Santa Elena’s trails, look for lodging in the district and arrange the transfer.',
    zh: '当天往返阿尔维，可住麦德林地铁沿线；计划一早走圣埃莱娜步道时，可考虑住在当地，并事先安排接驳。',
  },
  sanjavier: {
    es: 'Para visitar distintos sectores de San Javier, alójate donde puedas llegar con facilidad a la Línea B, por ejemplo cerca de Estadio. Así puedes volver al metro para cambiar de recorrido.',
    en: 'For visits across San Javier, stay somewhere with easy access to Line B, such as around Estadio. You can return to the metro between different outings.',
    zh: '若要走访圣哈维尔的不同片区，可住方便搭地铁 B 线的地方，例如 Estadio 站附近，便于回到地铁线再接下一段行程。',
  },
};

type Entry = {type: Localized; hours: Localized; admission: Localized};
export const accessTypes: Record<string, Entry> = {
  street: {
    type: {es: 'Espacio público al aire libre', en: 'Outdoor public space', zh: '户外公共空间'},
    hours: {es: 'Para caminar y ver detalles exteriores, elige las horas de luz.', en: 'Visit in daylight to walk and see the exterior details.', zh: '建议白天步行参观，光线充足时更容易看清外部细节。'},
    admission: {es: 'Paseo exterior gratuito. Los recintos y servicios cercanos tienen su propia entrada.', en: 'Free to explore outdoors. Nearby venues and services have separate admission arrangements.', zh: '户外步行区域免费；附近场馆和服务按各自规则入场。'},
  },
  facade: {
    type: {es: 'Edificio histórico · visita exterior', en: 'Historic building · exterior visit', zh: '历史建筑 · 外观参观'},
    hours: {es: 'Mira la fachada desde el espacio público durante el día. El acceso interior sigue el horario de quienes ocupan el edificio.', en: 'See the façade from public space during daylight. Indoor access follows the occupants’ schedule.', zh: '白天可从公共空间看外观；内部门厅按楼内单位的开放安排使用。'},
    admission: {es: 'Ver el exterior desde la calle es gratuito.', en: 'Viewing the exterior from the street is free.', zh: '从街道观看外观免费。'},
  },
  park: {
    type: {es: 'Parque público', en: 'Public park', zh: '公共公园'},
    hours: {es: 'Organiza el paseo durante el día y consulta los horarios específicos de los recintos que quieras sumar.', en: 'Plan a daylight walk and check the hours of any separate venue you want to add.', zh: '建议白天游园；要加逛园内场馆时，按对应场馆的开放时段安排。'},
    admission: {es: 'El paseo por el parque es gratuito; los museos del sector tienen acceso propio.', en: 'The park walk is free. Museums in the area have their own admission arrangements.', zh: '公园步行游览免费；周边博物馆各有入场安排。'},
  },
  museum: {
    type: {es: 'Museo o recinto de exposiciones', en: 'Museum or exhibition venue', zh: '博物馆或展览场馆'},
    hours: {es: 'Organiza la visita según el horario de sala y la última entrada anunciada por el recinto.', en: 'Plan around gallery hours and the venue’s published last admission.', zh: '参观按展厅开放时段安排，同时留意场馆公布的最晚入场时间。'},
    admission: {es: 'Consulta en la taquilla la modalidad de entrada y lo que incluye cada billete.', en: 'Check the ticket office for the admission options and what each ticket includes.', zh: '在馆方购票页或售票处核对票种及包含的展区。'},
  },
  free: {
    type: {es: 'Espacio de visita con entrada general libre', en: 'Attraction with free general admission', zh: '普通参观免费景点'},
    hours: {es: 'Programa el recorrido dentro del horario de atención del recinto.', en: 'Plan the visit during the venue’s opening hours.', zh: '在场馆对外开放时段安排参观。'},
    admission: {es: 'Entrada general gratuita. Consulta aparte la programación especial.', en: 'Free general admission. Check special programs separately.', zh: '普通参观免费；专题活动按各自安排参加。'},
  },
  event: {
    type: {es: 'Recinto de funciones o eventos', en: 'Performance or event venue', zh: '演出或活动场馆'},
    hours: {es: 'La hora de entrada depende del programa. Comprueba la apertura de puertas de tu función o evento.', en: 'Entry follows the program. Check when doors open for your performance or event.', zh: '开放按节目或活动日程安排，购票后看所选场次的开门时间。'},
    admission: {es: 'Cada función o evento indica su precio, registro o modalidad de acceso en la cartelera.', en: 'The program lists prices, registration or admission rules for each performance or event.', zh: '每场演出或活动的票价、登记方式及入场条件见当期日程。'},
  },
  calendar: {
    type: {es: 'Recinto cultural o comercial con espacios de visita', en: 'Cultural or commercial venue with visitor spaces', zh: '设有参观空间的文化或商业场馆'},
    hours: {es: 'Elige primero el espacio o la actividad que te interesa y consulta su horario de atención.', en: 'Choose the room or activity you want to visit and check its opening hours first.', zh: '先选想去的展厅或活动，再按该空间的开放安排出发。'},
    admission: {es: 'La entrada a cada actividad se consulta en su programa; distingue las áreas de paso de los espacios con registro.', en: 'Check admission in each activity’s program. Shared areas and spaces requiring registration have separate arrangements.', zh: '公共通行区与需要报名的空间分开管理，具体活动请看对应的入场说明。'},
  },
  church: {
    type: {es: 'Templo en uso', en: 'Active place of worship', zh: '仍在使用的宗教场所'},
    hours: {es: 'Para recorrer el interior, elige un intervalo entre oficios. El exterior se aprecia desde la plaza.', en: 'For the interior, choose a break between services. The exterior is visible from the square.', zh: '内部参观安排在礼拜间隙，外观可直接从广场观看。'},
    admission: {es: 'El exterior se visita desde el espacio público. Para entrar, respeta el horario litúrgico.', en: 'View the exterior from public space. Follow the service schedule for indoor access.', zh: '建筑外观可从公共空间免费观看；内部按礼拜安排入内。'},
  },
  cemetery: {
    type: {es: 'Cementerio activo y museo patrimonial', en: 'Active cemetery and heritage museum', zh: '在用墓园及遗产博物馆'},
    hours: {es: 'Consulta el horario del recorrido patrimonial y el acceso de visitantes en el portón principal.', en: 'Check heritage tour hours and visitor access at the main gate.', zh: '在主入口查遗产游线和访客开放时段。'},
    admission: {es: 'Consulta al museo las condiciones del recorrido guiado y del acceso general.', en: 'Ask the museum about guided tours and general visitor access.', zh: '普通参观和导览分别按墓园博物馆的安排执行。'},
  },
  campus: {
    type: {es: 'Museo universitario', en: 'University museum', zh: '大学博物馆'},
    hours: {es: 'Combina el horario de las salas con las condiciones de ingreso al campus.', en: 'Check both gallery hours and university campus entry requirements.', zh: '出发前同时查展厅时段和大学校园的访客入校安排。'},
    admission: {es: 'Consulta al museo las condiciones de visita y lleva identificación para el ingreso universitario.', en: 'Check the museum’s visitor arrangements and bring identification for campus entry.', zh: '按博物馆访客办法安排参观，进校园时准备身份证件。'},
  },
  library: {
    type: {es: 'Parque biblioteca público', en: 'Public library park', zh: '公共图书公园'},
    hours: {es: 'Consulta el horario de la biblioteca y la agenda de la sala o taller que quieres visitar.', en: 'Check library opening hours and the calendar for the room or workshop you want.', zh: '浏览所属分馆的开放时段；参加工作坊另查活动日程。'},
    admission: {es: 'Consulta si tu actividad requiere inscripción. Separa el paseo exterior de las salas de lectura.', en: 'Check whether your activity requires registration. Treat the outdoor walk and the reading rooms as separate parts of the visit.', zh: '阅览室与室外公共空间分别安排，活动是否需要报名请查看分馆日程。'},
  },
  trail: {
    type: {es: 'Sendero de ladera o reserva natural', en: 'Hillside trail or nature reserve', zh: '山坡步道或自然保护地'},
    hours: {es: 'Haz la subida con luz y reserva margen para descender. Consulta el último retorno si usas el cable.', en: 'Start in daylight and allow time for the descent. Check the last return if using cable transport.', zh: '白天起步，预留足够的下山时间；若乘缆车，先查最后一班返程。'},
    admission: {es: 'Distingue el acceso al sendero de las posibles tarifas de transporte, guías o actividades.', en: 'Separate trail access from possible fares for transport, guides or activities.', zh: '步道通行与接驳、导览或活动费用分别查看。'},
  },
  market: {
    type: {es: 'Mercado de barrio', en: 'Neighborhood market', zh: '社区市场'},
    hours: {es: 'Para ver los puestos en actividad, organiza el recorrido durante el día; cada comerciante marca su jornada.', en: 'Go during the day to see stalls trading. Individual vendors set their own hours.', zh: '想看摊位营业，建议白天逛市场；各摊商自行安排营业时段。'},
    admission: {es: 'El gasto depende de las compras que hagas en cada puesto.', en: 'What you spend depends on what you buy from each stall.', zh: '按所选商品向各摊位付费。'},
  },
  dining: {
    type: {es: 'Recinto gastronómico o musical', en: 'Food or music venue', zh: '餐饮或音乐场所'},
    hours: {es: 'Verifica la hora de servicio del local o el inicio de la presentación que te interesa.', en: 'Check the kitchen’s serving hours or the start time of the performance you want to attend.', zh: '先核对目标档口的供餐时段或想看的演出时间。'},
    admission: {es: 'El precio se consulta por consumo o por evento. Comprueba si la noche que elegiste tiene una entrada aparte.', en: 'Prices depend on what you order or the event. Check whether your chosen evening has a separate ticket.', zh: '餐饮按菜单付费，演出日是否另售门票按当天安排。'},
  },
  sports: {
    type: {es: 'Complejo deportivo', en: 'Sports complex', zh: '综合体育场馆'},
    hours: {es: 'Busca el horario de la cancha, piscina o evento concreto. La plazoleta exterior sirve para orientarte.', en: 'Look up hours for your specific court, pool or event. Use the forecourt to get your bearings.', zh: '以目标球场、泳池或赛事公布的时段为准；室外广场可用来认路。'},
    admission: {es: 'Cada instalación o partido establece sus propias condiciones de entrada.', en: 'Each facility or match sets its own admission arrangements.', zh: '单项设施和比赛按各自的入场安排收费或验票。'},
  },
  pool: {
    type: {es: 'Parque acuático y zona recreativa', en: 'Water park and recreation area', zh: '水上公园与休闲区'},
    hours: {es: 'Consulta el horario de operación de las piscinas y las zonas recreativas por separado.', en: 'Check operating hours for the pools and recreation areas separately.', zh: '分别查询泳池和休闲区的开放时间。'},
    admission: {es: 'Elige la modalidad para piscinas o recreación antes de comprar.', en: 'Choose a pool or recreation ticket before purchasing.', zh: '购票前先选泳池区或休闲区票种。'},
  },
  rides: {
    type: {es: 'Parque de atracciones', en: 'Amusement park', zh: '游乐园'},
    hours: {es: 'Distingue la hora de entrada al parque del cierre de sus atracciones.', en: 'Check park entry hours separately from ride closing times.', zh: '入园时间与游乐项目结束时间分别查询。'},
    admission: {es: 'Elige entre entrada al parque y brazaletes de atracciones.', en: 'Choose between park admission and ride wristbands.', zh: '按计划选择入园票或游乐项目手环。'},
  },
  community: {
    type: {es: 'Espacio cultural y comunitario', en: 'Community and cultural space', zh: '社区文化空间'},
    hours: {es: 'El horario de los espacios comunes y los talleres se consulta en la agenda del centro.', en: 'Check the center’s program for common-area and workshop hours.', zh: '公共活动空间与工作坊的时段以社区中心日程为准。'},
    admission: {es: 'Las actividades, talleres o recorridos de anfitriones locales tienen su propio registro o tarifa.', en: 'Activities, workshops and walks with local hosts have their own registration or prices.', zh: '活动、工作坊和社区导览的报名方式或费用分别查看。'},
  },
};
