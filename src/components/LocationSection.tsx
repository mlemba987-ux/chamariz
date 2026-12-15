import {useCallback, useEffect, useRef, useState} from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiIsLoaded,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {Clock, ExternalLink, Info, MapPin, MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_CONFIG, buildWhatsAppUrl} from '../config/business';

interface LocationSectionProps {
  hasMapsApiKey: boolean;
}

interface ResolvedPlaceState {
  location: {lat: number; lng: number};
  displayName: string;
  formattedAddress: string | null;
  googleMapsURI: string | null;
}

interface InteractiveMapCanvasProps {
  googleMapsUrl: string;
  plusCodeQuery: string;
}

function InteractiveMapCanvas({googleMapsUrl, plusCodeQuery}: InteractiveMapCanvasProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infowindowOpen, setInfowindowOpen] = useState(true);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlaceState | null>(null);
  const [lookupFinished, setLookupFinished] = useState(false);

  const lastFetchedKeyRef = useRef<string | null>(null);

  const isLoaded = useApiIsLoaded();
  const loadingStatus = useApiLoadingStatus();

  useEffect(() => {
    if (!placesLib || !isLoaded) return;
    if (lastFetchedKeyRef.current === plusCodeQuery) return;
    lastFetchedKeyRef.current = plusCodeQuery;

    let cancelled = false;

    const resolvePlusCodeLocation = async () => {
      try {
        const primaryResponse = await placesLib.Place.searchByText({
          textQuery: plusCodeQuery,
          fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI'],
          language: 'pt',
          region: 'ao',
          maxResultCount: 1,
        });

        let matched = primaryResponse.places?.[0];

        if (!matched?.location) {
          const fallbackResponse = await placesLib.Place.searchByText({
            textQuery: `${BUSINESS_CONFIG.plusCode.code}, ${BUSINESS_CONFIG.address.city}, ${BUSINESS_CONFIG.address.country}`,
            fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI'],
            language: 'pt',
            region: 'ao',
            maxResultCount: 1,
          });
          matched = fallbackResponse.places?.[0];
        }

        if (cancelled) return;

        if (matched?.location) {
          const loc = {
            lat: matched.location.lat(),
            lng: matched.location.lng(),
          };
          setResolvedPlace({
            location: loc,
            displayName: matched.displayName || BUSINESS_CONFIG.businessName,
            formattedAddress: matched.formattedAddress ?? null,
            googleMapsURI: matched.googleMapsURI ?? null,
          });
          if (map) {
            map.panTo(loc);
            map.setZoom(16);
          }
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('429') ||
          msg.includes('OVER_QUERY_LIMIT')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      } finally {
        if (!cancelled) {
          setLookupFinished(true);
        }
      }
    };

    void resolvePlusCodeLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, isLoaded, plusCodeQuery, map]);

  const handleMarkerClick = useCallback(() => {
    setInfowindowOpen((prev) => !prev);
  }, []);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-[#0B0B0C]">
        <MapPin className="h-8 w-8 text-[#C9A96E] mb-3" strokeWidth={1.5} />
        <p className="font-editorial text-2xl text-[#F5F0E6]">
          {BUSINESS_CONFIG.address.streetAddress} · {BUSINESS_CONFIG.address.city}
        </p>
        <p className="mt-2 max-w-md text-sm text-[#8E867A]">
          Não foi possível carregar o mapa interativo neste momento. Utilize a ligação oficial
          abaixo para abrir o Plus Code {BUSINESS_CONFIG.plusCode.code} no Google Maps.
        </p>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 border border-[#C9A96E]/60 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors"
        >
          <span>Abrir no Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <>
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0B0B0C] text-sm text-[#8E867A]">
          A carregar mapa do Google Maps...
        </div>
      )}

      {resolvedPlace ? (
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={resolvedPlace.location}
          defaultZoom={16}
          gestureHandling="cooperative"
          disableDefaultUI={false}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{width: '100%', height: '100%'}}
        >
          <AdvancedMarker
            ref={markerRef}
            position={resolvedPlace.location}
            onClick={handleMarkerClick}
            title={resolvedPlace.displayName}
          >
            <Pin
              background="#C9A96E"
              borderColor="#0B0B0C"
              glyphColor="#0B0B0C"
              scale={1.15}
            />
          </AdvancedMarker>

          {infowindowOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={280}
              onCloseClick={() => setInfowindowOpen(false)}
            >
              <div className="p-1 text-[#0B0B0C]">
                <p className="font-semibold text-sm">{resolvedPlace.displayName}</p>
                <p className="text-xs text-neutral-700 mt-0.5">
                  {BUSINESS_CONFIG.address.streetAddress}, {BUSINESS_CONFIG.address.city}
                </p>
                <p className="text-[11px] text-neutral-500 mt-1">
                  Plus Code: {BUSINESS_CONFIG.plusCode.code}
                </p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-[#0B0B0C]">
          <MapPin className="h-8 w-8 text-[#C9A96E] mb-3" strokeWidth={1.5} />
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C9A96E]">
            {BUSINESS_CONFIG.address.streetAddress} · Plus Code {BUSINESS_CONFIG.plusCode.code}
          </p>
          <p className="mt-2 font-editorial text-2xl text-[#F5F0E6]">
            {BUSINESS_CONFIG.businessName}
          </p>
          <p className="mt-2 max-w-md text-sm text-[#8E867A]">
            {lookupFinished
              ? 'Não foi possível resolver automaticamente a localização via Places API neste ambiente. Nenhum marcador foi inventado; utilize o botão abaixo para abrir o Google Maps oficial.'
              : 'A consultar a localização no Google Maps...'}
          </p>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 border border-[#C9A96E]/60 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors"
          >
            <span>Abrir {BUSINESS_CONFIG.plusCode.code} no Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </>
  );
}

export function LocationSection({hasMapsApiKey}: LocationSectionProps) {
  const whatsappHref = buildWhatsAppUrl(BUSINESS_CONFIG.whatsapp.defaultMessage);
  const hasVerifiedSocials = Boolean(
    BUSINESS_CONFIG.facebook.url || BUSINESS_CONFIG.instagram.url,
  );

  return (
    <section id="localizacao" className="bg-[#131316] py-24 sm:py-32 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A96E]">
              Localização, Horários &amp; Contacto
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#F5F0E6] text-balance">
              Onde nos encontrar em Menongue.
            </h2>
          </div>

          <a
            href={BUSINESS_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 border border-[#C9A96E]/60 px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Abrir no Google Maps ({BUSINESS_CONFIG.plusCode.code})</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Mapa Google Maps via Plus Code sem coordenadas fabricadas */}
          <div className="lg:col-span-7 border border-white/10 bg-[#0B0B0C] overflow-hidden flex flex-col">
            <div className="relative w-full h-[380px] sm:h-[460px] flex-1">
              {hasMapsApiKey ? (
                <InteractiveMapCanvas
                  googleMapsUrl={BUSINESS_CONFIG.googleMapsUrl}
                  plusCodeQuery={BUSINESS_CONFIG.plusCode.searchQuery}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-[#0B0B0C]">
                  <MapPin className="h-8 w-8 text-[#C9A96E] mb-3" strokeWidth={1.5} />
                  <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E]">
                    Plus Code {BUSINESS_CONFIG.plusCode.code}
                  </p>
                  <p className="mt-2 font-editorial text-2xl text-[#F5F0E6]">
                    {BUSINESS_CONFIG.address.displayLabel}
                  </p>
                  <p className="mt-2 max-w-md text-sm text-[#8E867A]">
                    Consulte a localização no Google Maps através da referência complementar{' '}
                    {BUSINESS_CONFIG.plusCode.code}.
                  </p>
                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 border border-[#C9A96E]/60 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors"
                  >
                    <span>Ver no Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
            <div className="border-t border-white/10 px-5 py-3 text-xs text-[#8E867A] flex flex-wrap items-center justify-between gap-2">
              <span>Plus Code: {BUSINESS_CONFIG.plusCode.code}</span>
              <span>{BUSINESS_CONFIG.plusCode.note}</span>
            </div>
          </div>

          {/* Cartão único de morada, horários e contactos */}
          <div className="lg:col-span-5 border border-white/10 bg-[#0B0B0C] p-7 sm:p-9 flex flex-col justify-between space-y-7">
            <div>
              <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#C9A96E]">
                <MapPin className="h-4 w-4" />
                <span>Morada</span>
              </div>
              <p className="mt-2 font-editorial text-2xl text-[#F5F0E6]">
                {BUSINESS_CONFIG.address.streetAddress}
              </p>
              <p className="mt-0.5 text-sm text-[#C2B9AA]">
                {BUSINESS_CONFIG.address.city}, {BUSINESS_CONFIG.address.province},{' '}
                {BUSINESS_CONFIG.address.country}
              </p>
              <p className="mt-1.5 text-xs text-[#8E867A]">
                Referência Google Maps: Plus Code {BUSINESS_CONFIG.plusCode.code}
              </p>
            </div>

            {/* Horário publicado — sujeito a confirmação */}
            <div className="border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#C9A96E]">
                  <Clock className="h-4 w-4" />
                  <span>Horários</span>
                </div>
                <span className="text-[11px] uppercase tracking-[0.1em] text-[#8E867A]">
                  {BUSINESS_CONFIG.openingHours.label}
                </span>
              </div>

              <dl className="mt-4 space-y-1.5 text-sm">
                {BUSINESS_CONFIG.openingHours.days.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-baseline justify-between gap-4 py-0.5 border-b border-white/5 last:border-b-0"
                  >
                    <dt className="text-[#C2B9AA]">{item.day}</dt>
                    <dd
                      className={`tabular-nums text-right ${
                        item.isUnconfirmed ? 'text-[#8E867A] text-xs' : 'text-[#F5F0E6]'
                      }`}
                    >
                      {item.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#8E867A]">
                <Info className="h-3.5 w-3.5 text-[#C9A96E] shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.openingHours.sourceNote}</span>
              </p>
            </div>

            {/* Telefone, WhatsApp e ficha Google */}
            <div className="border-t border-white/10 pt-6 space-y-4">
              <div>
                <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#C9A96E]">
                  <Phone className="h-4 w-4" />
                  <span>Contacto Direto</span>
                </div>

                <p className="mt-2 text-lg font-medium text-[#F5F0E6] tabular-nums">
                  {BUSINESS_CONFIG.telephone.display}
                </p>
                <p className="mt-1 text-xs text-[#8E867A]">{BUSINESS_CONFIG.telephone.note}</p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BUSINESS_CONFIG.telephone.telHref}
                    className="flex min-h-11 items-center justify-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F5F0E6] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors whitespace-nowrap"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Ligar Agora</span>
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-center gap-2 bg-[#C9A96E] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0B0B0C] hover:bg-[#DFC28C] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#8E867A]">
                <a
                  href={BUSINESS_CONFIG.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C2B9AA] underline decoration-[#C9A96E]/50 underline-offset-4 hover:text-[#C9A96E]"
                >
                  <span>Perfil Google</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                {hasVerifiedSocials && (
                  <>
                    {BUSINESS_CONFIG.facebook.url && (
                      <a
                        href={BUSINESS_CONFIG.facebook.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#C2B9AA] underline decoration-[#C9A96E]/50 underline-offset-4 hover:text-[#C9A96E]"
                      >
                        <span>Facebook ({BUSINESS_CONFIG.facebook.pageName})</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {BUSINESS_CONFIG.instagram.url && (
                      <a
                        href={BUSINESS_CONFIG.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#C2B9AA] underline decoration-[#C9A96E]/50 underline-offset-4 hover:text-[#C9A96E]"
                      >
                        <span>Instagram ({BUSINESS_CONFIG.instagram.handle})</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
