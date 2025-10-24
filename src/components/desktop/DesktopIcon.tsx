'use client';

import { useCallback, useRef } from 'react';
import Image from 'next/image';
import { useDesktopStore, useWindowStore } from '@/lib/store';
import styles from '@/styles/xp/desktop.module.css';

interface DesktopIconProps {
  id: string;
  label: string;
  icon: string;
  programName: string;
}

export default function DesktopIcon({ id, label, icon, programName }: DesktopIconProps) {
  const selectedIcons = useDesktopStore((state) => state.selectedIcons);
  const selectIcon = useDesktopStore((state) => state.selectIcon);
  const openWindow = useWindowStore((state) => state.openWindow);

  const isSelected = selectedIcons.includes(id);
  const clickTimeout = useRef<NodeJS.Timeout | null>(null);
  const clickCount = useRef(0);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();

      const isMultiSelect = e.ctrlKey || e.metaKey;
      clickCount.current += 1;

      // Clear existing timeout
      if (clickTimeout.current) {
        clearTimeout(clickTimeout.current);
      }

      // Set timeout to detect double-click vs single-click
      clickTimeout.current = setTimeout(() => {
        if (clickCount.current === 1) {
          // Single click - select icon
          selectIcon(id, isMultiSelect);
        } else if (clickCount.current >= 2) {
          // Double click - open program
          openWindow({
            title: label,
            icon,
            component: programName,
            defaultSize: { width: 600, height: 400 },
          });
        }
        clickCount.current = 0;
      }, 250);
    },
    [id, label, icon, programName, selectIcon, openWindow]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openWindow({
          title: label,
          icon,
          component: programName,
          defaultSize: { width: 600, height: 400 },
        });
      }
    },
    [label, icon, programName, openWindow]
  );

  return (
    <div
      className={`${styles.desktopIcon} ${isSelected ? styles.selected : ''}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Open ${label}`}
    >
      <Image
        src={icon}
        alt={label}
        width={60}
        height={60}
        className={styles.iconImage}
        draggable={false}
      />
      <span className={styles.iconLabel}>{label}</span>
    </div>
  );
}
