export interface SystemState {
  bootComplete: boolean;
  loggedIn: boolean;
  crtEnabled: boolean;
  fullscreen: boolean;
  isMobile: boolean;
  isTablet: boolean;
  orientation: 'portrait' | 'landscape';
  showWelcome: boolean;
}

export interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isTruePhone: boolean;
  touchEnabled: boolean;
  screenWidth: number;
  screenHeight: number;
}

export interface ViewportInfo {
  width: number;
  height: number;
  realVh: number;
  orientation: 'portrait' | 'landscape';
}

export type SystemAction =
  | { type: 'BOOT_COMPLETE' }
  | { type: 'USER_LOGIN' }
  | { type: 'USER_LOGOUT' }
  | { type: 'TOGGLE_CRT' }
  | { type: 'TOGGLE_FULLSCREEN' }
  | { type: 'UPDATE_DEVICE_INFO'; payload: Partial<DeviceInfo> }
  | { type: 'UPDATE_ORIENTATION'; payload: 'portrait' | 'landscape' }
  | { type: 'SHOW_WELCOME'; payload: boolean };
