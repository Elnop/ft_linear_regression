import type { ReactNode } from 'react';
import { CarArt } from '@/features/graffiti/features/stickers/components/presenters/CarArt.tsx';
import { DescentArt } from '@/features/graffiti/features/stickers/components/presenters/DescentArt.tsx';
import { FormulaArt } from '@/features/graffiti/features/stickers/components/presenters/FormulaArt.tsx';
import { Logo42Art } from '@/features/graffiti/features/stickers/components/presenters/Logo42Art.tsx';
import { NorminetteArt } from '@/features/graffiti/features/stickers/components/presenters/NorminetteArt.tsx';
import { PiscineArt } from '@/features/graffiti/features/stickers/components/presenters/PiscineArt.tsx';
import { ReactArt } from '@/features/graffiti/features/stickers/components/presenters/ReactArt.tsx';
import { TypescriptArt } from '@/features/graffiti/features/stickers/components/presenters/TypescriptArt.tsx';
import type { ArtName } from '@/features/graffiti/features/stickers/StickersTypes.ts';

const BODIES: Record<ArtName, () => ReactNode> = {
  logo42: Logo42Art,
  piscine: PiscineArt,
  formula: FormulaArt,
  car: CarArt,
  typescript: TypescriptArt,
  react: ReactArt,
  norminette: NorminetteArt,
  descent: DescentArt,
};

type StickerBodyProps = { name: ArtName };

export function StickerBody({ name }: StickerBodyProps) {
  const Body = BODIES[name];
  return <Body />;
}
