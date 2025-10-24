'use client';

import { useSystemStore } from '@/lib/store';
import { useOrientation } from '@/lib/hooks';
import styles from '@/styles/xp/desktop.module.css';

export default function LandscapeBlock() {
  const showLandscapeBlock = useSystemStore((state) => state.showLandscapeBlock);
  const setShowLandscapeBlock = useSystemStore((state) => state.setShowLandscapeBlock);

  // Hook automatically updates the store
  useOrientation();

  const handleDismiss = () => {
    sessionStorage.setItem('landscape-block-dismissed', 'true');
    setShowLandscapeBlock(false);
  };

  if (!showLandscapeBlock) return null;

  return (
    <div className={`${styles.landscapeBlock} ${showLandscapeBlock ? styles.visible : ''}`}>
      <div className={styles.landscapeBlockContent}>
        <h2 className={styles.landscapeBlockTitle}>Please Rotate Your Device</h2>
        <p className={styles.landscapeBlockMessage}>
          For the best experience, please use portrait mode or view on a larger screen.
        </p>
        <button className={styles.landscapeBlockButton} onClick={handleDismiss}>
          Continue Anyway
        </button>
      </div>
    </div>
  );
}
