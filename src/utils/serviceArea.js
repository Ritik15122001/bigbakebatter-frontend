// BigBakeBatter homemade-cake kitchen — delivery is only offered within this radius.
export const BAKERY_LOCATION = { lat: 28.5633075, lng: 77.4486963 };
export const SERVICE_RADIUS_KM = 15;

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

/** Great-circle distance between two lat/lng points, in kilometres. */
export function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function isWithinServiceArea(lat, lng) {
  return distanceKm(lat, lng, BAKERY_LOCATION.lat, BAKERY_LOCATION.lng) <= SERVICE_RADIUS_KM;
}
