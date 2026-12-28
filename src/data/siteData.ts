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
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrB6MrvnFK5y2OKt-bOruu-qRvdgh76Zo8OrCBFFetvLx16U6hs58meGjX7y3VDI--4UZzfBBlXtAV9oa6qSV5TGr5iLcJjWUcMSf-Nf-2SCKNey6oAnt0-eav9hmYAoSliWJvU7JMqwFVd1jwWoqsk5gu5Asv8afJO7ItJWo7foGKPjMsYs_P2sC3ejgy9GScG3N6ezlqR8-CCzQteR2oqGYLtjxC1VTc3a1-OC3FgMKRUiTvI',
  alt: 'Faena de construcción industrial y minera en el norte de Chile',
};

export const ABOUT_MEDIA = {
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrCE2ZjscYNNsO67T_vctJxjPFOLOp-RA0jduBGd0FooKxEGxMy9XGOK7q-HQ-u52BsvlREq3MP3bTdhJtduIZmwoBFyUNmMVqgRpcxLC-aut0CPLnUWiE9ECWJKVgdAV8eSoOGEczhc26i6Qq03882rDQUZTJX6kM0W3PZOupXRkVsR1-TgDGFkzas66hZq4hH0Q4pogQ7eAGwgYQIMgUyDJS93QFdm263JwlSJKchm47A_ZGJS8ozG2Q',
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

const IMG_HDPE_MAIN =
  'https://lh3.googleusercontent.com/aida/ALJJyrDRgXJTOfid9ZKN7ErGNDWcquyQa-iQFtI88J4NjYE4z9_Lvw9gfCglKGNWGct_9rmokw_Rhcg1aXg9BLC8xNBEKjqkICrhV4w-CVXuuGRpPcL5AZ_PPnzyJnidS9sOjoAQnTblcyqmePSCWa7BZl-ogXt6WkNGSjCorhpUOObcQkUO6hSbC01J1apihtVf-zKTXMxeKmIWjog529aGgXUao2d5LxBhSJRTbjlKLXCGUQQ9bY4ha7U';

const IMG_HDPE_TERMOFUSION =
  'https://lh3.googleusercontent.com/aida/ALJJyrAdBEy9vsyIE0T1cUUPRcvgRpoUVWz8gXLmVkXG5Fa-wefVpYOOA2BtVrRu6ctLmSC1Zq3kXBLKgiENqP7JpSPOriAoXDxcvtL8fG5-N9S4Dwar2eqI_uBmYp_hBhuO4JyzBYQHwehhsQuTPCtZokLThHk1GGJ8OObU_JOXrz4t1-4CmgK9h_4PA8tYmN4i7-7sQqTcEDyqp9tP7g002FjQ4g-RRTssVp_scFfq9XQeU-b8pFQZk9V83KVJ6mb7rLi0lT0';

const IMG_HDPE_LAMINA =
  'https://lh3.googleusercontent.com/aida/ALJJyrAYjXTdIwpTx28Lf8drr_2xIhbBssY0sIiSKuMaI375cryP1s-aRx9qF7no3z9WtBdqUAA8K56rK5X9CKx4CQrhFab3QsJr8fnu1b5fsfN-SgjAPZ9zyRkf0g7kz758xw9ZCyFMT3rRIzHs5jvEpcJrCYrGf937e9eTM5_s72Kt2Jeu-gUnGjIHijIsIjF0F6KMzLy51PSw1G1R2NW_AwEMicP_UNfYeiIQtvCzEqCs7YeVOFJpf8D8BjrKwzfe';

const IMG_HDPE_INSPECCION =
  'https://lh3.googleusercontent.com/aida/ALJJyrDalMRyd9ULCFZXPy1oHgvYZcqR9dJcIdw8mzzDlNUvNOhREn86ngEidvcmnL4bJ5cnlSWR80KFWwTJ6D-aiHfDghsHgSiCqvuNKel-Zffef39lPY6cexXT-SzNKyZTh5ksYWFz0agiHAir_Fp3fm-0a8LQUnZ5eWd38Jscmet6hZMwa5M8LxYowQuEFlPe_iSEQXAr2NiAPIBZTYZHHDM-VKOnduTtH2aU4eSmlOQM1Lw6mrmkNPKeXfdPzRTpH92GWA';

const IMG_BARANDA =
  'https://lh3.googleusercontent.com/aida/ALJJyrAvVTjNFnw69xdJpVPxwcTkPz9cXbJxTAMxttMRedNDzOECwnVnse5pIfsqa4opmkWtFeImLodbj6i7AKmNW9LfQPGVxFtMAi38ITWRJJKwhV7rvfDtvAS6tXJpjtQ11atESW6ARYvc_zn9APYx04Bh0gYndLk7ciin1TgDnirTxAVNRb3l2GEBT-kOwJ-W25XEVu1noa9BMRYbHRYOL3MFABn6rIHvwzvJqvr9UtpMUp-RPDtGqzy6gJns';

const IMG_GALPON =
  'https://lh3.googleusercontent.com/aida/ALJJyrDS4p5ERTSljv-Nzlj9apIt0GsU_8tsoOsLtbvOB9c0DlQfEk6jA4sxah8yjPaXCUNj74rxTan5reFiBvb9AJrBAOoYRuwMrsdy3o6JJZptFUglOQNzbov1KubRQbph99BKFT9iuAA3qiMvi5cRUIKiJxHeom7jxu3rR9U1EwLdyMzeMGP5n5f5_txFbPGWyY5RmlEdy31MI2ot4RFJfd7U3vyD37a4ebhx8NMXcLtMPq07uo6sJJC-UY8';

const IMG_MURO =
  'https://lh3.googleusercontent.com/aida/ALJJyrBFD0SrKel3PYHhxlEXvlpk3R9YdAxx885i69dfZCKIgwm6wbrpx3sEsiHXevQGGYNeQ3eyLSg7NZvdT_4w4bnpi_DFzAIq4IGzj8e-ZE1z6oNShPLxI-nYj9BHam1PXSkRfBliO6_3-VNUPg0hYTr4d_q2qXqNwDoFBGlwWCEvv8gJSBUgupT1oQAab934EMMuEHTo7gMFYaccUqdc42woSu57F-yWlYk69QAf5jgezawH9DZTwGfL';

const IMG_COLEGIO =
  'https://lh3.googleusercontent.com/aida/ALJJyrCl1cH06Tfu48wVCOA5w5RcZXKMWBznaQK0fZMsaLxlNTEjHrQu1QggMk34mQThwwLq_PNZrQvavLptrj8CezVgIwxkYwpRMtueTX-AqyRKHLWns7kecl0o6nkmsBobe_blVcQ7dki557RY7_k5GnDuodI4fIm2UoVKBpXrpfd6vaVJ8_A-uMilXcwbsiQMCTEf-E2LE8WGhtG8lDLzmHbJYd2U4QuQVnV4O-CopwLFG9OqY_A6BSWbGg9g';

const IMG_MULTICANCHA =
  'https://lh3.googleusercontent.com/aida/ALJJyrBQfQ-_nC-tNkhWbc8Ytd9SkW0e302Y5EdIfEDTuWymPmKF99Sk7qIMa3T5Yld-HyPLIxOYfVq6UxOJai_30akPEHVTPGa6ho-2KLn0SRGuOqweR_YisazINg3OuMNcNOihaz8cDopnSZN5iqUinivbv1qzsGLz-cWCz_Es7rtAKFB9oyzqjWFPW7IqyPyhWCdvmotFdZ7m3Wy3rPTurM3RjaP_1-GTi58adGGfRLHZkOuB4QlPKqJmva-HF--IDg';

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
    image: IMG_HDPE_MAIN,
    imageAlt: 'Soldadura de tubería y lámina HDPE en Minera Lomas Bayas',
    gallery: [
      {
        src: IMG_HDPE_MAIN,
        alt: 'Soldadura de tubería y lámina HDPE en Minera Lomas Bayas',
        caption: 'Unión de tubería HDPE de gran diámetro mediante equipo de termofusión en faena.',
        thumbLabel: 'Línea principal HDPE',
      },
      {
        src: IMG_HDPE_TERMOFUSION,
        alt: 'Equipo de termofusión uniendo tuberías HDPE en faena minera',
        caption: 'Proceso de termofusión controlada para tuberías HDPE hasta 630 mm.',
        thumbLabel: 'Termofusión en faena',
      },
      {
        src: IMG_HDPE_LAMINA,
        alt: 'Instalación y soldadura de lámina HDPE en piscina de contención',
        caption: 'Instalación y soldadura de láminas HDPE para revestimiento industrial.',
        thumbLabel: 'Soldadura de láminas',
      },
      {
        src: IMG_HDPE_INSPECCION,
        alt: 'Tendido de tubería HDPE con uniones por electrofusión en zanja minera',
        caption: 'Tendido de líneas de piping y uniones por electrofusión en terreno.',
        thumbLabel: 'Línea y electrofusión',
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
    image: IMG_BARANDA,
    imageAlt: 'Instalación de baranda de balsa en Lomas Bayas',
    gallery: [
      {
        src: IMG_BARANDA,
        alt: 'Instalación de baranda de balsa en Lomas Bayas',
        caption: 'Baranda perimetral de seguridad instalada en balsa operativa en Lomas Bayas.',
        thumbLabel: 'Montaje de baranda',
      },
      {
        src: IMG_HDPE_LAMINA,
        alt: 'Área de piscina industrial con revestimiento HDPE',
        caption: 'Vista del perímetro de contención y acceso seguro al sector de balsa.',
        thumbLabel: 'Área de contención',
      },
      {
        src: IMG_HDPE_INSPECCION,
        alt: 'Líneas de conducción asociadas a la balsa operativa',
        caption: 'Integración con líneas de conducción y operación en faena minera.',
        thumbLabel: 'Piping asociado',
      },
      {
        src: ABOUT_MEDIA.image,
        alt: 'Revisión técnica de planos en terreno',
        caption: 'Supervisión y validación técnica en terreno previo a la entrega operativa.',
        thumbLabel: 'Control en terreno',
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
    image: IMG_GALPON,
    imageAlt: 'Construcción de galpón metálico en Alto Hospicio',
    gallery: [
      {
        src: IMG_GALPON,
        alt: 'Construcción de galpón metálico en Alto Hospicio',
        caption: 'Estructura principal y cubierta de galpón metálico industrial en Alto Hospicio.',
        thumbLabel: 'Estructura general',
      },
      {
        src: IMG_MURO,
        alt: 'Ejecución de obra gruesa y hormigón armado',
        caption: 'Obras civiles de soporte, fundaciones y elementos estructurales de hormigón.',
        thumbLabel: 'Obra gruesa y radier',
      },
      {
        src: ABOUT_MEDIA.image,
        alt: 'Supervisión de planos de ingeniería y montaje',
        caption: 'Coordinación de ingeniería de detalle y supervisión de montaje estructural.',
        thumbLabel: 'Supervisión técnica',
      },
      {
        src: HERO_MEDIA.image,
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
    image: IMG_MURO,
    imageAlt: 'Muro de contención de hormigón armado',
    gallery: [
      {
        src: IMG_MURO,
        alt: 'Muro de contención de hormigón armado',
        caption: 'Muro estructural de hormigón armado terminado y habilitado para carga.',
        thumbLabel: 'Muro estructural',
      },
      {
        src: IMG_GALPON,
        alt: 'Integración de obras civiles estructurales en plataforma',
        caption: 'Integración del perímetro contenido con infraestructura industrial.',
        thumbLabel: 'Plataforma operativa',
      },
      {
        src: ABOUT_MEDIA.image,
        alt: 'Control de especificaciones y planos estructurales',
        caption: 'Verificación de niveles, plomos y especificaciones de diseño estructural.',
        thumbLabel: 'Verificación técnica',
      },
      {
        src: HERO_MEDIA.image,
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
    image: IMG_COLEGIO,
    imageAlt: 'Remodelación de infraestructura en Colegio Mamiña',
    gallery: [
      {
        src: IMG_COLEGIO,
        alt: 'Remodelación de infraestructura en Colegio Mamiña',
        caption: 'Mejoramiento de infraestructura y terminaciones en Colegio Mamiña.',
        thumbLabel: 'Fachada y recintos',
      },
      {
        src: IMG_MULTICANCHA,
        alt: 'Áreas deportivas y espacios comunitarios renovados',
        caption: 'Rehabilitación de espacios exteriores y superficies de uso comunitario.',
        thumbLabel: 'Espacios exteriores',
      },
      {
        src: IMG_MURO,
        alt: 'Refuerzos estructurales y obras civiles complementarias',
        caption: 'Ejecución de elementos civiles complementarios para mayor durabilidad.',
        thumbLabel: 'Obras complementarias',
      },
      {
        src: ABOUT_MEDIA.image,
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
    image: IMG_MULTICANCHA,
    imageAlt: 'Pintura epóxica de multicancha para la Municipalidad de Arica',
    gallery: [
      {
        src: IMG_MULTICANCHA,
        alt: 'Pintura epóxica de multicancha para la Municipalidad de Arica',
        caption: 'Recubrimiento epóxico terminado con demarcación deportiva reglamentaria.',
        thumbLabel: 'Superficie terminada',
      },
      {
        src: IMG_COLEGIO,
        alt: 'Infraestructura municipal y educacional intervenida',
        caption: 'Acabados de alta resistencia para uso comunitario intensivo.',
        thumbLabel: 'Terminaciones',
      },
      {
        src: IMG_MURO,
        alt: 'Preparación de base de hormigón',
        caption: 'Acondicionamiento y reparación previa de la losa de hormigón.',
        thumbLabel: 'Base de hormigón',
      },
      {
        src: ABOUT_MEDIA.image,
        alt: 'Inspección final de calidad',
        caption: 'Verificación de adherencia, espesor y terminación previo a recepción.',
        thumbLabel: 'Recepción final',
      },
    ],
  },
];
