'use client';

import { useState, useEffect } from 'react';
import styles from './WorkSession.module.css';

export default function WorkSession() {
  const [sessionTime, setSessionTime] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [earnings, setEarnings] = useState(0);

  // Simulate session timer
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setSessionTime(prev => prev + 1);
      // Calculate earnings: $50/hour = ~0.014 USDC per second
      setEarnings(prev => prev + 0.014);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleSession = () => {
    setIsActive(!isActive);
  };

  const resetSession = () => {
    setSessionTime(0);
    setEarnings(0);
    setIsActive(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.prompt}>$</span>
        <span className={styles.command}>loggerheads status</span>
      </div>

      <div className={styles.output}>
        {/* Session Status */}
        <div className={styles.line}>
          <span className={styles.label}>Session Status:</span>
          <span className={isActive ? styles.statusActive : styles.statusInactive}>
            {isActive ? '● ACTIVE' : '○ PAUSED'}
          </span>
        </div>

        {/* Time Worked */}
        <div className={styles.line}>
          <span className={styles.label}>Time Worked:</span>
          <span className={styles.value}>{formatTime(sessionTime)}</span>
        </div>

        {/* Pending Earnings */}
        <div className={styles.line}>
          <span className={styles.label}>Pending Earnings:</span>
          <span className={styles.earnings}>{earnings.toFixed(2)} USDC</span>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Session Info */}
        <div className={styles.info}>
          <div className={styles.infoLine}>
            <span className={styles.arrow}>›</span>
            <span>Rate: 50 USDC/hour</span>
          </div>
          <div className={styles.infoLine}>
            <span className={styles.arrow}>›</span>
            <span>Target: 8 hours/day</span>
          </div>
          <div className={styles.infoLine}>
            <span className={styles.arrow}>›</span>
            <span>Vault: Initialized</span>
          </div>
        </div>

        {/* Controls */}
        <div className={styles.controls}>
          <button
            className={`${styles.button} ${isActive ? styles.buttonPause : styles.buttonStart}`}
            onClick={toggleSession}
          >
            {isActive ? '⏸ PAUSE' : '▶ START'}
          </button>
          <button
            className={`${styles.button} ${styles.buttonReset}`}
            onClick={resetSession}
          >
            ⟲ RESET
          </button>
        </div>

        {/* Terminal Cursor */}
        <div className={styles.cursor}>
          <span className={styles.prompt}>$</span>
          <span className={styles.cursorBlink}>▋</span>
        </div>
      </div>
    </div>
  );
}
