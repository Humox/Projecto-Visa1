import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map,
  Pin,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Loader2, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export interface ResolvedPlaceInfo {
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number };
  placeId?: string;
}

interface FooterMapProps {
  apiKey?: string;
  searchQuery: string;
  fallbackMapsUrl: string;
  onPlaceResolved?: (place: ResolvedPlaceInfo) => void;
}

function isQuotaError(error: unknown): boolean {
  const text = String(error ?? '');
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('QuotaExceededError') ||
    text.includes('OverQuotaMapError') ||
    text.includes('429')
  );
}

function buildMapsUrl(place: ResolvedPlaceInfo | null, fallbackMapsUrl: string): string {
  if (!place) return fallbackMapsUrl;
  const params = new URLSearchParams({
    api: '1',
    query: place.formattedAddress,
  });
  if (place.placeId) {
    params.set('query_place_id', place.placeId);
  }
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

function FallbackLocationCard({
  mapsUrl,
  addressLabel,
}: {
  mapsUrl: string;
  addressLabel: string;
}) {
  return (
    <div className="w-full h-[240px] rounded-md border border-light-on-primary-container/25 bg-light-primary-container flex flex-col items-center justify-center gap-gutter-sm p-gutter-md text-center">
      <MapPin className="w-7 h-7 text-safety-orange shrink-0" aria-hidden="true" />
      <div className="flex flex-col gap-0.5">
        <span className="font-label text-label-md text-light-on-primary">{addressLabel}</span>
        <span className="font-body text-body-sm text-light-on-primary-container">
          {COMPANY_INFO.fullName}
        </span>
      </div>
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-sm hover:bg-light-surface hover:text-light-primary transition-colors duration-150"
      >
        <span>Ver en Google Maps</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}

function InteractiveLocationMap({
  searchQuery,
  fallbackMapsUrl,
  onPlaceResolved,
}: Omit<FooterMapProps, 'apiKey'>) {
  const placesLib = useMapsLibrary('places');
  const [place, setPlace] = useState<ResolvedPlaceInfo | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    const findPlace = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: searchQuery,
          fields: ['id', 'displayName', 'formattedAddress', 'location'],
          language: 'es',
          region: 'CL',
          maxResultCount: 1,
        });

        if (cancelled) return;

        const first = places?.[0];
        if (!first?.location) {
          setStatus('error');
          return;
        }

        const resolved: ResolvedPlaceInfo = {
          displayName: first.displayName || COMPANY_INFO.address,
          formattedAddress: first.formattedAddress || searchQuery,
          location: first.location.toJSON(),
          placeId: first.id,
        };
        setPlace(resolved);
        setStatus('ready');
        onPlaceResolved?.(resolved);
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setStatus('error');
      }
    };

    void findPlace();

    return () => {
      cancelled = true;
    };
  }, [placesLib, searchQuery, onPlaceResolved]);

  if (status === 'loading') {
    return (
      <div className="w-full h-[240px] rounded-md border border-light-on-primary-container/25 bg-light-primary-container flex flex-col items-center justify-center gap-gutter-xs text-light-on-primary-container">
        <Loader2 className="w-6 h-6 animate-spin text-safety-orange" aria-hidden="true" />
        <span className="font-body text-body-sm">Cargando mapa de ubicación…</span>
      </div>
    );
  }

  if (status === 'error' || !place) {
    return (
      <FallbackLocationCard mapsUrl={fallbackMapsUrl} addressLabel={searchQuery} />
    );
  }

  const placeMapsUrl = buildMapsUrl(place, fallbackMapsUrl);

  return (
    <div className="w-full h-[240px] rounded-md overflow-hidden border border-light-on-primary-container/25 bg-light-primary-container">
      <Map
        defaultCenter={place.location}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        gestureHandling="cooperative"
        streetViewControl={true}
        mapTypeControl={false}
        fullscreenControl={true}
        className="w-full h-full"
      >
        <AdvancedMarker
          position={place.location}
          title={`${COMPANY_INFO.fullName} — ${place.formattedAddress}`}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin background="#E85D04" borderColor="#0F223D" glyphColor="#FFFFFF" />
        </AdvancedMarker>

        {infoOpen && (
          <InfoWindow
            position={place.location}
            pixelOffset={[0, -38]}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="text-light-on-surface pr-2 max-w-[200px]">
              <p className="font-headline text-label-md text-light-primary leading-snug">
                {COMPANY_INFO.fullName}
              </p>
              <p className="font-body text-body-sm text-steel-gray mt-0.5 leading-snug">
                {place.formattedAddress}
              </p>
              <a
                href={placeMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-1.5 font-label text-label-sm text-light-secondary hover:underline"
              >
                <span>Ver en Google Maps</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </Map>
    </div>
  );
}

export function FooterMap({
  apiKey,
  searchQuery,
  fallbackMapsUrl,
  onPlaceResolved,
}: FooterMapProps) {
  if (!apiKey) {
    return (
      <FallbackLocationCard mapsUrl={fallbackMapsUrl} addressLabel={searchQuery} />
    );
  }

  return (
    <APIProvider apiKey={apiKey} language="es" region="CL">
      <InteractiveLocationMap
        searchQuery={searchQuery}
        fallbackMapsUrl={fallbackMapsUrl}
        onPlaceResolved={onPlaceResolved}
      />
    </APIProvider>
  );
}
