export type PageRoute = 'home' | 'about-services' | 'project-detail' | 'contact';

export type HomeSectionId = 'inicio' | 'nosotros' | 'servicios' | 'proyectos' | 'contacto';

export type ProjectCategory = 'all' | 'mineria' | 'obras-civiles' | 'educacional-municipal';

export type ServiceName =
  | 'Obras civiles'
  | 'Ingeniería de detalle'
  | 'Soldadura de HDPE'
  | 'Fibra de vidrio FRP'
  | 'Mantenimiento minero';

export interface ServiceItem {
  id: string;
  title: ServiceName;
  description: string;
  icon: 'foundation' | 'architecture' | 'plumbing' | 'layers' | 'precision_manufacturing';
  wide?: boolean;
}

export interface GallerySlide {
  src: string;
  alt: string;
  caption: string;
  thumbLabel: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  specialty: ServiceName;
  summary: string;
  scope: string;
  image: string;
  imageAlt: string;
  gallery: GallerySlide[];
}

export interface QuoteSubmission {
  id: string;
  createdAt: string;
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}
