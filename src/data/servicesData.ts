export interface InstagramPost {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  href: string;
}

export interface FAQItem {
  question: string;
  answer: string[];
}

export interface ServiceIndication {
  title: string;
  description: string;
}

export interface ServiceStep {
  number: string;
  title: string;
  description: string;
}

export interface ServicePageData {
  slug: string;
  path: string;
  navLabel: string;
  cardTitle: string;
  cardDescription: string;
  priceLabel: string;
  priceAmount: number;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumbLabel: string;
  heroBadge: string;
  h1: string;
  heroLead: string;
  approachTitle: string;
  approachParagraphs: string[];
  indicationsTitle: string;
  indicationsSubtitle: string;
  indications: ServiceIndication[];
  stepsTitle: string;
  steps: ServiceStep[];
  districts?: {
    title: string;
    subtitle: string;
    spaceNote: string;
    zones: { name: string; areas: string }[];
  };
  relatedPostIds: string[];
  faqs: FAQItem[];
}

export const BUSINESS_INFO = {
  commercialName: 'Eduardo Callejo — Osteopatía en Madrid',
  brandName: 'Eduardo Callejo Osteopatía',
  practitioner: 'Eduardo Callejo',
  siteUrl: 'https://osteopatiamadrid.com',
  streetAddress: 'Plaza de Santa Cristina 4',
  postalCode: '28011',
  addressLocality: 'Madrid',
  addressRegion: 'Comunidad de Madrid',
  addressCountry: 'ES',
  fullAddress: 'Plaza de Santa Cristina 4, 28011, Madrid',
  neighborhood: 'Puerta del Ángel',
  metroInfo: 'Metro Puerta del Ángel (Línea 6, salida Plaza de Santa Cristina)',
  landmarks: 'Madrid Río y Puente de Segovia',
  latitude: 40.413928,
  longitude: -3.727367,
  openingHoursText: 'Lunes a viernes de 16:00 a 20:30',
  openingHoursShort: 'Lun-Vie: 16:00-20:30',
  opens: '16:00',
  closes: '20:30',
  sessionDuration: '60–75 min',
  clinicPrice: 40,
  homePrice: 45,
  paymentMethods: 'Efectivo o Bizum',
  phoneDisplay: '+34 676 435 634',
  phoneHref: 'tel:+34676435634',
  phoneSchema: '+34 676 435 634',
  whatsappUrl: 'https://wa.me/34676435634',
  email: 'eduardocvk@gmail.com',
  instagramHandle: '@osteopatiaeducallejo',
  instagramUrl: 'https://www.instagram.com/osteopatiaeducallejo/',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Plaza+de+Santa+Cristina+4,+28011+Madrid&hl=es&z=16&output=embed',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Plaza+de+Santa+Cristina+4,+28011+Madrid',
} as const;

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'diafragma',
    title: 'El diafragma: mucho más que respirar',
    category: 'Respiración y bienestar',
    image: '/images/ig-diafragma.webp',
    alt: 'Infografía osteopática sobre cómo la tensión del diafragma influye en la respiración, las costillas y la zona lumbar',
    href: 'https://www.instagram.com/p/Da-cwgfjCez/',
  },
  {
    id: 'tunel-carpiano',
    title: 'El túnel carpiano que no mejora',
    category: 'Mano y brazo',
    image: '/images/ig-tunel-carpiano.webp',
    alt: 'Explicación divulgativa sobre hormigueo en la mano y túnel carpiano en relación con cervicales, hombro y muñeca',
    href: 'https://www.instagram.com/p/Dcs1GaLChh6/',
  },
  {
    id: 'intestino-lumbares',
    title: 'Dolor lumbar izquierdo que no cede',
    category: 'Espalda y digestión',
    image: '/images/ig-intestino-lumbares.webp',
    alt: 'Relación anatómica entre tensiones intestinales y molestias persistentes en la zona lumbar izquierda',
    href: 'https://www.instagram.com/p/DcYGmFZgVCK/',
  },
  {
    id: 'mareos-c0-c1',
    title: '¿Sensación de ir en un barco?',
    category: 'Mareos y cervicales',
    image: '/images/ig-mareos-c0-c1.webp',
    alt: 'Publicación divulgativa sobre mareos e inestabilidad asociados a tensión cervical alta C0-C1 y musculatura suboccipital',
    href: 'https://www.instagram.com/p/DcIlPmckp56/',
  },
  {
    id: 'rinon-psoas',
    title: 'El lumbago que no te deja enderezarte',
    category: 'Zona lumbar',
    image: '/images/ig-rinon-psoas.webp',
    alt: 'Esquema sobre el músculo psoas ilíaco, la movilidad fascial y el bloqueo lumbar al ponerse de pie',
    href: 'https://www.instagram.com/p/Db2Yz4Dkg7i/',
  },
  {
    id: 'cintilla-iliotibial',
    title: 'El síndrome de la cintilla iliotibial',
    category: 'Deporte y movimiento',
    image: '/images/ig-cintilla-iliotibial.webp',
    alt: 'Guía sobre el síndrome de la cintilla iliotibial y la biomecánica de cadera, pelvis y rodilla al correr',
    href: 'https://www.instagram.com/p/DZ9hEI6FCPQ/',
  },
];

