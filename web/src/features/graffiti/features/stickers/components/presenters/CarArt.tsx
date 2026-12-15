import { CarBadge } from '@/features/graffiti/features/stickers/components/presenters/CarBadge.tsx';
import { CarBodywork } from '@/features/graffiti/features/stickers/components/presenters/CarBodywork.tsx';
import { CarCaptions } from '@/features/graffiti/features/stickers/components/presenters/CarCaptions.tsx';

export function CarArt() {
  return (
    <>
      <CarBadge />
      <CarBodywork />
      <CarCaptions />
    </>
  );
}
