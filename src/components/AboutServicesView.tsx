import { ArrowRight, Clock, Eye, Flag } from 'lucide-react';
import { ABOUT_MEDIA, COMPANY_INFO, SERVICES } from '../data/siteData';
import type { ServiceName } from '../types';
import { ResilientImage } from './ResilientImage';
import { ServiceIcon } from './ServiceIcon';

interface AboutServicesViewProps {
  onRequestQuote: (service?: ServiceName) => void;
  onViewProjects: () => void;
}

export function AboutServicesView({
  onRequestQuote,
  onViewProjects,
}: AboutServicesViewProps) {
  return (
    <>
      {/* Encabezado institucional */}
      <section className="bg-light-primary text-light-on-primary py-section-sm border-b border-light-primary-container">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded bg-light-primary-container border border-light-on-primary-container/25 text-light-on-primary w-fit">
            <Clock className="w-4 h-4 text-safety-orange shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm">{COMPANY_INFO.scheduleLabel}</span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance max-w-3xl">
            Nosotros y servicios especializados
          </h1>

          <p className="font-body text-body-lg text-light-on-primary-container max-w-2xl text-pretty">
            Constructora enfocada en la calidad, seguridad y confianza para el sector industrial y
            minero.
          </p>
        </div>
      </section>

      {/* Sección Nosotros */}
      <section
        id="nosotros"
        className="bg-light-surface py-section-sm md:py-section-lg border-b border-light-outline-variant"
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
              <article className="h-full p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm">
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

              <article className="h-full p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm">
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
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ResilientImage
                src={ABOUT_MEDIA.image}
                alt={ABOUT_MEDIA.alt}
                loading="eager"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sección Servicios */}
      <section
        id="servicios"
        className="bg-light-surface-container-low py-section-sm md:py-section-lg border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-light-secondary">
              Especialidades técnicas
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              Servicios para la industria y la minería
            </h2>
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
                  className={`${colSpanClass} h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md border border-light-outline-variant bg-light-surface hover:border-light-primary transition-colors duration-150 ease-out`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    <header className="flex flex-col gap-gutter-md">
                      <div className="w-12 h-12 rounded bg-light-surface-container flex items-center justify-center text-light-primary">
                        <ServiceIcon icon={service.icon} className="w-6 h-6" />
                      </div>
                      <h3 className="font-headline text-title-lg text-light-primary">
                        {service.title}
                      </h3>
                    </header>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {service.description}
                    </p>
                  </div>
                  <footer className="pt-gutter-sm border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => onRequestQuote(service.title)}
                      className="cursor-pointer inline-flex items-center gap-gutter-xs font-label text-label-md text-light-secondary hover:text-light-primary transition-colors duration-150 ease-out"
                    >
                      <span>Solicitar cotización</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Llamado a la acción final */}
      <section className="bg-light-surface py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-sm text-light-secondary">
                {COMPANY_INFO.scheduleLabel}
              </span>
              <h2 className="font-headline text-headline-md text-light-primary text-balance">
                ¿Necesita cotizar obras civiles o mantenimiento en faena?
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Contacto directo con {COMPANY_INFO.contactPerson} al{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="tabular-nums underline hover:text-light-secondary"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>{' '}
                o mediante nuestro formulario de cotización.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
              <button
                type="button"
                onClick={() => onRequestQuote()}
                className="cursor-pointer inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-150 ease-out"
              >
                Solicitar cotización
              </button>

              <button
                type="button"
                onClick={onViewProjects}
                className="cursor-pointer inline-flex items-center justify-center px-gutter-lg py-3 rounded border border-light-primary bg-light-surface text-light-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out"
              >
                Ver proyectos
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
