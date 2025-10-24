'use client';

import { useCallback } from 'react';
import { useDesktopStore } from '@/lib/store';
import DesktopIcon from './DesktopIcon';
import SelectionBox from './SelectionBox';
import LandscapeBlock from './LandscapeBlock';
import styles from '@/styles/xp/desktop.module.css';

const DESKTOP_ICONS = [
  {
    id: 'about',
    label: 'About Me',
    icon: '/images/about.webp',
    programName: 'about',
  },
  {
    id: 'resume',
    label: 'My Resume',
    icon: '/images/resume.webp',
    programName: 'resume',
  },
  {
    id: 'projects',
    label: 'My Projects',
    icon: '/images/projects.webp',
    programName: 'projects',
  },
  {
    id: 'contact',
    label: 'Contact Me',
    icon: '/images/contact.webp',
    programName: 'contact',
  },
];

export default function Desktop() {
  const deselectAll = useDesktopStore((state) => state.deselectAll);

  const handleDesktopClick = useCallback(
    (e: React.MouseEvent) => {
      // Only deselect if clicking directly on desktop (not on icons)
      if (e.target === e.currentTarget) {
        deselectAll();
      }
    },
    [deselectAll]
  );

  return (
    <>
      <div className={styles.desktop} onClick={handleDesktopClick}>
        <div className={styles.desktopIcons}>
          {DESKTOP_ICONS.map((icon) => (
            <DesktopIcon
              key={icon.id}
              id={icon.id}
              label={icon.label}
              icon={icon.icon}
              programName={icon.programName}
            />
          ))}
        </div>
        <SelectionBox />
      </div>
      <LandscapeBlock />
    </>
  );
}
