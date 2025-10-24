'use client';

import { useState } from 'react';
import StartButton from './StartButton';
import ProgramItems from './ProgramItems';
import SystemTray from './SystemTray';
import StartMenu from '../start-menu/StartMenu';
import styles from '@/styles/xp/taskbar.module.css';

export default function Taskbar() {
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);

  const toggleStartMenu = () => {
    setIsStartMenuOpen(!isStartMenuOpen);
  };

  const closeStartMenu = () => {
    setIsStartMenuOpen(false);
  };

  return (
    <>
      <div className={styles.taskbar}>
        <StartButton onClick={toggleStartMenu} isActive={isStartMenuOpen} />
        <ProgramItems />
        <SystemTray />
      </div>
      <StartMenu isOpen={isStartMenuOpen} onClose={closeStartMenu} />
    </>
  );
}
