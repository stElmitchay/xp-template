'use client';

import Image from 'next/image';
import { useWindowStore } from '@/lib/store';
import styles from '@/styles/xp/window.module.css';

interface TitleBarProps {
  title: string;
  icon?: string;
  windowId: string;
  isMaximized: boolean;
  isFocused: boolean;
}

export default function TitleBar({ title, icon, windowId, isMaximized, isFocused }: TitleBarProps) {
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow);
  const maximizeWindow = useWindowStore((state) => state.maximizeWindow);
  const restoreWindow = useWindowStore((state) => state.restoreWindow);
  const closeWindow = useWindowStore((state) => state.closeWindow);

  const handleMinimize = (e: React.MouseEvent) => {
    e.stopPropagation();
    minimizeWindow(windowId);
  };

  const handleMaximize = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMaximized) {
      restoreWindow(windowId);
    } else {
      maximizeWindow(windowId);
    }
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    closeWindow(windowId);
  };

  return (
    <div className={styles.titleBar}>
      <div className={styles.titleBarLeft}>
        {icon && (
          <Image
            src={icon}
            alt=""
            width={16}
            height={16}
            className={styles.titleBarIcon}
          />
        )}
        <span className={styles.titleBarText}>{title}</span>
      </div>

      <div className={styles.titleBarButtons}>
        <button
          className={`${styles.titleBarButton} ${styles.minimize}`}
          onClick={handleMinimize}
          aria-label="Minimize"
        >
          _
        </button>
        <button
          className={`${styles.titleBarButton} ${styles.maximize}`}
          onClick={handleMaximize}
          aria-label={isMaximized ? 'Restore' : 'Maximize'}
        >
          {isMaximized ? '❐' : '□'}
        </button>
        <button
          className={`${styles.titleBarButton} ${styles.close}`}
          onClick={handleClose}
          aria-label="Close"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
