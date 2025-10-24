'use client';

import { useEffect, useState } from 'react';
import { useSystemStore } from '@/lib/store';
import styles from '@/styles/xp/boot.module.css';

export default function WelcomeMessage() {
  const showWelcome = useSystemStore((state) => state.showWelcome);
  const setShowWelcome = useSystemStore((state) => state.setShowWelcome);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (showWelcome) {
      setIsVisible(true);

      // Hide welcome message after 2 seconds
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          setShowWelcome(false);
        }, 700);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [showWelcome, setShowWelcome]);

  if (!showWelcome) return null;

  return (
    <div className={`${styles.welcomeMessage} ${isVisible ? styles.visible : ''}`}>
      <span className={styles.welcomeImageFallback}>Welcome</span>
    </div>
  );
}
