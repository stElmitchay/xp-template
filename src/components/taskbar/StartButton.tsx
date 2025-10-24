'use client';

import styles from '@/styles/xp/taskbar.module.css';

interface StartButtonProps {
  onClick: () => void;
  isActive: boolean;
}

export default function StartButton({ onClick, isActive }: StartButtonProps) {
  return (
    <button
      className={`${styles.startButton} ${isActive ? styles.active : ''}`}
      onClick={onClick}
      aria-label="Open Start Menu"
      aria-expanded={isActive}
    />
  );
}
