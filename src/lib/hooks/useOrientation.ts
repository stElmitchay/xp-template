import { useEffect, useState } from 'react';
import { useSystemStore } from '../store';
import { isTruePhoneDevice } from './useDevice';

type Orientation = 'portrait' | 'landscape';

interface OrientationInfo {
  orientation: Orientation;
  angle: number;
  shouldBlockLandscape: boolean;
}

export function useOrientation(): OrientationInfo {
  const setOrientation = useSystemStore((state) => state.setOrientation);
  const setShowLandscapeBlock = useSystemStore((state) => state.setShowLandscapeBlock);

  const [orientationInfo, setOrientationInfo] = useState<OrientationInfo>(() => {
    if (typeof window === 'undefined') {
      return {
        orientation: 'portrait',
        angle: 0,
        shouldBlockLandscape: false,
      };
    }

    return detectOrientation();
  });

  useEffect(() => {
    const updateOrientation = () => {
      const info = detectOrientation();
      setOrientationInfo(info);
      setOrientation(info.orientation);
      setShowLandscapeBlock(info.shouldBlockLandscape);

      // Check if user dismissed the landscape block
      const dismissed = sessionStorage.getItem('landscape-block-dismissed');
      if (dismissed === 'true') {
        setShowLandscapeBlock(false);
      }
    };

    updateOrientation();

    // Listen for orientation change
    window.addEventListener('orientationchange', updateOrientation);
    window.addEventListener('resize', updateOrientation);

    // For browsers that support ScreenOrientation API
    if (screen.orientation) {
      screen.orientation.addEventListener('change', updateOrientation);
    }

    return () => {
      window.removeEventListener('orientationchange', updateOrientation);
      window.removeEventListener('resize', updateOrientation);
      if (screen.orientation) {
        screen.orientation.removeEventListener('change', updateOrientation);
      }
    };
  }, [setOrientation, setShowLandscapeBlock]);

  return orientationInfo;
}

function detectOrientation(): OrientationInfo {
  let orientation: Orientation = 'portrait';
  let angle = 0;

  // Try to get orientation from screen.orientation API
  if (screen.orientation && screen.orientation.angle !== undefined) {
    angle = screen.orientation.angle;
    orientation = angle === 90 || angle === 270 ? 'landscape' : 'portrait';
  } else {
    // Fallback to media query
    const isLandscape = window.matchMedia('(orientation: landscape)').matches;
    orientation = isLandscape ? 'landscape' : 'portrait';

    // Try to detect angle from window.orientation (deprecated but still useful)
    if (typeof window.orientation !== 'undefined') {
      angle = Math.abs(window.orientation as number);
    }
  }

  // Also check dimensions as fallback
  const width = window.innerWidth;
  const height = window.innerHeight;
  if (width > height && orientation === 'portrait') {
    orientation = 'landscape';
  } else if (height > width && orientation === 'landscape') {
    orientation = 'portrait';
  }

  // Determine if we should block landscape on true phone devices
  const isTruePhone = isTruePhoneDevice();
  const shouldBlockLandscape = isTruePhone && orientation === 'landscape';

  return {
    orientation,
    angle,
    shouldBlockLandscape,
  };
}

export function isStableLandscapeOrientation(): boolean {
  if (typeof window === 'undefined') return false;

  // Check screen orientation API
  if (screen.orientation && screen.orientation.angle !== undefined) {
    return screen.orientation.angle === 90 || screen.orientation.angle === 270;
  }

  // Fallback to media query and dimensions
  const isLandscape = window.matchMedia('(orientation: landscape)').matches;
  const width = Math.abs(window.innerWidth);
  const height = Math.abs(window.innerHeight);

  return isLandscape && width > height;
}
