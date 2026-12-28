import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map,
  Pin,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink } from 'lucide-react';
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

// Verified via Google Maps Places API (New) searchText for "Tomás Bonilla 2196, Iquique, Chile"
const VERIFIED_LOCATION: ResolvedPlaceInfo = {
  displayName: 'Tomás Bonilla B. 2196',
  formattedAddress: 'Tomás Bonilla B. 2196, 1101911 Iquique, Tarapacá, Chile',
  location: { lat: -20.2278507, lng: -70.1337447 },
};

const IFRAME_EMBED_URL =
  'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sTom%C3%A1s+Bonilla+2196,+Iquique,+Chile!6i16!3m1!1ses!5m1!1ses';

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

function buildMapsUrl(place: ResolvedPlaceInfo, fallbackMapsUrl: string): string {
  const params = new URLSearchParams({
    api: '1',
    query: place.formattedAddress || fallbackMapsUrl,
  });
  if (place.placeId) {
    params.set('query_place_id', place.placeId);
  }
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

function EmbeddedMapIframe() {
  return (
    <div className="w-full h-[240px] rounded-md overflow-hidden border border-light-on-primary-container/25 bg-light-surface">
      <iframe
        title={`Mapa de ubicación de ${COMPANY_INFO.fullName} — ${VERIFIED_LOCATION.formattedAddress}`}
        src={IFRAME_EMBED_URL}
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

function InteractiveLocationMap({
  searchQuery,
  fallbackMapsUrl,
  onPlaceResolved,
}: Omit<FooterMapProps, 'apiKey'>) {
  const placesLib = useMapsLibrary('places');
  const [place, setPlace] = useState<ResolvedPlaceInfo>(VERIFIED_LOCATION);
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    onPlaceResolved?.(VERIFIED_LOCATION);
  }, [onPlaceResolved]);

  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    const enrichPlace = async () => {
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
        if (!first?.location) return;

        const resolved: ResolvedPlaceInfo = {
          displayName: first.displayName || VERIFIED_LOCATION.displayName,
          formattedAddress: first.formattedAddress || VERIFIED_LOCATION.formattedAddress,
          location: first.location.toJSON(),
          placeId: first.id,
        };
        setPlace(resolved);
        onPlaceResolved?.(resolved);
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        // Keep displaying the live map centered on the verified location.
      }
    };

    void enrichPlace();

    return () => {
      cancelled = true;
    };
  }, [placesLib, searchQuery, onPlaceResolved]);

  const placeMapsUrl = buildMapsUrl(place, fallbackMapsUrl);

  return (
    <div className="w-full h-[240px] rounded-md overflow-hidden border border-light-on-primary-container/25 bg-light-surface">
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
  const [sdkFailed, setSdkFailed] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setSdkFailed(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    if (!apiKey || sdkFailed) {
      onPlaceResolved?.(VERIFIED_LOCATION);
    }
  }, [apiKey, sdkFailed, onPlaceResolved]);

  if (!apiKey || sdkFailed) {
    return <EmbeddedMapIframe />;
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="es"
      region="CL"
      onError={() => setSdkFailed(true)}
    >
      <InteractiveLocationMap
        searchQuery={searchQuery}
        fallbackMapsUrl={fallbackMapsUrl}
        onPlaceResolved={onPlaceResolved}
      />
    </APIProvider>
  );
}
