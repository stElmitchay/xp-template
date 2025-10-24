'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import MenuItem from './MenuItem';
import { useWindowStore, useSystemStore } from '@/lib/store';
import styles from '@/styles/xp/startMenu.module.css';

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_ITEMS = {
  pinned: [
    { id: 'about', label: 'About Me', icon: '/images/about.webp', programName: 'about' },
    { id: 'resume', label: 'My Resume', icon: '/images/resume.webp', programName: 'resume' },
  ],
  programs: [
    { id: 'projects', label: 'My Projects', icon: '/images/projects.webp', programName: 'projects' },
    { id: 'contact', label: 'Contact Me', icon: '/images/contact.webp', programName: 'contact' },
  ],
};

export default function StartMenu({ isOpen, onClose }: StartMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const openWindow = useWindowStore((state) => state.openWindow);
  const logout = useSystemStore((state) => state.logout);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        const startButton = document.querySelector('[class*="startButton"]');
        if (startButton && !startButton.contains(event.target as Node)) {
          onClose();
        }
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleMenuItemClick = (programName: string, label: string, icon: string) => {
    openWindow({
      title: label,
      icon,
      component: programName,
      defaultSize: { width: 600, height: 400 },
    });
    onClose();
  };

  const handleLogout = () => {
    logout();
    onClose();
  };

  const handleRestart = () => {
    window.location.reload();
  };

  if (!isOpen) return null;

  return (
    <div ref={menuRef} className={`${styles.startMenu} ${isOpen ? styles.visible : ''}`}>
      <div className={styles.startMenuHeader}>
        <div className={styles.userProfile}>
          <Image
            src="/images/userlogin.gif"
            alt="User"
            width={32}
            height={32}
            className={styles.userAvatar}
            unoptimized
          />
          <span className={styles.userName}>User</span>
        </div>
      </div>

      <div className={styles.startMenuContent}>
        <div className={styles.startMenuLeft}>
          <div className={styles.sectionLabel}>Pinned</div>
          {MENU_ITEMS.pinned.map((item) => (
            <MenuItem
              key={item.id}
              label={item.label}
              icon={item.icon}
              onClick={() => handleMenuItemClick(item.programName, item.label, item.icon)}
            />
          ))}
        </div>

        <div className={styles.startMenuRight}>
          <div className={styles.sectionLabel}>All Programs</div>
          {MENU_ITEMS.programs.map((item) => (
            <MenuItem
              key={item.id}
              label={item.label}
              icon={item.icon}
              onClick={() => handleMenuItemClick(item.programName, item.label, item.icon)}
            />
          ))}
        </div>
      </div>

      <div className={styles.startMenuFooter}>
        <button className={styles.footerButton} onClick={handleLogout}>
          <Image
            src="/images/logoff.webp"
            alt=""
            width={16}
            height={16}
            className={styles.footerButtonIcon}
          />
          <span className={styles.footerButtonText}>Log Off</span>
        </button>
        <button className={styles.footerButton} onClick={handleRestart}>
          <Image
            src="/images/restart.webp"
            alt=""
            width={16}
            height={16}
            className={styles.footerButtonIcon}
          />
          <span className={styles.footerButtonText}>Restart</span>
        </button>
      </div>
    </div>
  );
}
