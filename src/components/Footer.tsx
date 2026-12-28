import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO, SERVICES } from '../data/siteData';
import type { HomeSectionId, PageRoute, ServiceName } from '../types';

interface FooterProps {
  onNavigateHomeSection: (section: HomeSectionId) => void;
  onNavigateRoute: (route: PageRoute, preselectedService?: ServiceName) => void;
}

export function Footer({ onNavigateHomeSection, onNavigateRoute }: FooterProps) {
  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-light-primary-container pb-24">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigateHomeSection('inicio')}
            className="cursor-pointer w-fit rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
            aria-label="Volver al inicio"
          >
            <BrandLogo variant="dark" />
          </button>
          <p className="font-body text-body-md text-light-on-primary-container max-w-xs">
            Construcción y servicios para el sector industrial y minero.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-light-on-primary">Servicios</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-primary-container">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('contact', service.title)}
                  className="cursor-pointer text-left hover:text-light-on-primary transition-colors duration-150 ease-out"
                >
                  {service.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-light-on-primary">Contacto</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-primary-container">
            <li>{COMPANY_INFO.contactPerson}</li>
            <li>
              <a
                href={COMPANY_INFO.phoneHref}
                className="hover:text-light-on-primary tabular-nums transition-colors duration-150 ease-out"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={COMPANY_INFO.emailHref}
                className="hover:text-light-on-primary break-all transition-colors duration-150 ease-out"
              >
                {COMPANY_INFO.email}
              </a>
            </li>
            <li>{COMPANY_INFO.address}</li>
            <li>Horario: {COMPANY_INFO.schedule}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-light-primary-container">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-light-on-primary-container">
          <span>{COMPANY_INFO.fullName} — Todos los derechos reservados.</span>
          <span>{COMPANY_INFO.scheduleLabel}</span>
        </div>
      </div>
    </footer>
  );
}
