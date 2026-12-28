import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Eye,
  Flag,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import {
  ABOUT_MEDIA,
  COMPANY_INFO,
  HERO_MEDIA,
  PROJECT_FILTERS,
  PROJECTS,
  SERVICES,
} from '../data/siteData';
import type { ProjectCategory, ServiceName } from '../types';
import { QuoteForm } from './QuoteForm';
import { ResilientImage } from './ResilientImage';
import { ServiceIcon } from './ServiceIcon';

interface HomeViewProps {
  onSelectProject: (projectId: string) => void;
  onRequestServiceQuote: (service: ServiceName) => void;
  onOpenAboutServices: () => void;
}

export function HomeView({
  onSelectProject,
  onRequestServiceQuote,
  onOpenAboutServices,
}: HomeViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [preselectedService, setPreselectedService] = useState<string>('');

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((sec) => sec.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Portada */}
      <section id="inicio" className="relative w-full overflow-hidden bg-light-primary">
        <ResilientImage
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover hero-slow-zoom"
        />
        <div className="absolute inset-0 bg-light-scrim/75" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm md:py-section-lg min-h-[540px] md:min-h-[600px] flex flex-col justify-center">
          <div className="max-w-3xl flex flex-col items-start gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded bg-light-primary-container/90 border border-light-on-primary-container/25 text-light-on-primary">
              <Clock className="w-4 h-4 text-safety-orange shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm">{COMPANY_INFO.scheduleLabel}</span>
            </div>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Ingeniería y construcción para la industria y la minería
            </h1>

            <p className="font-body text-body-lg text-light-on-primary-container max-w-2xl text-pretty">
              Proyectos que se distinguen por su durabilidad, seguridad y diseño.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => scrollToSection('contacto')}
                className="cursor-pointer inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-150 ease-out"
              >
                Solicitar cotización
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('proyectos')}
                className="cursor-pointer inline-flex items-center justify-center px-gutter-lg py-3 rounded border border-light-on-primary bg-light-primary/60 text-light-on-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary transition-colors duration-150 ease-out"
              >
                Ver proyectos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Nosotros */}
      <section
        id="nosotros"
        className="reveal-section bg-light-surface py-section-sm md:py-section-lg border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-secondary">Nosotros</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
                Calidad, confianza y trabajo en equipo en cada faena
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Somos una constructora enfocada en la calidad y la confianza. Trabajamos en equipo
                con nuestros clientes, con arquitectos, ingenieros y supervisores industriales de
                amplia trayectoria.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
              <article className="card-elevate h-full p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <Flag className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-title-lg text-light-primary">Misión</h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Brindar proyectos de construcción que se distingan por su durabilidad, seguridad y
                  diseño, manteniendo una relación de confianza y satisfacción con nuestros
                  clientes.
                </p>
              </article>

              <article className="card-elevate h-full p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <Eye className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-title-lg text-light-primary">Visión</h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Establecer relaciones duraderas con nuestros clientes y ser la opción preferida en
                  el sector industrial, por nuestra solidez, transparencia y excelencia.
                </p>
              </article>
            </div>

            <button
              type="button"
              onClick={onOpenAboutServices}
              className="cursor-pointer w-fit inline-flex items-center gap-gutter-xs font-label text-label-md text-light-secondary hover:text-light-primary transition-colors duration-150"
            >
              <span>Conocer más sobre nosotros y servicios</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ResilientImage
                src={ABOUT_MEDIA.image}
                alt={ABOUT_MEDIA.alt}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section
        id="servicios"
        className="reveal-section bg-light-surface-container-low py-section-sm md:py-section-lg border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-secondary">
                Especialidades técnicas
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
                Servicios para la industria y la minería
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenAboutServices}
              className="cursor-pointer w-fit inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Ver detalle de servicios</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter-lg items-stretch">
            {SERVICES.map((service, idx) => {
              const colSpanClass = service.wide
                ? idx === SERVICES.length - 1
                  ? 'md:col-span-2 lg:col-span-3'
                  : 'lg:col-span-3'
                : 'lg:col-span-2';

              return (
                <article
                  key={service.id}
                  onClick={() => {
                    setPreselectedService(service.title);
                    scrollToSection('contacto');
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setPreselectedService(service.title);
                      scrollToSection('contacto');
                    }
                  }}
                  className={`cursor-pointer card-elevate ${colSpanClass} h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md border border-light-outline-variant bg-light-surface hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out`}
                >
                  <header className="flex flex-col gap-gutter-md">
                    <div className="w-12 h-12 rounded bg-light-surface-container flex items-center justify-center text-light-primary">
                      <ServiceIcon icon={service.icon} className="w-6 h-6" />
                    </div>
                    <h3 className="font-headline text-title-lg text-light-primary">
                      {service.title}
                    </h3>
                  </header>
                  <div className="flex flex-col gap-gutter-sm">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {service.description}
                    </p>
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        onRequestServiceQuote(service.title);
                      }}
                      className="w-fit inline-flex items-center gap-gutter-xs font-label text-label-md text-light-secondary hover:text-light-primary transition-colors duration-150"
                    >
                      <span>Cotizar especialidad</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proyectos destacados */}
      <section
        id="proyectos"
        className="reveal-section bg-light-surface py-section-sm md:py-section-lg border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-secondary">
                Experiencia en terreno
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
                Proyectos destacados
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filtrar proyectos por categoría"
              className="flex flex-wrap items-center gap-gutter-sm"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = selectedCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(filter.id)}
                    className={`cursor-pointer inline-flex items-center px-gutter-md py-gutter-sm rounded font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project.id);
                  }
                }}
                className="cursor-pointer group card-elevate h-full flex flex-col rounded-md border border-light-outline-variant bg-light-surface overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <div className="aspect-[4/3] w-full bg-light-surface-container-low overflow-hidden">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col justify-between gap-gutter-sm flex-1">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary">
                      {project.categoryLabel}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                      {project.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {project.client}
                    </p>
                  </div>
                  <div className="pt-gutter-xs inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                    <span>Ver ficha y galería</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section
        id="contacto"
        className="reveal-section bg-light-surface-container-low py-section-sm md:py-section-lg"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-secondary">
                Contacto directo
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
                Solicite su cotización técnica
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Atención continua para requerimientos en planta, faena minera y obras civiles.
              </p>
            </div>

            <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <User className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Contacto
                  </span>
                  <span className="font-body text-title-md text-light-primary">
                    {COMPANY_INFO.contactPerson}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Phone className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Teléfono
                  </span>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-body text-title-md text-light-primary hover:text-light-secondary tabular-nums transition-colors duration-150"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Mail className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Correo
                  </span>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="font-body text-title-md text-light-primary hover:text-light-secondary break-all transition-colors duration-150"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <MapPin className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Dirección
                  </span>
                  <span className="font-body text-title-md text-light-primary">
                    {COMPANY_INFO.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Clock className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Horario
                  </span>
                  <span className="font-body text-title-md text-light-primary">
                    {COMPANY_INFO.schedule}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg md:p-gutter-xl">
            <QuoteForm preselectedService={preselectedService} rows={4} />
          </div>
        </div>
      </section>
    </>
  );
}
