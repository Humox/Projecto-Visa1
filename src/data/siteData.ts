import heroFaenaImg from '../assets/images/hero_faena_1798478847155.jpg';
import nosotrosEquipoImg from '../assets/images/nosotros_equipo_1798478848250.jpg';
import proyectoHdpeImg from '../assets/images/proyecto_hdpe_1798478849148.jpg';
import proyectoBarandaImg from '../assets/images/proyecto_baranda_1798478849063.jpg';
import proyectoGalponImg from '../assets/images/proyecto_galpon_1798478849500.jpg';
import proyectoMuroImg from '../assets/images/proyecto_muro_1798478848668.jpg';
import colegioMaminaSvg from '../assets/images/colegio_mamina.svg';
import multicanchaAricaSvg from '../assets/images/multicancha_arica.svg';
import type { ProjectItem, ServiceItem, ProjectCategory } from '../types';

export const COMPANY_INFO = {
  brandShort: 'VIZA',
  brandSub: 'Ingeniería SPA',
  fullName: 'VIZA INGENIERÍA SPA',
  contactPerson: 'Emilio Pasten Viza',
  phoneDisplay: '+56 9 9790 5211',
  phoneHref: 'tel:+56997905211',
  whatsappHref: 'https://wa.me/56997905211',
  email: 'viza.constructora@gmail.com',
  emailHref: 'mailto:viza.constructora@gmail.com',
  address: 'Tomás Bonilla 2196',
  schedule: '24 horas',
  scheduleLabel: 'Atención 24 horas',
};

export const HERO_MEDIA = {
  image: heroFaenaImg,
  alt: 'Faena de construcción industrial y minera en el norte de Chile',
};