export const HOME_FAQS: FAQItem[] = [
  {
    question: '¿Cuál es el precio y la duración de la sesión de osteopatía?',
    answer: [
      'Todas las sesiones son individuales y duran entre 60 y 75 minutos (la primera visita suele acercarse a los 75 minutos para poder hacer una valoración completa sin prisas).',
      'El precio de la sesión en mi consulta de Puerta del Ángel (Plaza de Santa Cristina 4, Madrid) es de 40€. Si prefieres osteopatía a domicilio en Madrid capital, acudo con camilla portátil por un precio cerrado de 45€.',
    ],
  },
  {
    question: '¿Dónde está la consulta y cómo llegar en transporte público o coche?',
    answer: [
      'La consulta está en Plaza de Santa Cristina 4, 28011, Madrid, en pleno barrio de Puerta del Ángel, a pocos pasos de Madrid Río y del Puente de Segovia.',
      'La parada de Metro Puerta del Ángel (Línea 6, salida Plaza de Santa Cristina) está justo al lado, y también pasan varias líneas de autobús de la EMT (31, 33, 36, 39, 65 y 138). Mi horario de atención es de lunes a viernes de 16:00 a 20:30.',
    ],
  },
  {
    question: '¿Cómo me preparo para la sesión?',
    answer: [
      'Ven con ropa cómoda. Para poder valorar bien la postura y trabajar sobre el tejido, lo habitual es realizar la sesión en ropa interior o pantalón corto deportivo; si esto te resulta incómodo, dímelo con total confianza y nos adaptamos.',
      'A ser posible, evita aplicarte cremas o aceites corporales justo antes de acudir. Si cuentas con pruebas de imagen (resonancias, radiografías) o informes médicos recientes, tráelos para revisarlos juntos.',
    ],
  },
  {
    question: '¿Cuántas sesiones voy a necesitar?',
    answer: [
      'Depende del tiempo que lleves con la molestia, del tipo de sobrecarga y de cómo responda tu organismo. Mi objetivo es que entiendas qué está ocurriendo y percibas alivio o mejor movilidad desde las primeras visitas, espaciando las sesiones en cuanto el cuerpo recupera estabilidad.',
    ],
  },
  {
    question: '¿Me va a doler el tratamiento?',
    answer: [
      'No busco provocar dolor. Empleo técnicas manuales adaptadas a tu sensibilidad y estado de tejido. Si en algún punto concreto trabajamos una zona muy tensa que pueda generar una molestia puntual, te avisaré siempre antes y regularemos la presión contigo.',
    ],
  },
  {
    question: '¿Qué efectos puedo notar después de una sesión y cómo puedo pagar?',
    answer: [
      'Durante las primeras 24–48 horas tras la sesión es frecuente notar sensación de relajación profunda, ligero cansancio o agujetas suaves mientras el cuerpo se adapta a los cambios de movilidad.',
      'Puedes abonar la sesión cómodamente en efectivo o mediante Bizum.',
    ],
  },
];

