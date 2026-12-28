import { useCallback, useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { FooterMap, type ResolvedPlaceInfo } from './FooterMap';
import { COMPANY_INFO, SERVICES } from '../data/siteData';
import type { HomeSectionId, PageRoute, ServiceName } from '../types';

interface FooterProps {
  onNavigateHomeSection: (section: HomeSectionId) => void;
  onNavigateRoute: (route: PageRoute, preselectedService?: ServiceName) => void;
}

export function Footer({ onNavigateHomeSection, onNavigateRoute }: FooterProps) {
  const mapQuery = `${COMPANY_INFO.address}, Iquique, Chile`;
  const fallbackMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    mapQuery
  )}`;
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlaceInfo | null>(null);

  const handlePlaceResolved = useCallback((place: ResolvedPlaceInfo) => {
    setResolvedPlace(place);
  }, []);

  const googleMapsUrl = resolvedPlace
    ? `https://www.google.com/maps/search/?${new URLSearchParams({
        api: '1',
        query: resolvedPlace.formattedAddress,
        ...(resolvedPlace.placeId ? { query_place_id: resolvedPlace.placeId } : {}),
      }).toString()}`
    : fallbackMapsUrl;

  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-light-primary-container pb-24">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-3 flex flex-col gap-gutter-md">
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

        <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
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

        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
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

        <div className="md:col-span-2 lg:col-span-4 flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-light-on-primary">Ubicación</h3>
          <FooterMap
            apiKey={mapsApiKey}
            searchQuery={mapQuery}
            fallbackMapsUrl={fallbackMapsUrl}
            onPlaceResolved={handlePlaceResolved}
          />

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-primary-container hover:text-light-on-primary transition-colors duration-150"
          >
            <MapPin className="w-3.5 h-3.5 text-safety-orange shrink-0" aria-hidden="true" />
            <span>
              Abrir {resolvedPlace?.formattedAddress ?? `${COMPANY_INFO.address}, Iquique`} en
              Google Maps
            </span>
            <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
          </a>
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