export const ABOUT_MEDIA = {
  image: nosotrosEquipoImg,
  alt: 'Ingenieros y supervisores industriales de VIZA Ingeniería revisando planos en obra',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'obras-civiles',
    title: 'Obras civiles',
    description: 'Radieres, fundaciones, losas, muros, carpintería y terminaciones.',
    icon: 'foundation',
  },
  {
    id: 'ingenieria-detalle',
    title: 'Ingeniería de detalle',
    description: 'Desarrollo técnico y planos para la ejecución de proyectos.',
    icon: 'architecture',
  },
  {
    id: 'soldadura-hdpe',
    title: 'Soldadura de HDPE',
    description: 'Termofusión y electrofusión de tuberías hasta 630 mm y soldadura de láminas.',
    icon: 'plumbing',
  },
  {
    id: 'fibra-vidrio-frp',
    title: 'Fibra de vidrio FRP',
    description: 'Soluciones en FRP para ambientes industriales exigentes.',
    icon: 'layers',
    wide: true,
  },
  {
    id: 'mantenimiento-minero',
    title: 'Mantenimiento minero',
    description: 'Reparación y mantención de piezas, estanques, piping y líneas en faena.',
    icon: 'precision_manufacturing',
    wide: true,
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'mineria', label: 'Minería' },
  { id: 'obras-civiles', label: 'Obras civiles' },
  { id: 'educacional-municipal', label: 'Educacional y municipal' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hdpe-lomas-bayas',
    title: 'Soldadura de tubería y lámina HDPE',
    client: 'Minera Lomas Bayas',
    category: 'mineria',
    categoryLabel: 'Minería',
    specialty: 'Soldadura de HDPE',
    summary:
      'Ejecución de trabajos en terreno para termofusión y electrofusión de tuberías HDPE de hasta 630 mm, junto con soldadura de láminas de revestimiento en faena minera, priorizando la durabilidad, seguridad y continuidad operativa.',
    scope: 'Termofusión y electrofusión de tuberías hasta 630 mm y soldadura de láminas.',
    image: proyectoHdpeImg,
    imageAlt: 'Soldadura de tubería y lámina HDPE en Minera Lomas Bayas',
    gallery: [
      {
        src: proyectoHdpeImg,
        alt: 'Soldadura de tubería y lámina HDPE en Minera Lomas Bayas',
        caption: 'Unión de tubería HDPE de gran diámetro mediante equipo de termofusión en faena.',
        thumbLabel: 'Línea principal HDPE',
      },
      {
        src: proyectoBarandaImg,
        alt: 'Piscina de contención con revestimiento HDPE y baranda de seguridad en faena',
        caption: 'Integración de líneas y revestimiento HDPE en piscina operativa minera.',
        thumbLabel: 'Revestimiento y balsa',
      },
      {
        src: nosotrosEquipoImg,
        alt: 'Ingenieros revisando especificaciones técnicas en terreno',
        caption: 'Control de calidad y verificación de planos antes de puesta en servicio.',
        thumbLabel: 'Control en terreno',
      },
      {
        src: heroFaenaImg,
        alt: 'Vista general de faena industrial y minera en el norte de Chile',
        caption: 'Operación continua en faena minera bajo protocolos de seguridad.',
        thumbLabel: 'Vista de faena',
      },
    ],
  },
  {
    id: 'baranda-balsa-lomas-bayas',
    title: 'Baranda de balsa',
    client: 'Lomas Bayas',
    category: 'mineria',
    categoryLabel: 'Minería',
    specialty: 'Mantenimiento minero',
    summary:
      'Fabricación, montaje e inspección de barandas perimetrales de seguridad industrial para plataforma y balsa operativa en faena minera, cumpliendo estándares de protección y trabajo seguro en altura y borde de piscina.',
    scope: 'Fabricación y montaje de barandas de seguridad industrial y mantenimiento en faena.',
    image: proyectoBarandaImg,
    imageAlt: 'Instalación de baranda de balsa en Lomas Bayas',
    gallery: [
      {
        src: proyectoBarandaImg,
        alt: 'Instalación de baranda de balsa en Lomas Bayas',
        caption: 'Baranda perimetral de seguridad instalada en balsa operativa en Lomas Bayas.',
        thumbLabel: 'Montaje de baranda',
      },
      {
        src: proyectoHdpeImg,
        alt: 'Líneas de conducción HDPE asociadas a la balsa operativa',
        caption: 'Integración con líneas de conducción y soldadura HDPE en faena minera.',
        thumbLabel: 'Piping asociado',
      },
      {
        src: nosotrosEquipoImg,
        alt: 'Revisión técnica de planos en terreno',
        caption: 'Supervisión y validación técnica en terreno previo a la entrega operativa.',
        thumbLabel: 'Control en terreno',
      },
      {
        src: heroFaenaImg,
        alt: 'Panorámica de faena industrial y minera',
        caption: 'Coordinación con operaciones en planta industrial y minera.',
        thumbLabel: 'Entorno operativo',
      },
    ],
  },
  {
    id: 'galpon-metalico-alto-hospicio',
    title: 'Galpón metálico',
    client: 'Alto Hospicio',
    category: 'obras-civiles',
    categoryLabel: 'Obras civiles',
    specialty: 'Obras civiles',
    summary:
      'Construcción integral de estructura metálica, fundaciones, radier industrial y revestimientos para galpón operativo en Alto Hospicio, diseñado para soportar exigencias de almacenamiento y operación logística en el norte de Chile.',
    scope: 'Fundaciones, radier industrial, montaje de estructura metálica y terminaciones.',
    image: proyectoGalponImg,
    imageAlt: 'Construcción de galpón metálico en Alto Hospicio',
    gallery: [
      {
        src: proyectoGalponImg,
        alt: 'Construcción de galpón metálico en Alto Hospicio',
        caption: 'Estructura principal y cubierta de galpón metálico industrial en Alto Hospicio.',
        thumbLabel: 'Estructura general',
      },
      {
        src: proyectoMuroImg,
        alt: 'Ejecución de obra gruesa y hormigón armado',
        caption: 'Obras civiles de soporte, fundaciones y elementos estructurales de hormigón.',
        thumbLabel: 'Obra gruesa y radier',
      },
      {
        src: nosotrosEquipoImg,
        alt: 'Supervisión de planos de ingeniería y montaje',
        caption: 'Coordinación de ingeniería de detalle y supervisión de montaje estructural.',
        thumbLabel: 'Supervisión técnica',
      },
      {
        src: heroFaenaImg,
        alt: 'Faena industrial en zona norte',
        caption: 'Logística de faena y ejecución bajo protocolos de seguridad industrial.',
        thumbLabel: 'Avance en terreno',
      },
    ],
  },
  {
    id: 'muro-contencion-hormigon',
    title: 'Muro de contención de hormigón armado',
    client: 'Obra civil estructural',
    category: 'obras-civiles',
    categoryLabel: 'Obras civiles',
    specialty: 'Obras civiles',
    summary:
      'Ejecución de muro de contención en hormigón armado con enfierradura estructural, moldajes certificados y vaciado controlado para estabilización de talud y habilitación de plataforma de trabajo.',
    scope: 'Excavación, moldaje, enfierradura, hormigonado estructural y drenaje.',
    image: proyectoMuroImg,
    imageAlt: 'Muro de contención de hormigón armado',
    gallery: [
      {
        src: proyectoMuroImg,
        alt: 'Muro de contención de hormigón armado',
        caption: 'Muro estructural de hormigón armado terminado y habilitado para carga.',
        thumbLabel: 'Muro estructural',
      },
      {
        src: proyectoGalponImg,
        alt: 'Integración de obras civiles estructurales en plataforma',
        caption: 'Integración del perímetro contenido con infraestructura industrial.',
        thumbLabel: 'Plataforma operativa',
      },
      {
        src: nosotrosEquipoImg,
        alt: 'Control de especificaciones y planos estructurales',
        caption: 'Verificación de niveles, plomos y especificaciones de diseño estructural.',
        thumbLabel: 'Verificación técnica',
      },
      {
        src: heroFaenaImg,
        alt: 'Faena de construcción civil y movimiento de tierra',
        caption: 'Ejecución coordinada con maquinaria y cuadrillas especializadas.',
        thumbLabel: 'Trabajo en faena',
      },
    ],
  },
  {
    id: 'remodelacion-colegio-mamina',
    title: 'Remodelación Colegio Mamiña',
    client: 'Infraestructura educacional',
    category: 'educacional-municipal',
    categoryLabel: 'Educacional y municipal',
    specialty: 'Obras civiles',
    summary:
      'Trabajos de remodelación, carpintería, habilitación de recintos y terminaciones generales orientados a mejorar la habitabilidad, seguridad y durabilidad de la infraestructura educacional en Mamiña.',
    scope: 'Remodelación interior y exterior, carpintería, reparaciones estructurales y terminaciones.',
    image: colegioMaminaSvg,
    imageAlt: 'Remodelación de infraestructura en Colegio Mamiña',
    gallery: [
      {
        src: colegioMaminaSvg,
        alt: 'Remodelación de infraestructura en Colegio Mamiña',
        caption: 'Esquema de fachada e intervención de infraestructura en Colegio Mamiña.',
        thumbLabel: 'Elevación general',
      },
      {
        src: multicanchaAricaSvg,
        alt: 'Áreas deportivas y espacios comunitarios renovados',
        caption: 'Referencia de superficies deportivas exteriores para uso comunitario.',
        thumbLabel: 'Espacios exteriores',
      },
      {
        src: proyectoMuroImg,
        alt: 'Refuerzos estructurales y obras civiles complementarias',
        caption: 'Ejecución de elementos civiles complementarios para mayor durabilidad.',
        thumbLabel: 'Obras complementarias',
      },
      {
        src: nosotrosEquipoImg,
        alt: 'Revisión de avance de obra con supervisores',
        caption: 'Control de calidad y avance junto a supervisión de obra.',
        thumbLabel: 'Revisión de obra',
      },
    ],
  },
  {
    id: 'pintura-epoxica-multicancha-arica',
    title: 'Pintura epóxica de multicancha',
    client: 'Municipalidad de Arica',
    category: 'educacional-municipal',
    categoryLabel: 'Educacional y municipal',
    specialty: 'Obras civiles',
    summary:
      'Preparación de superficie de hormigón, reparación de fisuras, aplicación de sistema de pintura epóxica de alta resistencia y demarcación reglamentaria para multicancha municipal en Arica.',
    scope: 'Preparación superficial, sello, recubrimiento epóxico de alto tráfico y demarcación.',
    image: multicanchaAricaSvg,
    imageAlt: 'Pintura epóxica de multicancha para la Municipalidad de Arica',
    gallery: [
      {
        src: multicanchaAricaSvg,
        alt: 'Pintura epóxica de multicancha para la Municipalidad de Arica',
        caption: 'Trazado y recubrimiento epóxico con demarcación deportiva reglamentaria.',
        thumbLabel: 'Trazado epóxico',
      },
      {
        src: colegioMaminaSvg,
        alt: 'Infraestructura municipal y educacional intervenida',
        caption: 'Acabados de alta resistencia para uso comunitario intensivo.',
        thumbLabel: 'Infraestructura',
      },
      {
        src: proyectoMuroImg,
        alt: 'Preparación de base de hormigón',
        caption: 'Acondicionamiento y reparación previa de la losa de hormigón.',
        thumbLabel: 'Base de hormigón',
      },
      {
        src: nosotrosEquipoImg,
        alt: 'Inspección final de calidad',
        caption: 'Verificación de adherencia, espesor y terminación previo a recepción.',
        thumbLabel: 'Recepción final',
      },
    ],
  },
];
