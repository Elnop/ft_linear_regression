import { AnimatePresence } from 'motion/react';
import { PriceMarks } from '@/features/dashboard/features/prediction/components/presenters/PriceMarks.tsx';
import { PriceSticker } from '@/features/dashboard/features/prediction/components/presenters/PriceSticker.tsx';
import { isWithinWall } from '@/features/dashboard/features/prediction/lib/isWithinWall.ts';
import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';
import '@/features/dashboard/features/prediction/styles/wall-marker.css';

type WallMarkerProps = {
  at: Vec2 | null;
  price: number | null;
  axisY: number;
  width: number;
  height: number;
  rem: number;
};

export function WallMarker({ at, price, axisY, width, height, rem }: WallMarkerProps) {
  const visible = at !== null && price !== null && isWithinWall(at, width, height);
  return (
    <div className="wall-marker" aria-hidden="true">
      {visible && <PriceMarks at={at} axisY={axisY} width={width} />}
      <AnimatePresence>
        {visible && (
          <PriceSticker key="hello" at={at} price={price} size={{ width, height }} rem={rem} />
        )}
      </AnimatePresence>
    </div>
  );
}
