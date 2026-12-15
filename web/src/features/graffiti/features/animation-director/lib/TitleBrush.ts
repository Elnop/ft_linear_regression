import {
  dotJob,
  moveJob,
  pathJob,
} from '@/features/graffiti/features/animation-director/lib/nozzle.ts';
import { seedFrom } from '@/features/graffiti/features/animation-director/lib/seedFrom.ts';
import type { Line } from '@/features/graffiti/features/animation-director/types/TitleBrushTypes.ts';
import { NOMINAL_SPEED } from '@/features/graffiti/features/animation-director/configs/NozzleConfig.ts';
import { TITLE_PAINT } from '@/features/graffiti/features/animation-director/configs/TitlePaintConfig.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Surface } from '@/features/graffiti/shared/features/paint-engine/types/SurfaceTypes.ts';
import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';
import { STROKE } from '@/shared/features/scene/configs/TitleConfig.ts';
import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';
import type { Stroke } from '@/shared/features/scene/types/TitleTypes.ts';

const STAMP_SPEED = 1e5;

export class TitleBrush {
  private readonly engine: Surface;
  private readonly layer: Layer;
  private readonly instant: boolean;
  private readonly width: number;
  private readonly pace: number;
  private readonly speed: number;
  private readonly lead: number;

  constructor(engine: Surface, layer: Layer, em: number, instant: boolean) {
    this.engine = engine;
    this.layer = layer;
    this.instant = instant;
    this.width = Math.max(TITLE_PAINT.width.minimum, TITLE_PAINT.width.strokeRatio * STROKE * em);
    this.pace = Math.min(
      TITLE_PAINT.pace.maximum,
      Math.max(TITLE_PAINT.pace.minimum, em * TITLE_PAINT.pace.perEm),
    );
    this.speed = Math.min(
      TITLE_PAINT.sweep.maximum,
      Math.max(TITLE_PAINT.sweep.minimum, em * TITLE_PAINT.sweep.perEm),
    );
    this.lead = TITLE_PAINT.leadEm * em;
  }

  async paintLine(line: Line, random: RandomGenerator): Promise<void> {
    function at(x: number): Vec2 {
      return { x, y: line.y(x) };
    }
    let position = at(line.letters[0].x - this.lead);
    for (const letter of line.letters) {
      const next = at(letter.x);
      await this.sweep(position, next);
      position = next;
      for (const stroke of letter.strokes) this.stamp(stroke, random);
    }
    await this.sweep(position, at(position.x + this.lead));
  }

  private sweep(from: Vec2, to: Vec2): Promise<void> {
    return this.engine.spray(moveJob(this.layer, [from, to], this.speed), this.instant);
  }

  private stamp(stroke: Stroke, random: RandomGenerator): void {
    if (stroke.dot) this.stampDot(stroke, random);
    else this.stampPath(stroke, random);
  }

  private stampDot(stroke: Stroke, random: RandomGenerator): void {
    void this.engine.spray(
      dotJob(this.layer, stroke.points[0], {
        width: this.width * TITLE_PAINT.dot.widthRatio,
        duration: TITLE_PAINT.dot.duration,
        load: stroke.thickness,
        seed: seedFrom(random),
      }),
      true,
    );
  }

  private stampPath(stroke: Stroke, random: RandomGenerator): void {
    const heavy = stroke.thickness > TITLE_PAINT.heavyThickness;
    const options = {
      speed: STAMP_SPEED,
      width: this.width,
      load: (stroke.thickness * STAMP_SPEED) / NOMINAL_SPEED,
      dwell:
        ((heavy ? TITLE_PAINT.dwell.heavy : TITLE_PAINT.dwell.light) * this.pace) / STAMP_SPEED,
      hesitations: 0,
      end: heavy ? 'blob' : 'taper',
      seed: seedFrom(random),
    } as const;
    void this.engine.spray(pathJob(this.layer, stroke.points, options), true);
  }
}
