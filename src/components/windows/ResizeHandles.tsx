'use client';

import styles from '@/styles/xp/window.module.css';

type ResizeDirection = 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw';

interface ResizeHandlesProps {
  getHandleProps: (direction: ResizeDirection) => {
    onMouseDown: (e: React.MouseEvent) => void;
    onTouchStart: (e: React.TouchEvent) => void;
    style: { cursor: string };
  };
}

const RESIZE_DIRECTIONS: ResizeDirection[] = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'];

export default function ResizeHandles({ getHandleProps }: ResizeHandlesProps) {
  return (
    <>
      {RESIZE_DIRECTIONS.map((direction) => {
        const props = getHandleProps(direction);
        return (
          <div
            key={direction}
            className={`${styles.resizeHandle} ${styles[direction]}`}
            {...props}
          />
        );
      })}
    </>
  );
}
