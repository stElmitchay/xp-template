'use client';

import { useEffect, useCallback, useRef } from 'react';
import { useDesktopStore } from '@/lib/store';
import styles from '@/styles/xp/desktop.module.css';

export default function SelectionBox() {
  const selectionBox = useDesktopStore((state) => state.selectionBox);
  const isSelecting = useDesktopStore((state) => state.isSelecting);
  const startSelection = useDesktopStore((state) => state.startSelection);
  const updateSelection = useDesktopStore((state) => state.updateSelection);
  const endSelection = useDesktopStore((state) => state.endSelection);
  const desktopRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    desktopRef.current = document.querySelector('[class*="desktop_desktop"]');
  }, []);

  const handleMouseDown = useCallback(
    (e: MouseEvent) => {
      if (!desktopRef.current) return;

      const target = e.target as HTMLElement;
      const isDesktopClick =
        target === desktopRef.current ||
        target.classList.contains('desktopIcons') ||
        target.closest('[class*="desktop_desktopIcons"]') === desktopRef.current.querySelector('[class*="desktop_desktopIcons"]');

      if (!isDesktopClick) return;

      const rect = desktopRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      startSelection(x, y);
    },
    [startSelection]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isSelecting || !desktopRef.current) return;

      const rect = desktopRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      updateSelection(x, y);
    },
    [isSelecting, updateSelection]
  );

  const handleMouseUp = useCallback(() => {
    if (isSelecting) {
      endSelection();
    }
  }, [isSelecting, endSelection]);

  useEffect(() => {
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseDown, handleMouseMove, handleMouseUp]);

  if (!isSelecting || !selectionBox) return null;

  const { startX, startY, endX, endY } = selectionBox;
  const left = Math.min(startX, endX);
  const top = Math.min(startY, endY);
  const width = Math.abs(endX - startX);
  const height = Math.abs(endY - startY);

  return (
    <div
      className={styles.selectionBox}
      style={{
        left: `${left}px`,
        top: `${top}px`,
        width: `${width}px`,
        height: `${height}px`,
      }}
    />
  );
}
