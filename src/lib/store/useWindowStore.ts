import { create } from 'zustand';
import { WindowState, WindowConfig, WindowPosition, WindowSize } from '../types';

interface WindowStore {
  windows: WindowState[];
  activeWindowId: string | null;
  nextZIndex: number;

  // Actions
  openWindow: (config: WindowConfig) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, position: WindowPosition) => void;
  updateWindowSize: (id: string, size: WindowSize) => void;
  getWindow: (id: string) => WindowState | undefined;
}

const DEFAULT_WINDOW_SIZE = { width: 600, height: 400 };
const DEFAULT_WINDOW_POSITION = { x: 100, y: 100 };

export const useWindowStore = create<WindowStore>((set, get) => ({
  windows: [],
  activeWindowId: null,
  nextZIndex: 1000,

  openWindow: (config: WindowConfig) => {
    const { windows, nextZIndex } = get();

    // Check if window already exists
    const existingWindow = windows.find(w => w.component === config.component);
    if (existingWindow) {
      // Focus existing window
      get().focusWindow(existingWindow.id);
      if (existingWindow.isMinimized) {
        get().restoreWindow(existingWindow.id);
      }
      return;
    }

    // Calculate cascade position
    const cascadeOffset = windows.length * 30;
    const position = {
      x: (config.defaultPosition?.x ?? DEFAULT_WINDOW_POSITION.x) + cascadeOffset,
      y: (config.defaultPosition?.y ?? DEFAULT_WINDOW_POSITION.y) + cascadeOffset,
    };

    const newWindow: WindowState = {
      id: `window-${Date.now()}-${Math.random()}`,
      title: config.title,
      icon: config.icon,
      component: config.component,
      position,
      size: config.defaultSize ?? DEFAULT_WINDOW_SIZE,
      isMinimized: false,
      isMaximized: false,
      isFocused: true,
      zIndex: nextZIndex,
      isResizable: config.isResizable ?? true,
      isDraggable: config.isDraggable ?? true,
      data: config.data,
    };

    set({
      windows: [
        ...windows.map(w => ({ ...w, isFocused: false })),
        newWindow
      ],
      activeWindowId: newWindow.id,
      nextZIndex: nextZIndex + 1,
    });
  },

  closeWindow: (id: string) => {
    const { windows, activeWindowId } = get();
    const newWindows = windows.filter(w => w.id !== id);

    // If closing active window, focus the next highest z-index window
    let newActiveWindowId = activeWindowId === id ? null : activeWindowId;
    if (newActiveWindowId === null && newWindows.length > 0) {
      const highestZWindow = newWindows.reduce((prev, current) =>
        prev.zIndex > current.zIndex ? prev : current
      );
      newActiveWindowId = highestZWindow.id;
      highestZWindow.isFocused = true;
    }

    set({
      windows: newWindows,
      activeWindowId: newActiveWindowId,
    });
  },

  minimizeWindow: (id: string) => {
    set((state) => ({
      windows: state.windows.map(w =>
        w.id === id ? { ...w, isMinimized: true, isFocused: false } : w
      ),
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    }));
  },

  maximizeWindow: (id: string) => {
    set((state) => ({
      windows: state.windows.map(w =>
        w.id === id ? { ...w, isMaximized: true, isFocused: true } : { ...w, isFocused: false }
      ),
      activeWindowId: id,
    }));
  },

  restoreWindow: (id: string) => {
    const { nextZIndex } = get();
    set((state) => ({
      windows: state.windows.map(w => {
        if (w.id === id) {
          return {
            ...w,
            isMinimized: false,
            isMaximized: false,
            isFocused: true,
            zIndex: nextZIndex,
          };
        }
        return { ...w, isFocused: false };
      }),
      activeWindowId: id,
      nextZIndex: nextZIndex + 1,
    }));
  },

  focusWindow: (id: string) => {
    const { nextZIndex } = get();
    set((state) => ({
      windows: state.windows.map(w => {
        if (w.id === id) {
          return { ...w, isFocused: true, zIndex: nextZIndex };
        }
        return { ...w, isFocused: false };
      }),
      activeWindowId: id,
      nextZIndex: nextZIndex + 1,
    }));
  },

  updateWindowPosition: (id: string, position: WindowPosition) => {
    set((state) => ({
      windows: state.windows.map(w =>
        w.id === id ? { ...w, position } : w
      ),
    }));
  },

  updateWindowSize: (id: string, size: WindowSize) => {
    set((state) => ({
      windows: state.windows.map(w =>
        w.id === id ? { ...w, size } : w
      ),
    }));
  },

  getWindow: (id: string) => {
    return get().windows.find(w => w.id === id);
  },
}));
