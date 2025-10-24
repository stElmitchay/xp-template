import { useCallback, useEffect, useRef, useState } from 'react';

interface Size {
  width: number;
  height: number;
}

interface Position {
  x: number;
  y: number;
}

type ResizeDirection =
  | 'n'
  | 'ne'
  | 'e'
  | 'se'
  | 's'
  | 'sw'
  | 'w'
  | 'nw';

interface UseResizableOptions {
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
  onResizeStart?: (size: Size) => void;
  onResize?: (size: Size, position?: Position) => void;
  onResizeEnd?: (size: Size, position?: Position) => void;
  disabled?: boolean;
  directions?: ResizeDirection[];
}

export function useResizable({
  minWidth = 200,
  minHeight = 150,
  maxWidth = Infinity,
  maxHeight = Infinity,
  onResizeStart,
  onResize,
  onResizeEnd,
  disabled = false,
  directions = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'],
}: UseResizableOptions = {}) {
  const [isResizing, setIsResizing] = useState(false);
  const [size, setSize] = useState<Size>({ width: 600, height: 400 });
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const resizeRef = useRef<HTMLElement | null>(null);
  const direction = useRef<ResizeDirection | null>(null);
  const startSize = useRef<Size>({ width: 0, height: 0 });
  const startPosition = useRef<Position>({ x: 0, y: 0 });
  const startMouse = useRef<Position>({ x: 0, y: 0 });

  const constrainSize = useCallback(
    (newSize: Size): Size => ({
      width: Math.max(minWidth, Math.min(newSize.width, maxWidth)),
      height: Math.max(minHeight, Math.min(newSize.height, maxHeight)),
    }),
    [minWidth, minHeight, maxWidth, maxHeight]
  );

  const calculateNewSize = useCallback(
    (mouseX: number, mouseY: number): { size: Size; position?: Position } => {
      if (!direction.current) return { size: startSize.current };

      const deltaX = mouseX - startMouse.current.x;
      const deltaY = mouseY - startMouse.current.y;

      let newWidth = startSize.current.width;
      let newHeight = startSize.current.height;
      let newX = startPosition.current.x;
      let newY = startPosition.current.y;

      const dir = direction.current;

      // Horizontal resizing
      if (dir.includes('e')) {
        newWidth = startSize.current.width + deltaX;
      } else if (dir.includes('w')) {
        newWidth = startSize.current.width - deltaX;
        newX = startPosition.current.x + deltaX;
      }

      // Vertical resizing
      if (dir.includes('s')) {
        newHeight = startSize.current.height + deltaY;
      } else if (dir.includes('n')) {
        newHeight = startSize.current.height - deltaY;
        newY = startPosition.current.y + deltaY;
      }

      const constrainedSize = constrainSize({ width: newWidth, height: newHeight });

      // Adjust position if size was constrained on west/north resize
      if (dir.includes('w') && constrainedSize.width !== newWidth) {
        newX = startPosition.current.x - (constrainedSize.width - startSize.current.width);
      }
      if (dir.includes('n') && constrainedSize.height !== newHeight) {
        newY = startPosition.current.y - (constrainedSize.height - startSize.current.height);
      }

      return {
        size: constrainedSize,
        position: dir.includes('w') || dir.includes('n') ? { x: newX, y: newY } : undefined,
      };
    },
    [constrainSize]
  );

  const handleResizeStart = useCallback(
    (e: MouseEvent | TouchEvent, dir: ResizeDirection) => {
      if (disabled) return;

      e.preventDefault();
      e.stopPropagation();

      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      direction.current = dir;
      startSize.current = size;
      startPosition.current = position;
      startMouse.current = { x: clientX, y: clientY };

      setIsResizing(true);
      onResizeStart?.(size);
    },
    [disabled, size, position, onResizeStart]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing || !direction.current) return;

      e.preventDefault();

      const { size: newSize, position: newPosition } = calculateNewSize(e.clientX, e.clientY);

      setSize(newSize);
      if (newPosition) {
        setPosition(newPosition);
      }

      onResize?.(newSize, newPosition);
    },
    [isResizing, calculateNewSize, onResize]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isResizing || !direction.current) return;

      e.preventDefault();

      const touch = e.touches[0];
      const { size: newSize, position: newPosition } = calculateNewSize(
        touch.clientX,
        touch.clientY
      );

      setSize(newSize);
      if (newPosition) {
        setPosition(newPosition);
      }

      onResize?.(newSize, newPosition);
    },
    [isResizing, calculateNewSize, onResize]
  );

  const handleResizeEnd = useCallback(() => {
    if (!isResizing) return;

    setIsResizing(false);
    direction.current = null;
    onResizeEnd?.(size, position);
  }, [isResizing, size, position, onResizeEnd]);

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleResizeEnd);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleResizeEnd);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleResizeEnd);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleResizeEnd);
      };
    }
  }, [isResizing, handleMouseMove, handleResizeEnd, handleTouchMove]);

  const ref = useCallback((element: HTMLElement | null) => {
    resizeRef.current = element;
  }, []);

  const getHandleProps = useCallback(
    (dir: ResizeDirection) => ({
      onMouseDown: (e: React.MouseEvent) => handleResizeStart(e.nativeEvent, dir),
      onTouchStart: (e: React.TouchEvent) => handleResizeStart(e.nativeEvent, dir),
      style: {
        cursor: `${dir}-resize`,
      },
    }),
    [handleResizeStart]
  );

  const setSizeManually = useCallback(
    (newSize: Size) => {
      const constrainedSize = constrainSize(newSize);
      setSize(constrainedSize);
    },
    [constrainSize]
  );

  const setPositionManually = useCallback((newPosition: Position) => {
    setPosition(newPosition);
  }, []);

  return {
    ref,
    size,
    position,
    isResizing,
    setSize: setSizeManually,
    setPosition: setPositionManually,
    getHandleProps,
    directions,
  };
}
