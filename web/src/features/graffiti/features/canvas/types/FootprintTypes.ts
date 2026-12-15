import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';

export type FootprintCenter = { x: number; y: number; radius: number };

export type FilmSize = { filmWidth: number; filmHeight: number };

export type MistSize = { mistWidth: number; mistHeight: number };

export type FilmGrid = FilmSize & { bounds: Rectangle };
