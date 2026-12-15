import { PiscineBadge } from '@/features/graffiti/features/stickers/components/presenters/PiscineBadge.tsx';
import { PiscineSubtitle } from '@/features/graffiti/features/stickers/components/presenters/PiscineSubtitle.tsx';
import { PiscineTitle } from '@/features/graffiti/features/stickers/components/presenters/PiscineTitle.tsx';

export function PiscineArt() {
  return (
    <>
      <PiscineBadge />
      <PiscineTitle />
      <PiscineSubtitle />
    </>
  );
}
