export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowState {
  id: string;
  title: string;
  icon?: string;
  component: string;
  position: WindowPosition;
  size: WindowSize;
  isMinimized: boolean;
  isMaximized: boolean;
  isFocused: boolean;
  zIndex: number;
  isResizable: boolean;
  isDraggable: boolean;
  data?: Record<string, any>;
}

export interface WindowConfig {
  title: string;
  icon?: string;
  component: string;
  defaultPosition?: Partial<WindowPosition>;
  defaultSize?: Partial<WindowSize>;
  isResizable?: boolean;
  isDraggable?: boolean;
  data?: Record<string, any>;
}

export type WindowAction =
  | { type: 'OPEN_WINDOW'; payload: WindowConfig }
  | { type: 'CLOSE_WINDOW'; payload: string }
  | { type: 'MINIMIZE_WINDOW'; payload: string }
  | { type: 'MAXIMIZE_WINDOW'; payload: string }
  | { type: 'RESTORE_WINDOW'; payload: string }
  | { type: 'FOCUS_WINDOW'; payload: string }
  | { type: 'UPDATE_POSITION'; payload: { id: string; position: WindowPosition } }
  | { type: 'UPDATE_SIZE'; payload: { id: string; size: WindowSize } };
