import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Maximize2,
  X,
} from 'lucide-react';
import { COMPANY_INFO, PROJECTS } from '../data/siteData';
import type { ProjectItem, ServiceName } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailViewProps {
  project: ProjectItem;
  onBackToProjects: () => void;
  onGoHome: () => void;
  onSelectProject: (projectId: string) => void;
  onRequestQuote: (service: ServiceName) => void;
}

export function ProjectDetailView({
  project,
  onBackToProjects,
  onGoHome,
  onSelectProject,
  onRequestQuote,
}: ProjectDetailViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const slides = project.gallery;
  const activeSlide = slides[currentIndex] || slides[0];

  const relatedProjects = PROJECTS.filter((item) => item.id !== project.id).slice(0, 3);

  useEffect(() => {
    setCurrentIndex(0);
    setLightboxOpen(false);
  }, [project.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
      } else if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length, lightboxOpen]);

  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setCurrentIndex((prev) => (prev + 1) % slides.length);

  const scrollToGallery = () => {
    const el = document.getElementById('galeria');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Barra contextual de retorno y ruta */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"
          >
            <button
              type="button"
              onClick={onGoHome}
              className="cursor-pointer hover:text-light-primary transition-colors duration-150"
            >
              Inicio
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onBackToProjects}
              className="cursor-pointer hover:text-light-primary transition-colors duration-150"
            >
              Proyectos
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-light-primary">{project.title}</span>
          </nav>

          <button
            type="button"
            onClick={onBackToProjects}
            className="cursor-pointer inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a proyectos</span>
          </button>
        </div>
      </section>

      {/* Encabezado y ficha técnica */}
      <section className="bg-light-surface py-section-sm border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm text-light-on-surface-variant">
              <span className="text-light-secondary">{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-light-primary">
                <Clock className="w-3.5 h-3.5 text-light-secondary" aria-hidden="true" />
                {COMPANY_INFO.scheduleLabel}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
                {project.title}
              </h1>
              <p className="font-headline text-headline-sm text-steel-gray">{project.client}</p>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              {project.summary}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onRequestQuote(project.specialty)}
                className="cursor-pointer inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-150 ease-out"
              >
                Solicitar cotización
              </button>

              <button
                type="button"
                onClick={scrollToGallery}
                className="cursor-pointer inline-flex items-center justify-center px-gutter-lg py-3 rounded border border-light-primary bg-light-surface text-light-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out"
              >
                Ver galería de obra
              </button>
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
              <ClipboardList className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
              <h2 className="font-headline text-title-lg text-light-primary">Ficha técnica</h2>
            </div>

            <dl className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Faena / Mandante
                </dt>
                <dd className="font-body text-title-md text-light-primary">{project.client}</dd>
              </div>

              <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Categoría
                </dt>
                <dd className="font-body text-title-md text-light-primary">
                  {project.categoryLabel}
                </dd>
              </div>

              <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Especialidad
                </dt>
                <dd className="font-body text-title-md text-light-primary">{project.specialty}</dd>
              </div>

              <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Alcance técnico
                </dt>
                <dd className="font-body text-body-md text-light-on-surface">{project.scope}</dd>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Contacto directo
                </dt>
                <dd className="font-body text-body-md text-light-primary">
                  {COMPANY_INFO.contactPerson} —{' '}
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="tabular-nums underline hover:text-light-secondary transition-colors duration-150"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Galería fotográfica interactiva */}
      <section
        id="galeria"
        className="bg-light-surface-container-low py-section-sm md:py-section-lg border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-secondary">
                Registro en faena
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                Galería fotográfica
              </h2>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums px-gutter-sm">
                {currentIndex + 1} / {slides.length}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Fotografía anterior"
                className="cursor-pointer inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Siguiente fotografía"
                className="cursor-pointer inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <figure className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface">
            <div className="relative aspect-video w-full bg-light-primary overflow-hidden group">
              <ResilientImage
                src={activeSlide.src}
                alt={activeSlide.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Ampliar fotografía en pantalla completa"
                className="cursor-pointer absolute bottom-4 right-4 inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-light-primary/85 text-light-on-primary font-label text-label-sm border border-light-on-primary/25 hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary transition-colors duration-150"
              >
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
                <span>Ampliar</span>
              </button>
            </div>
            <figcaption className="px-gutter-lg py-gutter-md bg-light-surface border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-md text-light-primary">
                {activeSlide.caption}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                {project.client}
              </span>
            </figcaption>
          </figure>

          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md"
            role="list"
            aria-label="Miniaturas de la galería"
          >
            {slides.map((slide, idx) => {
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={`${project.id}-slide-${idx}`}
                  type="button"
                  aria-current={isCurrent ? 'true' : 'false'}
                  onClick={() => setCurrentIndex(idx)}
                  className={`cursor-pointer text-left rounded-md overflow-hidden bg-light-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ${
                    isCurrent
                      ? 'border-2 border-light-secondary'
                      : 'border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <div className="aspect-video w-full overflow-hidden bg-light-surface-container-low">
                    <ResilientImage
                      src={slide.src}
                      alt={slide.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-gutter-sm py-2">
                    <span className="font-label text-label-sm text-light-primary line-clamp-1">
                      {slide.thumbLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Otros proyectos destacados */}
      <section className="bg-light-surface py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-secondary">
                Portafolio de obras
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                Otros proyectos destacados
              </h2>
            </div>

            <button
              type="button"
              onClick={onBackToProjects}
              className="cursor-pointer inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Ver todos los proyectos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {relatedProjects.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectProject(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(item.id);
                  }
                }}
                className="cursor-pointer group card-elevate h-full flex flex-col rounded-md border border-light-outline-variant bg-light-surface overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <div className="aspect-[4/3] w-full bg-light-surface-container-low overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                  <span className="font-label text-label-sm text-light-secondary">
                    {item.categoryLabel}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.client}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeSlide.alt}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-light-scrim/95 flex flex-col items-center justify-center p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between text-light-on-primary">
              <span className="font-label text-label-md tabular-nums">
                {currentIndex + 1} / {slides.length} · {project.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Cerrar vista ampliada"
                className="cursor-pointer inline-flex items-center justify-center w-11 h-11 rounded border border-light-on-primary/30 text-light-on-primary hover:bg-light-primary-container transition-colors duration-150"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-light-primary rounded-md overflow-hidden border border-light-on-primary/20">
              <ResilientImage
                src={activeSlide.src}
                alt={activeSlide.alt}
                loading="eager"
                className="w-full h-full object-contain bg-light-primary"
              />
              <button
                type="button"
                onClick={goPrev}
                aria-label="Fotografía anterior"
                className="cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded bg-light-primary/85 border border-light-on-primary/25 text-light-on-primary hover:bg-light-primary transition-colors duration-150"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Siguiente fotografía"
                className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded bg-light-primary/85 border border-light-on-primary/25 text-light-on-primary hover:bg-light-primary transition-colors duration-150"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-primary-container text-center">
              {activeSlide.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