export const SERVICES_DATA: ServicePageData[] = [
  {
    slug: 'osteopatia-estructural-madrid',
    path: '/osteopatia-estructural-madrid/',
    navLabel: 'Osteopatía Estructural',
    cardTitle: 'Osteopatía Estructural',
    cardDescription:
      'Abordaje manual de dolor de espalda, lumbalgia, cervicales, ciática, bloqueos articulares y sobrecargas deportivas buscando la causa mecánica.',
    priceLabel: '40€ consulta · 45€ domicilio',
    priceAmount: 40,
    image: '/images/osteopatia-estructural-madrid.webp',
    imageWidth: 960,
    imageHeight: 640,
    imageAlt: 'Sesión de osteopatía estructural en Madrid para dolor de espalda y movilidad articular',
    metaTitle: 'Osteopatía Estructural en Madrid | Espalda, Cervicales y Ciática — Eduardo Callejo',
    metaDescription:
      'Osteopatía estructural en Madrid (Puerta del Ángel, 40€) y a domicilio (45€). Sesiones de 60–75 min para lumbalgia, cervicales, ciática y lesiones deportivas.',
    breadcrumbLabel: 'Osteopatía Estructural',
    heroBadge: 'OSTEOPATÍA ESTRUCTURAL EN MADRID',
    h1: 'Osteopatía estructural en Madrid para espalda, cervicales y lesiones musculares',
    heroLead:
      'Valoro cómo se mueven tu columna, pelvis y articulaciones para aliviar sobrecargas mecánicas, recuperar movilidad y ayudarte a moverte con confianza.',
    approachTitle: 'Buscar por qué se sobrecarga una zona, no solo dónde duele',
    approachParagraphs: [
      'Muchas veces el punto donde aparece el dolor —por ejemplo, las lumbares al levantarte de la silla o el trapecio al terminar la jornada— es la zona que lleva semanas compensando la falta de movilidad de otra articulación cercana, como la cadera, la caja torácica o el tobillo.',
      'En mi consulta de Puerta del Ángel (Plaza de Santa Cristina 4) y también a domicilio en Madrid dedico entre 60 y 75 minutos a escucharte, explorar tu postura y aplicar técnicas manuales suaves y precisas sobre músculos, fascias y articulaciones.',
      'Trabajo siempre respetando tus tiempos y tu umbral de comodidad, y si detecto señales que requieran valoración médica previa o pruebas complementarias te lo indicaré con total transparencia.',
    ],
    indicationsTitle: 'Motivos habituales de consulta en osteopatía estructural',
    indicationsSubtitle:
      'Situaciones frecuentes en las que el trabajo manual osteopático ayuda a descargar tensiones y mejorar la función articular.',
    indications: [
      {
        title: 'Dolor lumbar, lumbalgia y ciática funcional',
        description:
          'Bloqueos al enderezarte, rigidez tras pasar muchas horas sentado o molestias irradiadas hacia glúteo y pierna vinculadas a pelvis, psoas o musculatura piramidal.',
      },
      {
        title: 'Dolor cervical, hombros cargados y dorsalgias',
        description:
          'Tensión acumulada por teletrabajo, pantallas o posturas mantenidas, limitación al girar el cuello y sobrecarga entre las escápulas.',
      },
      {
        title: 'Molestias en extremidades: hombro, muñeca, cadera y rodilla',
        description:
          'Tendinopatías por sobreuso, síndrome de la cintilla iliotibial, molestias de túnel carpiano o secuelas mecánicas de esguinces antiguos mal recuperados.',
      },
      {
        title: 'Recuperación y descarga en deporte',
        description:
          'Acompañamiento para corredores, deportes de raqueta, fuerza o ciclismo cuando notas asimetrías, sobrecargas recurrentes o pérdida de fluidez en el gesto.',
      },
    ],
    stepsTitle: 'Cómo trabajaremos en tu sesión (60–75 min)',
    steps: [
      {
        number: '01',
        title: 'Entrevista y exploración global',
        description:
          'Repasamos tu historial, tus hábitos diarios y realizo pruebas activas y pasivas de movilidad para entender qué estructuras están limitando el movimiento.',
      },
      {
        number: '02',
        title: 'Tratamiento manual adaptado',
        description:
          'Combino técnicas miofasciales, articulares suaves y neuromusculares ajustadas a tu cuerpo, explicándote en todo momento qué estamos trabajando.',
      },
      {
        number: '03',
        title: 'Pautas prácticas para tu día a día',
        description:
          'Cerramos la sesión con recomendaciones sencillas de movilidad, ergonomía o autorregulación para consolidar la mejoría fuera de la camilla.',
      },
    ],
    relatedPostIds: ['rinon-psoas', 'cintilla-iliotibial', 'tunel-carpiano'],
    faqs: [
      {
        question: '¿Siempre se hacen crujidos articulares en osteopatía estructural?',
        answer: [
          'En absoluto. Las técnicas de alta velocidad son solo una herramienta más y nunca son obligatorias. Dispongo de técnicas articulares suaves, miofasciales y funcionales igual de eficaces si prefieres un abordaje sin impulsos o si tu caso así lo aconseja.',
        ],
      },
      {
        question: '¿Puedo acudir si tengo una hernia o protrusión discal diagnosticada?',
        answer: [
          'Sí, siempre que traigas tu informe o resonancia si dispones de ella y no existan síntomas neurológicos agudos de urgencia. Adaptamos el trabajo manual para aliviar las tensiones musculares y mejorar la movilidad de las zonas vecinas sin forzar el segmento afectado.',
        ],
      },
      {
        question: '¿Cuánto cuesta la sesión de osteopatía estructural?',
        answer: [
          'La sesión dura entre 60 y 75 minutos y tiene un precio de 40€ en la consulta de Plaza de Santa Cristina 4 (Metro Puerta del Ángel, L6) o 45€ si prefieres que acuda a tu domicilio en Madrid capital con camilla portátil.',
        ],
      },
      {
        question: '¿Puedo hacer deporte el mismo día después de la sesión?',
        answer: [
          'Lo más recomendable es dejar entre 24 y 48 horas sin entrenamientos intensos para permitir que tu sistema neuromuscular integre los ajustes posturales. Un paseo suave suele sentar muy bien.',
        ],
      },
    ],
  },
  {
    slug: 'osteopatia-visceral-madrid',
    path: '/osteopatia-visceral-madrid/',
    navLabel: 'Osteopatía Visceral',
    cardTitle: 'Osteopatía Visceral',
    cardDescription:
      'Técnicas manuales suaves sobre abdomen, diafragma y tejido fascial para molestias digestivas funcionales, respiración tensa y dolor lumbar referido.',
    priceLabel: '40€ consulta · 45€ domicilio',
    priceAmount: 40,
    image: '/images/osteopatia-visceral-madrid.webp',
    imageWidth: 916,
    imageHeight: 681,
    imageAlt: 'Tratamiento suave de osteopatía visceral y diafragma en Madrid',
    metaTitle: 'Osteopatía Visceral en Madrid | Diafragma, Digestión y Espalda — Eduardo Callejo',
    metaDescription:
      'Osteopatía visceral en Madrid (Puerta del Ángel, 40€ / a domicilio, 45€). Abordaje suave de diafragma, tensión abdominal y dolor de espalda referido.',
    breadcrumbLabel: 'Osteopatía Visceral',
    heroBadge: 'OSTEOPATÍA VISCERAL EN MADRID',
    h1: 'Osteopatía visceral en Madrid: equilibrio entre abdomen, diafragma y espalda',
    heroLead:
      'A través de maniobras manuales muy suaves sobre el abdomen y la parrilla costal trabajamos la movilidad de los tejidos viscerales y su relación directa con tu postura y tu espalda.',
    approachTitle: 'Por qué el abdomen y el diafragma influyen en cómo se siente tu espalda',
    approachParagraphs: [
      'Los órganos abdominales y torácicos no flotan aislados: están sujetos y conectados mediante fascias, ligamentos y sistema nervioso con la columna lumbar, la pelvis, las costillas y el diafragma.',
      'Cuando existe tensión mantenida en el abdomen, cicatrices quirúrgicas adheridas o un diafragma rígido por épocas de estrés, el cuerpo tiende a proteger esa zona modificando la postura y sobrecargando las lumbares, las dorsales o el cuello.',
      'La osteopatía visceral no sustituye el seguimiento médico digestivo o ginecológico —que siempre es prioritario ante cualquier síntoma orgánico—, sino que actúa de forma complementaria mejorando la elasticidad tisular, la mecánica respiratoria y el confort corporal.',
    ],
    indicationsTitle: '¿Cuándo puede ayudarte el trabajo visceral y diafragmático?',
    indicationsSubtitle:
      'Abordaje respetuoso e indoloro integrado dentro de una valoración osteopática completa.',
    indications: [
      {
        title: 'Tensión abdominal, pesadez e hinchazón funcional',
        description:
          'Sensación de abdomen rígido, digestiones lentas o tránsito irregular funcional (una vez descartada patología médica) que mejora al liberar tensiones fasciales y diafragmáticas.',
      },
      {
        title: 'Bloqueo del diafragma y respiración superficial',
        description:
          'Sensación de no poder llenar del todo los pulmones, opresión en la boca del estómago por estrés continuado y rigidez en las costillas bajas.',
      },
      {
        title: 'Dolor lumbar o dorsal de origen referido',
        description:
          'Lumbalgias que reaparecen sin un esfuerzo físico claro o que coinciden con periodos de mayor malestar digestivo, tensión en el psoas o rigidez pélvica.',
      },
      {
        title: 'Adherencias y tensión alrededor de cicatrices',
        description:
          'Trabajo manual progresivo sobre cicatrices antiguas (cesáreas, apendicectomías o laparoscopias ya consolidadas) que tiran del tejido fascial cercano.',
      },
    ],
    stepsTitle: 'Así transcurre una sesión de osteopatía visceral',
    steps: [
      {
        number: '01',
        title: 'Historia clínica y descarte de banderas rojas',
        description:
          'Conversamos sobre tus síntomas digestivos, respiratorios y musculoesqueléticos, verificando qué pruebas médicas se han realizado previamente.',
      },
      {
        number: '02',
        title: 'Palpación suave de abdomen, costillas y columna',
        description:
          'Con maniobras lentas, profundas pero nunca bruscas ni dolorosas, liberamos tensiones en el diafragma, tejido mesentérico y segmentos vertebrales relacionados.',
      },
      {
        number: '03',
        title: 'Integración respiratoria y postural',
        description:
          'Comprobamos cómo cambia tu movilidad lumbar o costal y te enseño ejercicios respiratorios sencillos para mantener el diafragma libre en casa.',
      },
    ],
    relatedPostIds: ['diafragma', 'intestino-lumbares', 'rinon-psoas'],
    faqs: [
      {
        question: '¿Es molesto o doloroso el trabajo sobre el abdomen?',
        answer: [
          'No. Las técnicas viscerales son especialmente suaves, lentas y respetuosas. Acompaño el ritmo de tu respiración para que la musculatura abdominal se relaje sin generar defensa ni dolor.',
        ],
      },
      {
        question: '¿Debo acudir en ayunas a la sesión?',
        answer: [
          'No hace falta venir en ayunas, pero sí es mucho más cómodo evitar comidas copiosas durante la hora y media o dos horas previas a la cita para trabajar el abdomen con total confort.',
        ],
      },
      {
        question: '¿Se combina con osteopatía estructural o craneal en la misma visita?',
        answer: [
          'Sí, siempre. En mi práctica no separo el cuerpo en compartimentos: durante los 60–75 minutos de sesión integro el trabajo visceral con la columna, la pelvis o el cráneo según lo que tu caso necesite, sin cambiar el precio (40€ en consulta / 45€ a domicilio).',
        ],
      },
      {
        question: '¿Sustituye una consulta con el médico digestivo?',
        answer: [
          'Nunca. Ante dolor abdominal agudo, fiebre, pérdida de peso inexplicada, sangrado o cambios bruscos en el tránsito intestinal debes acudir siempre primero a tu médico. La osteopatía visceral acompaña molestias mecánicas y funcionales.',
        ],
      },
    ],
  },
  {
    slug: 'osteopatia-craneal-atm-madrid',
    path: '/osteopatia-craneal-atm-madrid/',
    navLabel: 'Osteopatía Craneal y ATM',
    cardTitle: 'Osteopatía Craneal y ATM',
    cardDescription:
      'Tratamiento manual suave para bruxismo, tensión mandibular (ATM), cefaleas tensionales, migrañas, mareos cervicales (C0-C1) y sobrecarga por estrés.',
    priceLabel: '40€ consulta · 45€ domicilio',
    priceAmount: 40,
    image: '/images/osteopatia-craneal-atm-madrid.webp',
    imageWidth: 632,
    imageHeight: 543,
    imageAlt: 'Osteopatía craneal y tratamiento de mandíbula ATM en Madrid',
    metaTitle: 'Osteopatía Craneal y ATM en Madrid | Bruxismo, Cefaleas y Mareos — Eduardo Callejo',
    metaDescription:
      'Osteopatía craneal y tratamiento de ATM en Madrid (Puerta del Ángel, 40€ / a domicilio, 45€). Alivio manual para bruxismo, cefaleas, cervicales altas y estrés.',
    breadcrumbLabel: 'Osteopatía Craneal y ATM',
    heroBadge: 'OSTEOPATÍA CRANEAL Y ATM EN MADRID',
    h1: 'Osteopatía craneal y ATM en Madrid para bruxismo, cefaleas y tensión cervical',
    heroLead:
      'Un abordaje manual preciso y profundamente relajante sobre mandíbula, musculatura suboccipital (C0–C1) y cuello para descargar la tensión acumulada en cabeza y sistema nervioso.',
    approachTitle: 'La conexión directa entre mandíbula, cervicales altas y dolor de cabeza',
    approachParagraphs: [
      'Apretar los dientes por la noche o durante el día (bruxismo), pasar horas frente al ordenador adelantando la cabeza o vivir etapas de estrés sostenido genera una sobrecarga constante en los músculos maseteros, temporales y suboccipitales.',
      'La articulación temporomandibular (ATM) y las primeras vértebras cervicales (C0–C1–C2) trabajan como una unidad funcional: cuando una se bloquea o se fatiga, es muy habitual que aparezcan cefaleas tensionales, chasquidos al abrir la boca, pesadez ocular o sensación de inestabilidad tipo "ir en un barco".',
      'En cada sesión (60–75 min) valoramos conjuntamente cuello, mandíbula, cintura escapular y respiración, colaborando de forma ideal con el trabajo de tu odontólogo si ya utilizas férula de descarga.',
    ],
    indicationsTitle: '¿En qué casos está indicada la osteopatía craneal y de ATM?',
    indicationsSubtitle:
      'Técnicas no invasivas orientadas a disminuir la hipertonía muscular y calmar el sistema nervioso autónomo.',
    indications: [
      {
        title: 'Bruxismo y disfunción de la ATM',
        description:
          'Dolor o fatiga al masticar, despertar con la mandíbula rígida, limitación al abrir la boca, chasquidos articulares y sobrecarga en maseteros y sienes.',
      },
      {
        title: 'Cefaleas tensionales y apoyo en migrañas',
        description:
          'Dolores de cabeza que nacen en la nuca y suben hacia la frente o detrás de los ojos, asociados a rigidez cervical alta y tensión miofascial craneal.',
      },
      {
        title: 'Mareos e inestabilidad de origen cervical (C0–C1)',
        description:
          'Sensación de aturdimiento o flotación al mover el cuello o mirar pantallas, una vez descartadas causas otorrinolaringológicas o neurológicas.',
      },
      {
        title: 'Estrés mantenido, fatiga y descanso poco reparador',
        description:
          'Regulación manual suave que favorece la respuesta parasimpática de relajación cuando sientes que tu cuerpo "no consigue apagar" al final del día.',
      },
    ],
    stepsTitle: 'Cómo abordamos tu caso paso a paso',
    steps: [
      {
        number: '01',
        title: 'Valoración cervical, mandibular y postural',
        description:
          'Observamos la apertura mandibular, la simetría muscular, la movilidad de las cervicales altas y la relación con hombros y respiración.',
      },
      {
        number: '02',
        title: 'Trabajo manual craneocervical y de ATM',
        description:
          'Liberamos con tacto suave la musculatura masticatoria (externa y, si procede y con guantes, intraoral), la base del cráneo y las fascias cervicales.',
      },
      {
        number: '03',
        title: 'Autocuidado mandibular y descarga en casa',
        description:
          'Te llevas pautas claras de posición de reposo lingual/mandibular y ejercicios breves para reducir el hábito de apriete diurno.',
      },
    ],
    relatedPostIds: ['mareos-c0-c1', 'diafragma', 'tunel-carpiano'],
    faqs: [
      {
        question: 'Uso férula de descarga por las noches, ¿me sirve igualmente la osteopatía?',
        answer: [
          'Sí, de hecho se complementan muy bien. La férula protege el esmalte dental y reparte cargas, pero muchas veces la musculatura masticatoria y cervical sigue hipertónica. El tratamiento manual ayuda a relajar esa musculatura para que descanses mucho mejor.',
        ],
      },
      {
        question: '¿Incluye técnicas por dentro de la boca para tratar la ATM?',
        answer: [
          'Cuando el caso lo requiere para acceder a músculos profundos como los pterigoideos, realizo técnicas intraorales suaves con guantes sanitarios, explicándotelo siempre antes y pidiendo tu consentimiento.',
        ],
      },
      {
        question: '¿Qué hago si mis mareos son muy intensos o acaban de aparecer de golpe?',
        answer: [
          'Ante un vértigo brusco intenso, alteraciones visuales, pérdida de fuerza o dolor de cabeza súbito inusual debes acudir primero a valoración médica. Cuando el médico ha descartado patología aguda y el cuadro se relaciona con tensión cervical alta, la osteopatía craneocervical resulta de gran ayuda.',
        ],
      },
      {
        question: '¿Dónde realizas estas sesiones y cuál es la tarifa?',
        answer: [
          'Atiendo de lunes a viernes de 16:00 a 20:30 en Plaza de Santa Cristina 4 (Puerta del Ángel, Metro L6) por 40€ la sesión de 60–75 min, y también a domicilio en Madrid capital por 45€.',
        ],
      },
    ],
  },
  {
    slug: 'osteopatia-a-domicilio-madrid',
    path: '/osteopatia-a-domicilio-madrid/',
    navLabel: 'Osteopatía a Domicilio',
    cardTitle: 'Osteopatía a Domicilio en Madrid',
    cardDescription:
      'Sesión completa de 60–75 min en tu propia casa con camilla portátil por 45€ cerrados. Ideal si tienes dolor agudo, poca disponibilidad o prefieres evitar desplazamientos.',
    priceLabel: '45€ precio cerrado',
    priceAmount: 45,
    image: '/images/osteopatia-a-domicilio-madrid.webp',
    imageWidth: 800,
    imageHeight: 1200,
    imageAlt: 'Servicio de osteopatía a domicilio en Madrid con camilla portátil realizado por Eduardo Callejo',
    metaTitle: 'Osteopatía a Domicilio en Madrid | Camilla Portátil · 45€ — Eduardo Callejo',
    metaDescription:
      'Osteópata a domicilio en Madrid capital por 45€ cerrados. Sesión completa de 60–75 min con camilla portátil en tu casa (espacio 2×1,5 m). Lunes a viernes 16:00–20:30.',
    breadcrumbLabel: 'Osteopatía a Domicilio',
    heroBadge: 'OSTEOPATÍA A DOMICILIO · MADRID CAPITAL · 45€',
    h1: 'Osteopatía a domicilio en Madrid: tu sesión completa en casa con camilla portátil',
    heroLead:
      'Me desplazo a tu domicilio en Madrid capital con todo el material necesario para ofrecerte la misma valoración y sesión osteopática de 60–75 minutos, sin atascos ni desplazamientos por 45€ cerrados.',
    approachTitle: 'La misma calidad clínica de la consulta, en la tranquilidad de tu casa',
    approachParagraphs: [
      'Hay momentos en los que desplazarse por Madrid es lo último que te pide el cuerpo: un episodio de lumbago que te dificulta caminar o conducir, semanas intensas de teletrabajo y conciliación familiar, o simplemente la comodidad de descansar directamente en casa al terminar el tratamiento.',
      'Por eso ofrezco servicio de osteopatía a domicilio en Madrid capital llevando mi camilla portátil profesional, papel de camilla desechable e higiene sanitaria completa. Solo necesito un pequeño espacio despejado de unos 2 × 1,5 metros para instalar la camilla y poder moverme alrededor con comodidad.',
      'La sesión dura exactamente lo mismo que en consulta —entre 60 y 75 minutos— e integra osteopatía estructural, visceral y craneal según lo que tu cuerpo necesite, con una tarifa única y transparente de 45€ (desplazamiento incluido en Madrid capital).',
    ],
    indicationsTitle: '¿Para quién resulta especialmente cómodo el servicio a domicilio?',
    indicationsSubtitle:
      'Pensado para facilitarte el cuidado de tu salud sin perder tiempo en transporte.',
    indications: [
      {
        title: 'Dolor lumbar o cervical que dificulta desplazarte',
        description:
          'Cuando tienes la espalda bloqueada o mareos cervicales y sentarte en el coche o bajar al metro supone empeorar la molestia antes y después de la sesión.',
      },
      {
        title: 'Teletrabajo, agendas ajustadas y conciliación',
        description:
          'Aprovecha al máximo la tarde (lunes a viernes de 16:00 a 20:30) recibiendo tu sesión en casa sin sumar una hora extra de ida y vuelta por Madrid.',
      },
      {
        title: ' Descanso inmediato tras el tratamiento',
        description:
          'Al terminar una sesión de 60–75 minutos el cuerpo suele quedar profundamente relajado; quedarte directamente en casa ayuda a asimilar mejor el trabajo.',
      },
      {
        title: 'Personas con movilidad reducida o posparto',
        description:
          'Atención cercana y adaptada en tu propio entorno cuando salir de casa resulta complejo por logística familiar o limitaciones físicas temporales.',
      },
    ],
    stepsTitle: 'Cómo funciona la reserva de osteopatía a domicilio',
    steps: [
      {
        number: '01',
        title: 'Reserva o escríbeme indicando tu zona',
        description:
          'Elige hueco en el calendario online o escríbeme por WhatsApp al +34 676 435 634 con tu dirección en Madrid capital para cuadrar el desplazamiento con margen.',
      },
      {
        number: '02',
        title: 'Preparo la camilla en apenas 2 minutos',
        description:
          'Llego puntual con camilla portátil y material desechable; basta con un hueco libre aproximado de 2 × 1,5 m en el salón o una habitación tranquila.',
      },
      {
        number: '03',
        title: 'Sesión completa de 60–75 min por 45€ cerrados',
        description:
          'Realizamos la valoración, el tratamiento manual completo y las pautas finales. Puedes abonar los 45€ al finalizar en efectivo o por Bizum.',
      },
    ],
    districts: {
      title: 'Zonas y distritos de Madrid capital donde atiendo a domicilio',
      subtitle:
        'Salgo desde la zona de Puerta del Ángel / Madrid Río y me desplazo por Madrid capital. Si tu barrio está en otra zona cercana, consúltame sin compromiso por WhatsApp.',
      spaceNote:
        'Requisito práctico en casa: únicamente un espacio libre aproximado de 2 × 1,5 m para colocar la camilla portátil y una toalla grande si lo prefieres. Yo llevo camilla profesional, cabezal y papel sanitario desechable.',
      zones: [
        {
          name: 'Latina y Madrid Río',
          areas: 'Puerta del Ángel, Alto de Extremadura, Lucero, Batán, Aluche y entorno Puente de Segovia',
        },
        {
          name: 'Centro y Arganzuela',
          areas: 'Palacio, Ópera, La Latina, Austrias, Lavapiés, Embajadores, Imperial, Acacias, Delicias y Legazpi',
        },
        {
          name: 'Moncloa-Aravaca y Chamberí',
          areas: 'Príncipe Pío, Argüelles, Ciudad Universitaria, Casa de Campo, Arapiles, Trafalgar, Ríos Rosas y Almagro',
        },
        {
          name: 'Salamanca, Retiro y Chamartín',
          areas: 'Goya, Recoletos, Lista, Castellana, Ibiza, Pacífico, Niño Jesús, El Viso, Prosperidad e Hispanoamérica',
        },
        {
          name: 'Tetuán, Carabanchel y Ciudad Lineal',
          areas: 'Cuatro Caminos, Cuzco, Marqués de Vadillo, Madrid Río Sur, Comillas, Ventas y Arturo Soria',
        },
      ],
    },
    relatedPostIds: ['rinon-psoas', 'mareos-c0-c1', 'intestino-lumbares'],
    faqs: [
      {
        question: '¿Qué necesito tener preparado en casa para la sesión a domicilio?',
        answer: [
          'Casi nada: solo un espacio despejado de aproximadamente 2 × 1,5 metros donde quepa la camilla portátil y pueda colocarme a los lados, además de una temperatura agradable. Yo llevo la camilla profesional y el papel desechable; si te apetece usar una toalla propia encima, perfecto.',
        ],
      },
      {
        question: '¿El precio de 45€ incluye el desplazamiento?',
        answer: [
          'Sí, los 45€ son precio final cerrado dentro de Madrid capital para una sesión completa de 60 a 75 minutos, sin suplementos por llevar camilla. Puedes pagar en efectivo o por Bizum.',
        ],
      },
      {
        question: '¿Cómo reservo si quiero osteopatía a domicilio en vez de ir a consulta?',
        answer: [
          'Puedes reservar tu tramo en el sistema online indicando en observaciones que es a domicilio junto con tu dirección, o escribirme directamente por WhatsApp (+34 676 435 634) para asegurarnos de encajar bien los tiempos de traslado entre citas.',
        ],
      },
      {
        question: '¿En qué horario atiendes a domicilio en Madrid?',
        answer: [
          'Mi horario habitual es de lunes a viernes de 16:00 a 20:30. Si prefieres acudir presencialmente, también puedes venir a mi consulta en Plaza de Santa Cristina 4 (Puerta del Ángel, Metro L6) por 40€.',
        ],
      },
    ],
  },
];

export const getServiceBySlug = (slug: string | undefined): ServicePageData | undefined =>
  SERVICES_DATA.find((service) => service.slug === slug);

