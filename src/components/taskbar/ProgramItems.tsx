'use client';

import Image from 'next/image';
import { useWindowStore } from '@/lib/store';
import styles from '@/styles/xp/taskbar.module.css';

export default function ProgramItems() {
  const windows = useWindowStore((state) => state.windows);
  const activeWindowId = useWindowStore((state) => state.activeWindowId);
  const focusWindow = useWindowStore((state) => state.focusWindow);
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow);
  const restoreWindow = useWindowStore((state) => state.restoreWindow);

  const handleItemClick = (windowId: string, isMinimized: boolean) => {
    if (isMinimized) {
      restoreWindow(windowId);
    } else if (activeWindowId === windowId) {
      minimizeWindow(windowId);
    } else {
      focusWindow(windowId);
    }
  };

  // Filter out minimized windows from the visible list, but keep them in the array
  const visibleWindows = windows.filter((w) => !w.isMinimized);

  return (
    <div className={styles.programItems}>
      {windows.map((window) => (
        <button
          key={window.id}
          className={`${styles.programItem} ${
            window.id === activeWindowId && !window.isMinimized ? styles.active : ''
          }`}
          onClick={() => handleItemClick(window.id, window.isMinimized)}
          aria-label={`Switch to ${window.title}`}
        >
          {window.icon && (
            <Image
              src={window.icon}
              alt=""
              width={16}
              height={16}
              className={styles.programItemIcon}
            />
          )}
          <span className={styles.programItemText}>{window.title}</span>
        </button>
      ))}
    </div>
  );
}
