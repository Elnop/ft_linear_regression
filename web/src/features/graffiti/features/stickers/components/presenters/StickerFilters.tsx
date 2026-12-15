import { BackFilter } from '@/features/graffiti/features/stickers/components/presenters/BackFilter.tsx';
import { ResidueFilter } from '@/features/graffiti/features/stickers/components/presenters/ResidueFilter.tsx';
import { WearFilter } from '@/features/graffiti/features/stickers/components/presenters/WearFilter.tsx';
import type { Damage } from '@/features/graffiti/features/stickers/StickersTypes.ts';

type StickerFiltersProps = { id: string; damage: Damage };

export function StickerFilters({ id, damage }: StickerFiltersProps) {
  return (
    <>
      <WearFilter id={id} seed={damage.seed} scrape={damage.scrape} />
      <ResidueFilter id={id} seed={damage.seed} />
      <BackFilter id={id} />
    </>
  );
}
