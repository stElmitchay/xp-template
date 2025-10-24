'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useSystemStore } from '@/lib/store';
import styles from '@/styles/xp/taskbar.module.css';

export default function SystemTray() {
  const [currentTime, setCurrentTime] = useState('');
  const crtEnabled = useSystemStore((state) => state.crtEnabled);
  const toggleCRT = useSystemStore((state) => state.toggleCRT);
  const toggleFullscreen = useSystemStore((state) => state.toggleFullscreen);
  const setShowWelcome = useSystemStore((state) => state.setShowWelcome);
  const isMobile = useSystemStore((state) => state.isMobile);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      const displayMinutes = minutes.toString().padStart(2, '0');
      setCurrentTime(`${displayHours}:${displayMinutes} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const handleWelcomeClick = () => {
    setShowWelcome(true);
  };

  const handleCRTToggle = () => {
    toggleCRT();
  };

  const handleFullscreenToggle = () => {
    toggleFullscreen();
  };

  return (
    <div className={styles.systemTray}>
      <div className={styles.trayIcons}>
        <Image
          src="/images/welcome.webp"
          alt="Welcome"
          width={16}
          height={16}
          className={styles.trayIcon}
          onClick={handleWelcomeClick}
          title="Show Welcome Message"
        />
        <Image
          src="/images/crt.webp"
          alt="CRT Toggle"
          width={16}
          height={16}
          className={styles.trayIcon}
          onClick={handleCRTToggle}
          title={crtEnabled ? 'Disable CRT Effect' : 'Enable CRT Effect'}
          style={{ opacity: crtEnabled ? 1 : 0.6 }}
        />
        {!isMobile && (
          <Image
            src="/images/fullscreen.webp"
            alt="Fullscreen"
            width={16}
            height={16}
            className={styles.trayIcon}
            onClick={handleFullscreenToggle}
            title="Toggle Fullscreen"
          />
        )}
      </div>
      <div className={styles.trayTime} aria-live="polite">
        {currentTime}
      </div>
    </div>
  );
}
