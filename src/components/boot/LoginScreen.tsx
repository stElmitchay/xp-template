'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useSystemStore } from '@/lib/store';
import styles from '@/styles/xp/boot.module.css';

export default function LoginScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const login = useSystemStore((state) => state.login);

  const handleLogin = () => {
    setIsVisible(false);
    // Delay login to allow fade out animation
    setTimeout(() => {
      login();
    }, 300);
  };

  const handleRestart = () => {
    // Reload the page to restart
    window.location.reload();
  };

  return (
    <div className={`${styles.loginScreen} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.loginScreenInner}>
        <div className={styles.loginCenter}>
          <div className={styles.loginDivider} />

          <div className={styles.loginLeft}>
            <Image
              src="/images/loading.webp"
              alt="Windows XP Logo"
              width={170}
              height={42}
              className={styles.xpLogoImage}
            />
            <div className={styles.loginText}>
              <span className="desktop-login-instruction">
                To begin, click on <span style={{ fontWeight: 600 }}>User</span> to log in
              </span>
              <span className="mobile-login-instruction">
                Tap on the user icon to begin
              </span>
            </div>
          </div>

          <div className={styles.loginRight}>
            <div className={styles.userCard} onClick={handleLogin} role="button" tabIndex={0}>
              <Image
                src="/images/userlogin.gif"
                alt="User Profile"
                width={70}
                height={70}
                className={styles.userAvatar}
                unoptimized
              />
              <div className={styles.userInfo}>
                <div className={styles.userName}>User</div>
                <div className={styles.userTitle}>Visual Designer</div>
              </div>
            </div>
          </div>
        </div>

        <button className={styles.shutdownButton} onClick={handleRestart}>
          <Image
            src="/images/restart.webp"
            alt="Restart"
            width={32}
            height={32}
            className={styles.shutdownIcon}
          />
          <span className={styles.shutdownText}>Restart System</span>
        </button>

        <div className={styles.loginBottomRight}>
          <span className="desktop-bottom-detail">
            After you log on, the system&apos;s yours to explore.
          </span>
          <span className="desktop-bottom-detail">
            Every detail has been designed with a purpose.
          </span>
          <span className="mobile-bottom-detail">Tap on the user icon to begin</span>
        </div>
      </div>
    </div>
  );
}
