'use client';

import { useWindowStore } from '@/lib/store';
import Window from './Window';

export default function WindowManager() {
  const windows = useWindowStore((state) => state.windows);

  return (
    <>
      {windows.map((window) => (
        <Window key={window.id} windowState={window} />
      ))}
    </>
  );
}
