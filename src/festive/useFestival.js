import { useContentStore } from '../store/contentStore';
import { FESTIVAL_PRESETS } from './presets';

/** End-of-day so an end date of "12 Nov" stays live for the whole of 12 Nov. */
function endOfDay(d) {
  const x = new Date(d);
  x.setHours(23, 59, 59, 999);
  return x;
}

/**
 * The active festival config, or null. Active only when the admin enabled it,
 * the preset is known, and now is within the optional start/end dates.
 */
export function useFestival() {
  const festival = useContentStore((s) => s.settings?.festival);
  if (!festival?.enabled) return null;
  const preset = FESTIVAL_PRESETS[festival.preset];
  if (!preset) return null;
  const now = new Date();
  if (festival.startsAt && now < new Date(festival.startsAt)) return null;
  if (festival.endsAt && now > endOfDay(festival.endsAt)) return null;
  return { ...festival, effects: { banner: true, garland: true, lights: true, fireworks: true, palette: true, ...festival.effects }, preset };
}
