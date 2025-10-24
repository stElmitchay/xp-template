import { useEffect, useState } from 'react';

interface ViewportInfo {
  width: number;
  height: number;
  realVh: number;
  orientation: 'portrait' | 'landscape';
}

export function useViewport(): ViewportInfo {
  const [viewport, setViewport] = useState<ViewportInfo>(() => {
    if (typeof window === 'undefined') {
      return {
        width: 1920,
        height: 1080,
        realVh: 10.8,
        orientation: 'landscape',
      };
    }

    return calculateViewport();
  });

  useEffect(() => {
    const updateViewport = () => {
      const info = calculateViewport();
      setViewport(info);

      // Set CSS variable for real viewport height
      document.documentElement.style.setProperty('--real-vh', `${info.realVh}px`);
    };

    updateViewport();

    // Update on resize
    window.addEventListener('resize', updateViewport);

    // Update on orientation change
    window.addEventListener('orientationchange', updateViewport);

    // Update on visual viewport resize (for mobile browsers)
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', updateViewport);
    }

    return () => {
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('orientationchange', updateViewport);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', updateViewport);
      }
    };
  }, []);

  return viewport;
}

function calculateViewport(): ViewportInfo {
  // Use visualViewport for more accurate mobile measurements
  const width = window.visualViewport
    ? window.visualViewport.width
    : window.innerWidth;

  const height = window.visualViewport
    ? window.visualViewport.height
    : window.innerHeight;

  // Calculate real viewport height (1vh equivalent)
  const realVh = height * 0.01;

  // Determine orientation
  const orientation = width > height ? 'landscape' : 'portrait';

  return {
    width,
    height,
    realVh,
    orientation,
  };
}

export function setRealVh(): void {
  if (typeof window === 'undefined') return;

  const info = calculateViewport();
  document.documentElement.style.setProperty('--real-vh', `${info.realVh}px`);
}
