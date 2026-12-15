import type { PeelGeometry } from '@/features/graffiti/features/stickers/StickersTypes.ts';

type PeelClipsProps = { id: string; peel: PeelGeometry };

export function PeelClips({ id, peel }: PeelClipsProps) {
  return (
    <>
      <clipPath id={`${id}-keep`}>
        <polygon points={peel.keep} />
      </clipPath>
      <clipPath id={`${id}-cut`}>
        <polygon points={peel.cut} />
      </clipPath>
    </>
  );
}
