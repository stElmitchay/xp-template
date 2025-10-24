import { useEffect, useState } from 'react';
import { useSystemStore } from '../store';

interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isTruePhone: boolean;
  touchEnabled: boolean;
  screenWidth: number;
  screenHeight: number;
  userAgent: string;
}

export function useDevice(): DeviceInfo {
  const setDeviceInfo = useSystemStore((state) => state.setDeviceInfo);

  const [deviceInfo, setDeviceInfoState] = useState<DeviceInfo>(() => {
    if (typeof window === 'undefined') {
      return {
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        isTruePhone: false,
        touchEnabled: false,
        screenWidth: 1920,
        screenHeight: 1080,
        userAgent: '',
      };
    }

    return detectDevice();
  });

  useEffect(() => {
    const info = detectDevice();
    setDeviceInfoState(info);
    setDeviceInfo({
      isMobile: info.isMobile,
      isTablet: info.isTablet,
      isTruePhone: info.isTruePhone,
    });

    // Update device class on body
    const body = document.body;
    body.classList.toggle('mobile-device', info.isMobile);
    body.classList.toggle('tablet-device', info.isTablet);
    body.classList.toggle('desktop-device', info.isDesktop);

    const handleResize = () => {
      const newInfo = detectDevice();
      setDeviceInfoState(newInfo);
      setDeviceInfo({
        isMobile: newInfo.isMobile,
        isTablet: newInfo.isTablet,
        isTruePhone: newInfo.isTruePhone,
      });

      body.classList.toggle('mobile-device', newInfo.isMobile);
      body.classList.toggle('tablet-device', newInfo.isTablet);
      body.classList.toggle('desktop-device', newInfo.isDesktop);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setDeviceInfo]);

  return deviceInfo;
}

function detectDevice(): DeviceInfo {
  const userAgent = navigator.userAgent.toLowerCase();
  const touchEnabled = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  // Detect mobile devices
  const isMobileUA = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
    userAgent
  );

  // Detect tablets
  const isTabletUA = /ipad|android(?!.*mobile)|tablet/i.test(userAgent);

  // True phone detection (not tablet)
  const isTruePhone =
    isMobileUA &&
    !isTabletUA &&
    (screenWidth <= 768 || screenHeight <= 768) &&
    touchEnabled;

  // Mobile includes phones and tablets
  const isMobile = (isMobileUA || screenWidth <= 768) && touchEnabled;

  // Tablet is touch-enabled but larger screen
  const isTablet =
    touchEnabled &&
    !isTruePhone &&
    (isTabletUA || (screenWidth > 768 && screenWidth <= 1024));

  // Desktop is everything else
  const isDesktop = !isMobile && !isTablet;

  return {
    isMobile,
    isTablet,
    isDesktop,
    isTruePhone,
    touchEnabled,
    screenWidth,
    screenHeight,
    userAgent,
  };
}

export function isTruePhoneDevice(): boolean {
  if (typeof window === 'undefined') return false;

  const info = detectDevice();
  return info.isTruePhone;
}
