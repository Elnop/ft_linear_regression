import {
  BODY,
  DRIPS,
  PAINT_FILL,
} from '@/features/graffiti/features/spray-can/configs/ShapeConfig.ts';
import { LOGO_42 } from '@/features/graffiti/shared/features/logo/LogoConfig.ts';

export function CanBodyArt() {
  return (
    <>
      <path d={BODY} fill="#111115" />
      <rect x="20" y="120" width="100" height="7" style={PAINT_FILL} />
      <path d={DRIPS} style={PAINT_FILL} />
      <g transform="translate(35.7 152) scale(.5)" fill="#f5f5f7">
        {LOGO_42.map((points) => (
          <polygon key={points} points={points} />
        ))}
      </g>
    </>
  );
}
