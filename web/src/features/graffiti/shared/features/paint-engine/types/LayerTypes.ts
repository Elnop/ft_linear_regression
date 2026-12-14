import type { Rgb } from '@/features/graffiti/shared/features/paint-engine/types/ColorTypes.ts';
import type { Rectangle, Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

type Region = 'chart' | 'title';

export type Regions = Record<Region, Rectangle>;

export type Anchor = { region: Region; from: Rectangle; pin?: Vec2 };

export type LayerOptions = {
  color: string;
  bounds?: Rectangle;
  opacity?: number;
  z?: number;
  anchor?: Anchor;
};

export type CellRectangle = { x0: number; y0: number; x1: number; y1: number };

export type DirtyArea = CellRectangle & {
  readonly empty: boolean;
  grow: (x0: number, y0: number, x1: number, y1: number) => void;
  reset: () => void;
};

export type Layer = {
  readonly id: number;
  readonly bounds: Rectangle;
  readonly hex: string;
  readonly color: Rgb;
  readonly z: number;
  readonly anchor: Anchor | undefined;
  shown: Rectangle;
  opacity: number;
  gray: number;
  gloss: number;
  readonly filmWidth: number;
  readonly filmHeight: number;
  readonly film: Float32Array;
  readonly wetMass: Float32Array;
  readonly pooled: Float32Array;
  readonly residual: Float32Array;
  readonly pin: Float32Array;
  readonly roughness: Float32Array;
  readonly reached: Uint8Array;
  readonly filmDelta: Float32Array;
  readonly wetDelta: Float32Array;
  readonly pooledDelta: Float32Array;
  readonly mistWidth: number;
  readonly mistHeight: number;
  readonly mist: Uint8Array;
  readonly active: DirtyArea;
  readonly filmDirty: DirtyArea;
  readonly mistDirty: DirtyArea;
  readonly wet: boolean;
  depositFilm: (pointX: number, pointY: number, mass: number) => void;
  depositSplat: (pointX: number, pointY: number, radius: number, mass: number) => void;
  depositMist: (pointX: number, pointY: number, amount: number, radius: number) => void;
  follow: (regions: Regions) => void;
  shownColor: () => Rgb;
  dry: () => void;
};
