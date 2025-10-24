import { create } from 'zustand';

interface DesktopStore {
  selectedIcons: string[];
  isSelecting: boolean;
  selectionBox: { startX: number; startY: number; endX: number; endY: number } | null;

  // Actions
  selectIcon: (id: string, multiSelect?: boolean) => void;
  deselectAll: () => void;
  toggleIconSelection: (id: string) => void;
  startSelection: (x: number, y: number) => void;
  updateSelection: (x: number, y: number) => void;
  endSelection: () => void;
}

export const useDesktopStore = create<DesktopStore>((set, get) => ({
  selectedIcons: [],
  isSelecting: false,
  selectionBox: null,

  selectIcon: (id: string, multiSelect = false) => {
    const { selectedIcons } = get();

    if (multiSelect) {
      // Toggle selection
      if (selectedIcons.includes(id)) {
        set({ selectedIcons: selectedIcons.filter(iconId => iconId !== id) });
      } else {
        set({ selectedIcons: [...selectedIcons, id] });
      }
    } else {
      // Single selection
      set({ selectedIcons: [id] });
    }
  },

  deselectAll: () => {
    set({ selectedIcons: [] });
  },

  toggleIconSelection: (id: string) => {
    const { selectedIcons } = get();
    if (selectedIcons.includes(id)) {
      set({ selectedIcons: selectedIcons.filter(iconId => iconId !== id) });
    } else {
      set({ selectedIcons: [...selectedIcons, id] });
    }
  },

  startSelection: (x: number, y: number) => {
    set({
      isSelecting: true,
      selectionBox: { startX: x, startY: y, endX: x, endY: y },
    });
  },

  updateSelection: (x: number, y: number) => {
    const { selectionBox } = get();
    if (selectionBox) {
      set({
        selectionBox: { ...selectionBox, endX: x, endY: y },
      });
    }
  },

  endSelection: () => {
    set({
      isSelecting: false,
      selectionBox: null,
    });
  },
}));
