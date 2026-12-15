import type { Stroke } from '@/shared/features/scene/types/TitleTypes.ts';

export type Letter = { x: number; y: number; strokes: Stroke[] };

export type Line = { letters: Letter[]; y: (x: number) => number };
