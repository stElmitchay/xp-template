'use client';

import Image from 'next/image';
import styles from '@/styles/xp/startMenu.module.css';

interface MenuItemProps {
  label: string;
  icon: string;
  onClick: () => void;
}

export default function MenuItem({ label, icon, onClick }: MenuItemProps) {
  return (
    <button className={styles.menuItem} onClick={onClick}>
      <Image
        src={icon}
        alt=""
        width={24}
        height={24}
        className={styles.menuItemIcon}
      />
      <span className={styles.menuItemText}>{label}</span>
    </button>
  );
}
