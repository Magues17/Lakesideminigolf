import { useEffect, useState, useRef } from 'react';

/**
 * Returns "up" or "down" based on the user's last meaningful scroll move.
 * Tiny scroll jitter (< threshold) is ignored to prevent flicker.
 * Always reports "up" when near the top of the page (within topEpsilon).
 */
export function useScrollDirection(threshold = 8, topEpsilon = 80) {
  const [direction, setDirection] = useState('up');
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    function onScroll() {
      const y = window.scrollY;
      const diff = y - lastY.current;

      if (y < topEpsilon) {
        setDirection('up');
        lastY.current = y;
        return;
      }

      if (Math.abs(diff) < threshold) return;
      setDirection(diff > 0 ? 'down' : 'up');
      lastY.current = y;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold, topEpsilon]);

  return direction;
}
