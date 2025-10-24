'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from '@/styles/xp/boot.module.css';

interface BootScreenProps {
  onBootComplete: () => void;
}

export default function BootScreen({ onBootComplete }: BootScreenProps) {
  const [fadeIn, setFadeIn] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // Fade in animation
    const fadeInTimer = setTimeout(() => {
      setFadeIn(true);
    }, 100);

    // Start fade out after 2.5 seconds
    const fadeOutTimer = setTimeout(() => {
      setFadingOut(true);
    }, 2500);

    // Complete boot sequence after fade out
    const completeTimer = setTimeout(() => {
      onBootComplete();
    }, 3000);

    return () => {
      clearTimeout(fadeInTimer);
      clearTimeout(fadeOutTimer);
      clearTimeout(completeTimer);
    };
  }, [onBootComplete]);

  return (
    <div
      className={`${styles.bootScreen} ${fadeIn ? styles.fadeIn : ''} ${
        fadingOut ? styles.fadingOut : ''
      }`}
    >
      <div className={styles.loadingContainer}>
        <Image
          src="/images/loading.webp"
          alt="Windows XP Loading"
          width={350}
          height={87}
          className={styles.bootLogo}
          priority
        />
        <div className={styles.progressBarContainer}>
          <div className={styles.progressBox}></div>
        </div>
      </div>

      <div className={styles.bootBottomLeft}>
        <span>For the best experience</span>
        <span>Enter Full Screen (F11)</span>
      </div>

      <div className={styles.bootBottomRight}>
        <Image
          src="/images/boot-wordmark.webp"
          alt="Boot Wordmark"
          width={150}
          height={32}
        />
      </div>
    </div>
  );
}
