'use client';

import { useEffect, useRef } from 'react';
import { WindowState } from '@/lib/types';
import { useWindowStore } from '@/lib/store';
import { useDraggable, useResizable } from '@/lib/hooks';
import TitleBar from './TitleBar';
import ResizeHandles from './ResizeHandles';
import styles from '@/styles/xp/window.module.css';
import dynamic from 'next/dynamic';

// Dynamically import application components
const WorkSession = dynamic(() => import('@/components/applications/WorkSession'));
const BlockchainStatus = dynamic(() => import('@/components/applications/BlockchainStatus'));
const AboutMe = dynamic(() => import('@/components/applications/AboutMe'));
const Resume = dynamic(() => import('@/components/applications/Resume'));
const Projects = dynamic(() => import('@/components/applications/Projects'));
const Contact = dynamic(() => import('@/components/applications/Contact'));

interface WindowProps {
  windowState: WindowState;
}

const APPLICATION_COMPONENTS: Record<string, React.ComponentType> = {
  session: WorkSession,
  blockchain: BlockchainStatus,
  about: AboutMe,
  resume: Resume,
  projects: Projects,
  contact: Contact,
};

export default function Window({ windowState }: WindowProps) {
  const windowRef = useRef<HTMLDivElement>(null);
  const updateWindowPosition = useWindowStore((state) => state.updateWindowPosition);
  const updateWindowSize = useWindowStore((state) => state.updateWindowSize);
  const focusWindow = useWindowStore((state) => state.focusWindow);

  const {
    ref: draggableRef,
    position: dragPosition,
    isDragging,
  } = useDraggable({
    onDrag: (pos) => {
      updateWindowPosition(windowState.id, pos);
    },
    disabled: windowState.isMaximized || !windowState.isDraggable,
    handle: `.${styles.titleBar}`,
  });

  const {
    size: resizeSize,
    position: resizePosition,
    isResizing,
    getHandleProps,
  } = useResizable({
    minWidth: 200,
    minHeight: 150,
    onResize: (size, pos) => {
      updateWindowSize(windowState.id, size);
      if (pos) {
        updateWindowPosition(windowState.id, pos);
      }
    },
    disabled: windowState.isMaximized || !windowState.isResizable,
  });

  // Combine refs
  useEffect(() => {
    if (windowRef.current) {
      draggableRef(windowRef.current);
    }
  }, [draggableRef]);

  // Update position and size when props change
  useEffect(() => {
    if (!isDragging && !isResizing) {
      if (windowRef.current && !windowState.isMaximized) {
        windowRef.current.style.left = `${windowState.position.x}px`;
        windowRef.current.style.top = `${windowState.position.y}px`;
        windowRef.current.style.width = `${windowState.size.width}px`;
        windowRef.current.style.height = `${windowState.size.height}px`;
      }
    }
  }, [windowState.position, windowState.size, windowState.isMaximized, isDragging, isResizing]);

  const handleWindowClick = () => {
    if (!windowState.isFocused) {
      focusWindow(windowState.id);
    }
  };

  const ApplicationComponent = APPLICATION_COMPONENTS[windowState.component];

  if (windowState.isMinimized) {
    return null;
  }

  return (
    <div
      ref={windowRef}
      className={`${styles.window} ${windowState.isFocused ? styles.focused : styles.inactive} ${
        windowState.isMaximized ? styles.maximized : ''
      } ${windowState.isMinimized ? styles.minimized : ''}`}
      style={{
        left: windowState.isMaximized ? 0 : windowState.position.x,
        top: windowState.isMaximized ? 0 : windowState.position.y,
        width: windowState.isMaximized ? '100vw' : windowState.size.width,
        height: windowState.isMaximized
          ? 'calc(100vh - var(--taskbar-height))'
          : windowState.size.height,
        zIndex: windowState.zIndex,
      }}
      onClick={handleWindowClick}
    >
      <TitleBar
        title={windowState.title}
        icon={windowState.icon}
        windowId={windowState.id}
        isMaximized={windowState.isMaximized}
        isFocused={windowState.isFocused}
      />

      <div className={styles.windowContent}>
        {ApplicationComponent && <ApplicationComponent />}
      </div>

      {windowState.isResizable && !windowState.isMaximized && (
        <ResizeHandles getHandleProps={getHandleProps} />
      )}
    </div>
  );
}
