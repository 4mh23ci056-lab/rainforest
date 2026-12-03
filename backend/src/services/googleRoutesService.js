import { SAKLESHPUR_TOWN_REFERENCE } from '../config/defaultDestinations.js';

const CACHE_TTL_MS = 15 * 60 * 1000;
let cachedResult = null;

function formatDurationSeconds(durationStr) {
  if (!durationStr) return null;
  const seconds = Number.parseInt(String(durationStr).replace('s', ''), 10);
  if (!Number.isFinite(seconds) || seconds <= 0) return null;
  const totalMinutes = Math.round(seconds / 60);
  if (totalMinutes < 60) {
    return `${totalMinutes} mins`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} hr ${mins} mins` : `${hours} hr`;
}

export function getOriginConfiguration() {
  const lat = Number.parseFloat(process.env.RESORT_LATITUDE);
  const lng = Number.parseFloat(process.env.RESORT_LONGITUDE);
  const hasExactCoords = Number.isFinite(lat) && Number.isFinite(lng);
  const address = (process.env.RESORT_ORIGIN_ADDRESS || '').trim();
  const hasApiKey = Boolean((process.env.GOOGLE_MAPS_API_KEY || '').trim());

  if (hasExactCoords) {
    return {
      hasExactCoords: true,
      hasApiKey,
      latitude: lat,
      longitude: lng,
      address: address || 'Rainforest Resort, Sakleshpur, Karnataka, India',
      label: 'Rainforest Resort, Sakleshpur',
    };
  }

  return {
    hasExactCoords: false,
    hasApiKey,
    latitude: SAKLESHPUR_TOWN_REFERENCE.latitude,
    longitude: SAKLESHPUR_TOWN_REFERENCE.longitude,
    address,
    label: SAKLESHPUR_TOWN_REFERENCE.label,
  };
}

/**
 * Enriches destinations with live driving distance & duration using the
 * Google Maps Routes API (computeRouteMatrix) when GOOGLE_MAPS_API_KEY and
 * exact resort coordinates (RESORT_LATITUDE & RESORT_LONGITUDE) are configured.
 * Otherwise, clearly marks distances as estimates from Sakleshpur town.
 */
export async function enrichDestinationsWithRoutes(destinations) {
  const origin = getOriginConfiguration();

  if (!origin.hasApiKey || !origin.hasExactCoords || destinations.length === 0) {
    return {
      origin: {
        label: SAKLESHPUR_TOWN_REFERENCE.label,
        latitude: SAKLESHPUR_TOWN_REFERENCE.latitude,
        longitude: SAKLESHPUR_TOWN_REFERENCE.longitude,
        hasExactResortCoordinates: origin.hasExactCoords,
        usesLiveRoutesApi: false,
      },
      destinations: destinations.map((dest) => ({
        ...dest,
        distanceKm: dest.approximateDistanceKm,
        durationText: dest.approximateDurationText,
        isEstimate: true,
        distanceSource: 'sakleshpur_estimate',
      })),
    };
  }

  const cacheKey = `${origin.latitude},${origin.longitude}:${destinations
    .map((d) => `${d.slug}:${d.latitude},${d.longitude}`)
    .join('|')}`;

  if (cachedResult && cachedResult.key === cacheKey && Date.now() < cachedResult.expiresAt) {
    return cachedResult.payload;
  }

  try {
    const body = {
      origins: [
        {
          waypoint: {
            location: {
              latLng: { latitude: origin.latitude, longitude: origin.longitude },
            },
          },
        },
      ],
      destinations: destinations.map((d) => ({
        waypoint: {
          location: {
            latLng: { latitude: d.latitude, longitude: d.longitude },
          },
        },
      })),
      travelMode: 'DRIVE',
      routingPreference: 'TRAFFIC_AWARE',
    };

    const response = await fetch(
      'https://routes.googleapis.com/distanceMatrix/v2:computeRouteMatrix',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': process.env.GOOGLE_MAPS_API_KEY.trim(),
          'X-Goog-FieldMask': 'originIndex,destinationIndex,distanceMeters,duration,status,condition',
        },
        body: JSON.stringify(body),
      }
    );

    if (!response.ok) {
      throw new Error(`Routes API responded with HTTP ${response.status}`);
    }

    const matrixRows = await response.json();
    const rowByIndex = new Map();
    if (Array.isArray(matrixRows)) {
      for (const row of matrixRows) {
        if (typeof row.destinationIndex === 'number') {
          rowByIndex.set(row.destinationIndex, row);
        }
      }
    }

    const enriched = destinations.map((dest, idx) => {
      const row = rowByIndex.get(idx);
      const hasRoute = row && row.condition === 'ROUTE_EXISTS' && typeof row.distanceMeters === 'number';
      if (hasRoute) {
        const km = Math.round((row.distanceMeters / 1000) * 10) / 10;
        const durationText = formatDurationSeconds(row.duration) || dest.approximateDurationText;
        return {
          ...dest,
          distanceKm: km,
          durationText,
          isEstimate: false,
          distanceSource: 'google_routes_api',
        };
      }
      return {
        ...dest,
        distanceKm: dest.approximateDistanceKm,
        durationText: dest.approximateDurationText,
        isEstimate: true,
        distanceSource: 'sakleshpur_estimate',
      };
    });

    const payload = {
      origin: {
        label: origin.label,
        latitude: origin.latitude,
        longitude: origin.longitude,
        hasExactResortCoordinates: true,
        usesLiveRoutesApi: true,
      },
      destinations: enriched,
    };

    cachedResult = { key: cacheKey, expiresAt: Date.now() + CACHE_TTL_MS, payload };
    return payload;
  } catch (error) {
    console.warn(`Google Maps Routes API fallback: ${error.message}`);
    return {
      origin: {
        label: SAKLESHPUR_TOWN_REFERENCE.label,
        latitude: SAKLESHPUR_TOWN_REFERENCE.latitude,
        longitude: SAKLESHPUR_TOWN_REFERENCE.longitude,
        hasExactResortCoordinates: origin.hasExactCoords,
        usesLiveRoutesApi: false,
      },
      destinations: destinations.map((dest) => ({
        ...dest,
        distanceKm: dest.approximateDistanceKm,
        durationText: dest.approximateDurationText,
        isEstimate: true,
        distanceSource: 'sakleshpur_estimate',
      })),
    };
  }
}
