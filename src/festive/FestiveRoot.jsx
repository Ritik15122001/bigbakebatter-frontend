import { useEffect } from 'react';
import { useFestival } from './useFestival';
import FestiveSky from './FestiveSky';

/**
 * Mounted once in App. Tags <html> with the active festival so the scoped
 * palette in styles/festive.css kicks in, and renders the ambient light layer.
 * Renders nothing — and leaves <html> untouched — when no festival is active.
 */
export default function FestiveRoot() {
  const festival = useFestival();
  const key = festival?.preset.key;
  const palette = festival?.effects.palette;

  useEffect(() => {
    if (!key) return undefined;
    const root = document.documentElement;
    root.dataset.festival = key;
    if (palette) root.dataset.festivalPalette = '';
    return () => {
      delete root.dataset.festival;
      delete root.dataset.festivalPalette;
    };
  }, [key, palette]);

  if (!festival) return null;
  if (!festival.effects.lights && !festival.effects.fireworks) return null;
  return <FestiveSky festival={festival} />;
}
