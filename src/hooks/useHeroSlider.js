import { useEffect, useRef, useState } from 'react';

const SWIPE_MIN = 40; // px of horizontal travel that counts as a swipe

/**
 * Autoplay slider with hover-to-pause, matching the prototype's hero behaviour.
 * Spread `swipe` onto the slider element to change slides with a touch swipe.
 */
export function useHeroSlider(slideCount, intervalMs = 7000) {
  const [index, setIndex] = useState(0);
  const pausedRef = useRef(false);
  const touchRef = useRef(null);

  useEffect(() => {
    if (slideCount <= 1) return undefined;
    const id = setInterval(() => {
      if (!pausedRef.current) setIndex((i) => (i + 1) % slideCount);
    }, intervalMs);
    return () => clearInterval(id);
  }, [slideCount, intervalMs]);

  const goTo = (i) => setIndex(((i % slideCount) + slideCount) % slideCount);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);
  const setPaused = (v) => {
    pausedRef.current = v;
  };

  const swipe = {
    onTouchStart: (e) => {
      const t = e.touches[0];
      touchRef.current = { x: t.clientX, y: t.clientY };
      pausedRef.current = true;
    },
    onTouchEnd: (e) => {
      const start = touchRef.current;
      touchRef.current = null;
      pausedRef.current = false;
      if (!start || slideCount <= 1) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      // Mostly-vertical moves are page scrolls, not swipes.
      if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) next();
      else prev();
    },
    onTouchCancel: () => {
      touchRef.current = null;
      pausedRef.current = false;
    },
  };

  return { index, goTo, next, prev, setPaused, swipe };
}
