import { gaussian } from '@/features/graffiti/shared/features/random/lib/gaussian.ts';
import type { MistOptions } from '@/features/graffiti/features/spray-can/SprayCanTypes.ts';

const SPECK_COUNT = 26;

function paintGlow(context: CanvasRenderingContext2D, { to, color, canWidth }: MistOptions) {
  const glow = context.createRadialGradient(to.x, to.y, 0, to.x, to.y, canWidth * 0.28);
  glow.addColorStop(0, `${color}38`);
  glow.addColorStop(1, `${color}00`);
  context.fillStyle = glow;
  context.fillRect(to.x - canWidth, to.y - canWidth, canWidth * 2, canWidth * 2);
}

function paintSpeck(context: CanvasRenderingContext2D, { from, to, canWidth }: MistOptions) {
  const progress = Math.random();
  const spread = progress * canWidth * 0.07;
  context.globalAlpha = 0.25 + 0.4 * (1 - progress);
  context.fillRect(
    from.x + (to.x - from.x) * progress + gaussian(Math.random) * spread,
    from.y + (to.y - from.y) * progress + gaussian(Math.random) * spread,
    1.2,
    1.2,
  );
}

export function drawMist(context: CanvasRenderingContext2D, options: MistOptions) {
  paintGlow(context, options);
  context.fillStyle = options.color;
  for (let i = 0; i < SPECK_COUNT; i++) paintSpeck(context, options);
  context.globalAlpha = 1;
}
