import type { Art, Damage } from '@/features/graffiti/features/stickers/StickersTypes.ts';
import { tornEdge } from '@/features/graffiti/features/stickers/lib/damage.ts';

type TearClipsProps = { id: string; art: Art; damage: Damage; tearX: number };

export function TearClips({ id, art, damage, tearX }: TearClipsProps) {
  const { viewWidth: width, viewHeight: height } = art;
  const { seed } = damage;
  return (
    <>
      <clipPath id={`${id}-keep`}>
        <polygon points={tornEdge({ width, height, x: tearX, seed })} />
      </clipPath>
      <clipPath id={`${id}-strip`}>
        <polygon
          points={tornEdge({ width, height, x: tearX, seed: seed + 1, inset: 0.12 * width })}
        />
      </clipPath>
    </>
  );
}
