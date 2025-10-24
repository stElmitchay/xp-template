'use client';

import { useSystemStore } from '@/lib/store';
import styles from '@/styles/xp/crtEffect.module.css';

export default function CRTEffect() {
  const crtEnabled = useSystemStore((state) => state.crtEnabled);

  if (!crtEnabled) return null;

  return (
    <div className={`${styles.crtContainer} ${crtEnabled ? styles.enabled : ''}`}>
      <div className={styles.crtScanline} />
      <div className={styles.crtVignette} />
      <div className={styles.crtNoise} />
      <div className={styles.crtFlicker} />
      <div className={styles.crtAberration} />
      <div className={styles.crtPersistence} />
    </div>
  );
}
