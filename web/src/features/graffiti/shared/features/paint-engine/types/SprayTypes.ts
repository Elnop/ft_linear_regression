import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

export type Nozzle = { x: number; y: number; color: string; followable: boolean };

export type Job = { layer: Layer; position: Vec2; update: (deltaSeconds: number) => boolean };
