import { useEffect, useRef } from 'react';
import wallUrl from '@/features/graffiti/features/canvas/wall-night.jpg';
import { mountEngine } from '@/features/graffiti/features/canvas/lib/mountEngine.ts';
import '@/features/graffiti/features/canvas/canvas.css';

export function PaintWallContainer() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => mountEngine(box.current!, wallUrl), []);

  return (
    <>
      <div
        className="wall-backdrop"
        aria-hidden="true"
        style={{ backgroundImage: `url(${wallUrl})` }}
      />
      <div ref={box} className="wall-paint" aria-hidden="true" />
    </>
  );
}
