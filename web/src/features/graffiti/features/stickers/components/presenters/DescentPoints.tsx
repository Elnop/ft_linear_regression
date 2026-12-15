import { DESCENT_POINTS } from '@/features/graffiti/features/stickers/configs/DescentConfig.ts';
import { PALETTE } from '@/shared/features/palette/PaletteConfig.ts';

export function DescentPoints() {
  return DESCENT_POINTS.map(([x, y], i) => (
    <circle key={x} cx={x} cy={y} r={5 - i * 0.6} fill={PALETTE.acid} />
  ));
}
