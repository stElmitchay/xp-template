'use client';

import { useState, useEffect } from 'react';
import { useSystemStore } from '@/lib/store';
import { useDevice, useViewport } from '@/lib/hooks';
import { BootScreen, LoginScreen, WelcomeMessage } from '@/components/boot';
import { Desktop } from '@/components/desktop';
import { WindowManager } from '@/components/windows';
import { Taskbar } from '@/components/taskbar';
import CRTEffect from '@/components/effects/CRTEffect';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const bootComplete = useSystemStore((state) => state.bootComplete);
  const loggedIn = useSystemStore((state) => state.loggedIn);
  const completeBootSequence = useSystemStore((state) => state.completeBootSequence);

  // Initialize device detection and viewport tracking
  useDevice();
  useViewport();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleBootComplete = () => {
    completeBootSequence();
  };

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <>
      {/* Boot Sequence */}
      {!bootComplete && <BootScreen onBootComplete={handleBootComplete} />}

      {/* Login Screen */}
      {bootComplete && !loggedIn && <LoginScreen />}

      {/* Main Desktop Interface */}
      {bootComplete && loggedIn && (
        <>
          <Desktop />
          <WindowManager />
          <Taskbar />
          <WelcomeMessage />
        </>
      )}

      {/* CRT Effect Overlay */}
      <CRTEffect />
    </>
  );
}
