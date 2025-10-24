import { useCallback, useEffect, useRef, useState } from 'react';

interface Position {
  x: number;
  y: number;
}

interface UseDraggableOptions {
  onDragStart?: (position: Position) => void;
  onDrag?: (position: Position) => void;
  onDragEnd?: (position: Position) => void;
  bounds?: 'parent' | 'window' | { top?: number; left?: number; right?: number; bottom?: number };
  disabled?: boolean;
  handle?: string; // CSS selector for drag handle
}

export function useDraggable({
  onDragStart,
  onDrag,
  onDragEnd,
  bounds = 'window',
  disabled = false,
  handle,
}: UseDraggableOptions = {}) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const dragRef = useRef<HTMLElement | null>(null);
  const startPos = useRef<Position>({ x: 0, y: 0 });
  const offset = useRef<Position>({ x: 0, y: 0 });

  const getBounds = useCallback(() => {
    if (!dragRef.current) return null;

    const element = dragRef.current;
    const parent = element.parentElement;

    if (bounds === 'parent' && parent) {
      const parentRect = parent.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();
      return {
        top: 0,
        left: 0,
        right: parentRect.width - elementRect.width,
        bottom: parentRect.height - elementRect.height,
      };
    }

    if (bounds === 'window') {
      const elementRect = element.getBoundingClientRect();
      return {
        top: 0,
        left: 0,
        right: window.innerWidth - elementRect.width,
        bottom: window.innerHeight - elementRect.height,
      };
    }

    if (typeof bounds === 'object') {
      return bounds;
    }

    return null;
  }, [bounds]);

  const constrainPosition = useCallback(
    (pos: Position): Position => {
      const boundingBox = getBounds();
      if (!boundingBox) return pos;

      return {
        x: Math.max(
          boundingBox.left ?? -Infinity,
          Math.min(pos.x, boundingBox.right ?? Infinity)
        ),
        y: Math.max(
          boundingBox.top ?? -Infinity,
          Math.min(pos.y, boundingBox.bottom ?? Infinity)
        ),
      };
    },
    [getBounds]
  );

  const handleMouseDown = useCallback(
    (e: MouseEvent) => {
      if (disabled) return;

      // Check if click is on handle element
      if (handle && dragRef.current) {
        const handleElement = dragRef.current.querySelector(handle);
        if (handleElement && !handleElement.contains(e.target as Node)) {
          return;
        }
      }

      e.preventDefault();
      e.stopPropagation();

      if (!dragRef.current) return;

      const rect = dragRef.current.getBoundingClientRect();
      startPos.current = { x: e.clientX, y: e.clientY };
      offset.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };

      setIsDragging(true);
      onDragStart?.(position);
    },
    [disabled, handle, onDragStart, position]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;

      e.preventDefault();

      const newPosition = constrainPosition({
        x: e.clientX - offset.current.x,
        y: e.clientY - offset.current.y,
      });

      setPosition(newPosition);
      onDrag?.(newPosition);
    },
    [isDragging, constrainPosition, onDrag]
  );

  const handleMouseUp = useCallback(() => {
    if (!isDragging) return;

    setIsDragging(false);
    onDragEnd?.(position);
  }, [isDragging, onDragEnd, position]);

  const handleTouchStart = useCallback(
    (e: TouchEvent) => {
      if (disabled) return;

      // Check if touch is on handle element
      if (handle && dragRef.current) {
        const handleElement = dragRef.current.querySelector(handle);
        if (handleElement && !handleElement.contains(e.target as Node)) {
          return;
        }
      }

      if (!dragRef.current) return;

      const touch = e.touches[0];
      const rect = dragRef.current.getBoundingClientRect();
      startPos.current = { x: touch.clientX, y: touch.clientY };
      offset.current = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };

      setIsDragging(true);
      onDragStart?.(position);
    },
    [disabled, handle, onDragStart, position]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging) return;

      e.preventDefault();

      const touch = e.touches[0];
      const newPosition = constrainPosition({
        x: touch.clientX - offset.current.x,
        y: touch.clientY - offset.current.y,
      });

      setPosition(newPosition);
      onDrag?.(newPosition);
    },
    [isDragging, constrainPosition, onDrag]
  );

  const handleTouchEnd = useCallback(() => {
    if (!isDragging) return;

    setIsDragging(false);
    onDragEnd?.(position);
  }, [isDragging, onDragEnd, position]);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleTouchEnd);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  const ref = useCallback(
    (element: HTMLElement | null) => {
      if (dragRef.current) {
        dragRef.current.removeEventListener('mousedown', handleMouseDown);
        dragRef.current.removeEventListener('touchstart', handleTouchStart);
      }

      dragRef.current = element;

      if (element && !disabled) {
        element.addEventListener('mousedown', handleMouseDown);
        element.addEventListener('touchstart', handleTouchStart, { passive: false });
      }
    },
    [handleMouseDown, handleTouchStart, disabled]
  );

  const setPositionManually = useCallback(
    (newPosition: Position) => {
      const constrainedPosition = constrainPosition(newPosition);
      setPosition(constrainedPosition);
    },
    [constrainPosition]
  );

  return {
    ref,
    position,
    isDragging,
    setPosition: setPositionManually,
  };
}
