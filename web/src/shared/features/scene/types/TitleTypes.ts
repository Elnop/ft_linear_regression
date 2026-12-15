import type { Rectangle, Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

export type TitleLayout = {
  rectangle: Rectangle;
  em: number;
  lines: { text: string; x: number; baseline: number }[];
};

export type Stroke = { points: Vec2[]; thickness: number; dot: boolean };

export type TitleLine = Stroke[][];

export type Glyph = {
  advance: number;
  strokes: Vec2[][];
  dot?: Vec2;
};

export type TitleLayoutOptions = {
  width: number;
  height: number;
  padding: number;
  chartTop: number;
  rem: number;
};

export type GlyphPlacement = {
  pen: number;
  x: number;
  baseline: number;
  em: number;
  scale: number;
  lift: number;
  lean: number;
};
