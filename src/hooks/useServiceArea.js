import { useCallback, useEffect, useState } from 'react';
import { BAKERY_LOCATION, SERVICE_RADIUS_KM, distanceKm } from '../utils/serviceArea';

/** Checks the visitor's browser-reported location against the bakery's 15km delivery radius. */
export function useServiceArea() {
  const [status, setStatus] = useState('checking'); // checking | in | out | denied | unsupported
  const [distance, setDistance] = useState(null);

  const check = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setStatus('unsupported');
      return;
    }
    setStatus('checking');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const d = distanceKm(coords.latitude, coords.longitude, BAKERY_LOCATION.lat, BAKERY_LOCATION.lng);
        setDistance(d);
        setStatus(d <= SERVICE_RADIUS_KM ? 'in' : 'out');
      },
      () => setStatus('denied'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5 * 60 * 1000 }
    );
  }, []);

  useEffect(check, [check]);

  return { status, distance, retry: check };
}
