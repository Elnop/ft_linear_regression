import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';
import { smoothStroke } from '@/shared/features/scene/lib/smoothStroke.ts';
import type {
  Glyph,
  GlyphPlacement,
  Stroke,
  TitleLayout,
  TitleLine,
} from '@/shared/features/scene/types/TitleTypes.ts';
import { GLYPHS } from '@/shared/features/scene/configs/GlyphsConfig.ts';

const SLANT = 0.26;
const TILT = (-2.2 * Math.PI) / 180;
const COS = Math.cos(TILT);
const SIN = Math.sin(TILT);
const TRACKING = 0.14;

type Line = TitleLayout['lines'][number];

function placePoint(
  point: Vec2,
  { pen, x, baseline, em, scale, lift, lean }: GlyphPlacement,
): Vec2 {
  const localX = pen + point.x * scale - (point.y * scale + lift) * lean;
  const localY = point.y * scale + lift;
  return {
    x: x + (localX * COS - localY * SIN) * em,
    y: baseline + (localX * SIN + localY * COS) * em,
  };
}

function glyphStrokes(glyph: Glyph, placement: GlyphPlacement): Stroke[] {
  const strokes = glyph.strokes.map((knots): Stroke => ({
    points: smoothStroke(knots).map((point) => placePoint(point, placement)),
    thickness: 1.05,
    dot: false,
  }));
  if (glyph.dot) {
    strokes.push({ points: [placePoint(glyph.dot, placement)], thickness: 2, dot: true });
  }
  return strokes;
}

function characterPlacement(
  random: () => number,
  pen: number,
  { x, baseline }: Line,
  em: number,
): GlyphPlacement {
  const scale = 0.94 + 0.12 * random();
  const lift = (random() - 0.5) * 0.1;
  const lean = SLANT + (random() - 0.5) * 0.08;
  return { pen, x, baseline, em, scale, lift, lean };
}

function drawLine(line: Line, em: number, random: () => number): Stroke[][] {
  let pen = 0;
  return line.text.split('').map((character) => {
    const glyph = GLYPHS[character];
    const strokes = glyphStrokes(glyph, characterPlacement(random, pen, line, em));
    pen += glyph.advance + TRACKING;
    return strokes;
  });
}

export function titleLetters(
  layout: Pick<TitleLayout, 'em' | 'lines'>,
  random: () => number,
): TitleLine[] {
  const lines = layout.lines.map((line) => drawLine(line, layout.em, random));
  lines.flat(2).at(-1)!.thickness = 1.4;
  return lines;
}
