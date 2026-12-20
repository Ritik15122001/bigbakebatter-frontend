import { useContentStore } from '../store/contentStore';
import { FESTIVAL_PRESETS } from './presets';

/** End-of-day so an end date of "12 Nov" stays live for the whole of 12 Nov. */
function endOfDay(d) {
  const x = new Date(d);
  x.setHours(23, 59, 59, 999);
  return x;
}

const COPY_FIELDS = ['greeting', 'headline', 'sub', 'cta'];

/**
 * The active festival config, or null. Active only when the admin enabled it,
 * the preset is known, and now is within the optional start/end dates.
 * Banner text that is blank — or is still another festival's default wording
 * (e.g. the preset was switched without rewriting it) — shows this festival's own.
 */
export function useFestival() {
  const festival = useContentStore((s) => s.settings?.festival);
  if (!festival?.enabled) return null;
  const preset = FESTIVAL_PRESETS[festival.preset];
  if (!preset) return null;
  const now = new Date();
  if (festival.startsAt && now < new Date(festival.startsAt)) return null;
  if (festival.endsAt && now > endOfDay(festival.endsAt)) return null;

  const others = Object.values(FESTIVAL_PRESETS).filter((p) => p.key !== preset.key);
  const text = Object.fromEntries(
    COPY_FIELDS.map((k) => {
      const v = festival[k];
      return [k, !v || others.some((p) => p.copy[k] === v) ? preset.copy[k] : v];
    })
  );

  const effects = { banner: true, garland: true, lights: true, fireworks: true, palette: true, ...festival.effects };
  for (const k of Object.keys(effects)) if (!preset.supports[k]) effects[k] = false;
  return { ...festival, ...text, effects, preset };
}
