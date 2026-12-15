import type { CostPoint, Sample, Thetas, TrainStep } from '@core/types/CoreTypes.ts';
import type { StoreApi } from 'zustand/vanilla';
import type { AnimationPlayback } from '@/shared/features/animation-playback/AnimationPlaybackTypes.ts';
import type { RegressionActions } from '@/shared/features/regression/RegressionTypes.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';
import type { Scene } from '@/shared/features/scene/types/SceneTypes.ts';

export type Run = {
  readonly instant: boolean;
  readonly signal: AbortSignal;
  sleep: (duration: number) => Promise<void>;
  wait: <T>(promise: Promise<T>) => Promise<T>;
};

export type LineKind = 'line' | 'finalLine' | 'diverge';

export type LinePass = {
  thetas: Thetas;
  kind: LineKind;
  duration: number;
  reverse?: boolean;
};

export type LineSegment = [Vec2, Vec2];

export type Training = {
  steps: TrainStep[];
  history: CostPoint[];
  diverged: boolean;
};

export type DirectorDependencies = {
  playback: StoreApi<AnimationPlayback>;
  regression: RegressionActions;
  samples: Sample[];
  reducedMotion: boolean;
};

export type SceneSource = Pick<StoreApi<Scene>, 'getState' | 'subscribe'>;

export type Director = {
  start: () => void;
  destroy: () => void;
};

export type FinalWallRecipe = {
  samples: Sample[];
  plan: Training;
  order: number[];
  withTitle: boolean;
  dry: boolean;
};

export type Pacer = {
  hurry: (budget: number) => void;
  readonly due: boolean;
  readonly stopped: boolean;
  pause: () => Promise<void>;
};

export type FanLayers = { fan: Layer[]; topPoints: Layer[] };

export type FinalWall = {
  layers: Layer[];
  title: Layer | null;
  fanLayers: FanLayers;
};

export type Build = {
  plan: Training;
  slicer: Pacer;
  width: number;
  height: number;
  rem: number;
  wall: Promise<FinalWall | null>;
};
