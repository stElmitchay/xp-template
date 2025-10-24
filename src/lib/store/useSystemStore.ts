import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SystemStore {
  bootComplete: boolean;
  loggedIn: boolean;
  crtEnabled: boolean;
  fullscreen: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isTruePhone: boolean;
  orientation: 'portrait' | 'landscape';
  showWelcome: boolean;
  showLandscapeBlock: boolean;

  // Actions
  completeBootSequence: () => void;
  login: () => void;
  logout: () => void;
  toggleCRT: () => void;
  toggleFullscreen: () => void;
  setDeviceInfo: (info: { isMobile: boolean; isTablet: boolean; isTruePhone: boolean }) => void;
  setOrientation: (orientation: 'portrait' | 'landscape') => void;
  setShowWelcome: (show: boolean) => void;
  setShowLandscapeBlock: (show: boolean) => void;
}

export const useSystemStore = create<SystemStore>()(
  persist(
    (set, get) => ({
      bootComplete: false,
      loggedIn: false,
      crtEnabled: false,
      fullscreen: false,
      isMobile: false,
      isTablet: false,
      isTruePhone: false,
      orientation: 'portrait',
      showWelcome: false,
      showLandscapeBlock: false,

      completeBootSequence: () => set({ bootComplete: true }),

      login: () => set({ loggedIn: true, showWelcome: true }),

      logout: () => set({ loggedIn: false }),

      toggleCRT: () => set((state) => ({ crtEnabled: !state.crtEnabled })),

      toggleFullscreen: () => {
        const { fullscreen } = get();
        if (!fullscreen) {
          document.documentElement.requestFullscreen?.();
        } else {
          document.exitFullscreen?.();
        }
        set({ fullscreen: !fullscreen });
      },

      setDeviceInfo: (info) => set(info),

      setOrientation: (orientation) => set({ orientation }),

      setShowWelcome: (show) => set({ showWelcome: show }),

      setShowLandscapeBlock: (show) => set({ showLandscapeBlock: show }),
    }),
    {
      name: 'xp-system-storage',
      partialize: (state) => ({
        crtEnabled: state.crtEnabled,
        loggedIn: state.loggedIn,
      }),
    }
  )
);
