import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Navigation, Clock, ArrowRight, Compass } from 'lucide-react';
import {
  buildGoogleMapsDirectionsUrl,
  formatDistanceBadge,
} from '../config/destinationsData';

export default function NearbyDestinationsMap({
  destinations,
  origin,
  activeDestination,
  onSelectDestination,
  onOpenDetail,
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const layerGroupRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [origin.latitude, origin.longitude],
      zoom: 10,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 18,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, [origin.latitude, origin.longitude]);

  useEffect(() => {
    const map = mapRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    // Starting Location Marker (Rainforest Resort or Sakleshpur Reference)
    const originIcon = L.divIcon({
      className: 'rf-map-origin-icon',
      html: `<div style="display:flex;align-items:center;gap:6px;transform:translate(-50%,-50%);">
        <span style="display:flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:9999px;background:#E9D5AC;border:3px solid #10190F;box-shadow:0 0 18px rgba(233,213,172,0.9);"></span>
      </div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    const originMarker = L.marker([origin.latitude, origin.longitude], {
      icon: originIcon,
      zIndexOffset: 500,
    }).addTo(layerGroup);

    originMarker.bindTooltip(
      origin.hasExactResortCoordinates
        ? 'Rainforest Resort (Start)'
        : 'Sakleshpur Town (Starting Reference)',
      {
        direction: 'top',
        offset: [0, -10],
        className: 'rf-leaflet-tooltip',
      }
    );

    const boundsPoints = [[origin.latitude, origin.longitude]];

    destinations.forEach((dest, idx) => {
      const isSelected = activeDestination?.slug === dest.slug;
      boundsPoints.push([dest.latitude, dest.longitude]);

      const markerIcon = L.divIcon({
        className: 'rf-map-pin-icon',
        html: `<div style="transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;width:${
          isSelected ? '34px' : '28px'
        };height:${
          isSelected ? '34px' : '28px'
        };border-radius:9999px;background:${
          isSelected
            ? 'linear-gradient(135deg,#E9D5AC,#D9B77C)'
            : 'rgba(16,25,15,0.92)'
        };color:${isSelected ? '#08080B' : '#E9D5AC'};border:1.5px solid ${
          isSelected ? '#F8F4EF' : 'rgba(217,183,124,0.8)'
        };font-family:Georgia,serif;font-size:12px;font-weight:700;box-shadow:${
          isSelected
            ? '0 0 22px rgba(233,213,172,0.8)'
            : '0 4px 14px rgba(8,8,11,0.75)'
        };cursor:pointer;">${idx + 1}</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });

      const marker = L.marker([dest.latitude, dest.longitude], {
        icon: markerIcon,
        zIndexOffset: isSelected ? 450 : 200,
      }).addTo(layerGroup);

      marker.bindTooltip(
        `${dest.name} (${formatDistanceBadge(dest.distanceKm, dest.isEstimate)})`,
        {
          direction: 'top',
          offset: [0, -14],
          className: 'rf-leaflet-tooltip',
        }
      );

      marker.on('click', () => {
        onSelectDestination(dest);
      });

      if (isSelected) {
        L.polyline(
          [
            [origin.latitude, origin.longitude],
            [dest.latitude, dest.longitude],
          ],
          {
            color: '#D9B77C',
            weight: 2,
            opacity: 0.75,
            dashArray: '6 8',
          }
        ).addTo(layerGroup);
      }
    });

    if (boundsPoints.length > 1) {
      map.fitBounds(boundsPoints, { padding: [36, 36], maxZoom: 11 });
    }
  }, [destinations, origin, activeDestination, onSelectDestination]);

  const focused = activeDestination || destinations[0];

  return (
    <div className="mt-14 sm:mt-16 rounded-2xl glass-dark gold-border-glow overflow-hidden">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#D9B77C]/20 px-5 sm:px-7 py-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D9B77C]">
            <Compass className="h-3.5 w-3.5" />
            <span>Interactive Route Map</span>
          </span>
          <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#F8F4EF]">
            Find Your Next Adventure
          </h3>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D9B77C]/30 bg-[#08080B]/60 px-3.5 py-1.5 text-[11px] text-[#E9D5AC]/90">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E9D5AC] shadow-[0_0_8px_rgba(233,213,172,0.9)]" />
          <span>
            {origin.hasExactResortCoordinates
              ? 'Start: Rainforest Resort'
              : 'Start: Sakleshpur Town (Approx. Reference)'}
          </span>
        </div>
      </div>

      {/* Map + Selected Destination Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive Map Canvas */}
        <div className="relative lg:col-span-7 h-[320px] sm:h-[400px] lg:h-[440px] bg-[#08080B]">
          <div ref={mapContainerRef} className="h-full w-full z-10" />
        </div>

        {/* Clickable Markers Index & Active Preview */}
        <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#D9B77C]/20 bg-[#08080B]/70 p-5 sm:p-6 space-y-5">
          {/* Quick Marker Selector */}
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9B77C]">
              Click a Marker or Place
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-1">
              {destinations.map((dest, idx) => {
                const isSelected = focused?.slug === dest.slug;
                return (
                  <button
                    key={dest.slug}
                    type="button"
                    onClick={() => onSelectDestination(dest)}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#E9D5AC]/75 bg-[#25152D]/70 text-[#F8F4EF]'
                        : 'border-[#D9B77C]/20 bg-[#10190F]/45 text-[#F8F4EF]/80 hover:border-[#D9B77C]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                          isSelected
                            ? 'bg-[#D9B77C] text-[#08080B]'
                            : 'border border-[#D9B77C]/50 text-[#E9D5AC]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="truncate text-xs sm:text-sm font-medium">
                        {dest.name}
                      </span>
                    </div>
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[#D9B77C]">
                      {dest.isEstimate ? `~${dest.distanceKm} km` : `${dest.distanceKm} km`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Destination Card */}
          {focused && (
            <div className="rounded-xl border border-[#D9B77C]/30 bg-gradient-to-br from-[#10190F]/90 to-[#25152D]/60 p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9B77C]">
                    {focused.category}
                  </span>
                  <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#F8F4EF]">
                    {focused.name}
                  </h4>
                </div>
                <span className="shrink-0 rounded-full border border-[#D9B77C]/50 bg-[#08080B]/70 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E9D5AC]">
                  {formatDistanceBadge(focused.distanceKm, focused.isEstimate)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#E9D5AC]/85">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#D9B77C]" />
                  {focused.isEstimate
                    ? 'Est. from Sakleshpur town'
                    : 'From Rainforest Resort'}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#D9B77C]" />
                  {focused.durationText}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenDetail(focused)}
                  className="btn-outline-gold flex-1 rounded-md px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={buildGoogleMapsDirectionsUrl(focused, origin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury-gold flex-1 rounded-md px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-1.5"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
