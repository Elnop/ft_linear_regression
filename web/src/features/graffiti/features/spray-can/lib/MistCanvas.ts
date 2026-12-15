import { drawMist } from '@/features/graffiti/features/spray-can/lib/drawMist.ts';
import type { CanPose } from '@/features/graffiti/features/spray-can/SprayCanTypes.ts';
import type { Nozzle } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';
import { pixelRatio } from '@/features/graffiti/shared/features/pixel-ratio/pixelRatio.ts';

type Size = { width: number; height: number };

export class MistCanvas {
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private misty = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d')!;
  }

  resize({ width, height }: Size) {
    const ratio = pixelRatio();
    this.canvas.width = width * ratio;
    this.canvas.height = height * ratio;
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  draw(size: Size, pose: CanPose, nozzle: Nozzle | null, canWidth: number) {
    if (this.misty) this.context.clearRect(0, 0, size.width, size.height);
    this.misty = pose.spraying;
    if (pose.spraying && nozzle) {
      drawMist(this.context, { from: pose, to: nozzle, color: pose.color, canWidth });
    }
  }
}
