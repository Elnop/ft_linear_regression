import type { Sample } from '@core/types/CoreTypes.ts';

import { readRem } from '@/shared/features/scene/lib/readRem.ts';
import { sceneFor } from '@/shared/features/scene/lib/sceneFor.ts';
import type { Surface } from '@/features/graffiti/shared/features/paint-engine/types/SurfaceTypes.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import { dotJob, pathJob } from '@/features/graffiti/features/animation-director/lib/nozzle.ts';
import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';
import { lineSegment } from '@/shared/features/scene/lib/lineSegment.ts';
import { fadeGray, fadeOpacity } from '@/features/graffiti/features/animation-director/lib/fade.ts';
import { TIMING } from '@/features/graffiti/features/animation-director/configs/TimingConfig.ts';
import type {
  FanLayers,
  LineKind,
  LinePass,
  Run,
  Training,
} from '@/features/graffiti/features/animation-director/types/AnimationDirectorTypes.ts';
import { isFinalPass } from '@/features/graffiti/features/animation-director/lib/training.ts';
import { lineKindAt } from '@/features/graffiti/features/animation-director/lib/lineKindAt.ts';
import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';
import {
  STYLE,
  COLORS,
  DRIP_ROOM,
} from '@/features/graffiti/features/animation-director/configs/StyleConfig.ts';
import { lineJobOptions } from '@/features/graffiti/features/animation-director/lib/lineJobOptions.ts';
import { lineLayerOptions } from '@/features/graffiti/features/animation-director/lib/lineLayerOptions.ts';

function fadeTime(run: Run, duration: number) {
  return run.instant ? 0 : duration;
}

export class WallPainter {
  private chart: ChartMapping;

  private readonly engine: Surface;
  private readonly samples: Sample[];
  private topPoints: Layer[] = [];
  private fan: Layer[] = [];

  constructor(engine: Surface, samples: Sample[]) {
    this.engine = engine;
    this.samples = samples;
    this.chart = sceneFor(engine.width, engine.height, readRem()).chart;
  }

  clear(keep: Layer[] = []): void {
    this.engine.clear(keep);
    this.topPoints = [];
    this.fan = [];
  }

  fit(): void {
    this.chart = sceneFor(this.engine.width, this.engine.height, readRem()).chart;
  }

  get fanLayers(): FanLayers {
    return { fan: this.fan, topPoints: this.topPoints };
  }

  takeOver({ fan, topPoints }: FanLayers): void {
    this.fan = fan;
    this.topPoints = topPoints;
  }

  async sprayPasses(
    run: Run,
    plan: Training,
    onPass: (pass: number) => void = () => {},
  ): Promise<void> {
    for (let pass = 0; pass < plan.steps.length; pass++) {
      onPass(pass);
      const duration = isFinalPass(plan, pass) ? TIMING.finalPass : TIMING.pass;
      const painting = this.sprayLine(run, {
        thetas: plan.steps[pass],
        kind: lineKindAt(plan, pass),
        duration,
        reverse: pass % 2 === 1,
      });
      this.fadeFan(run);
      await run.wait(painting);
      await run.sleep(TIMING.afterPass);
    }
  }

  async redot(run: Run, order: number[]): Promise<void> {
    for (const i of order) {
      await run.wait(this.sprayPoint(run, i, TIMING.redot));
      await run.sleep(TIMING.redotGap);
    }
  }

  sprayPoint(run: Run, index: number, duration: number): Promise<void> {
    const { layer, center, options } = this.pointLayer(index, 2);
    this.topPoints.push(layer);
    return this.engine.spray(dotJob(layer, center, { ...options, duration }), run.instant);
  }

  stampPoints(run: Run, order: number[], fadeDuration: number): Promise<void[]> {
    return Promise.all(
      order.map((i) => {
        const { layer, center, options } = this.pointLayer(i, 0, 0);
        void this.engine.spray(dotJob(layer, center, { ...options, duration: TIMING.dot }), true);
        return this.engine.fadeLayer(layer, 1, fadeTime(run, fadeDuration));
      }),
    );
  }

  sprayLine(run: Run, pass: LinePass): Promise<void> {
    const segment = lineSegment(pass.thetas, this.chart, this.clipRectangle(pass.kind));
    if (!segment) return Promise.resolve();
    const [start, end] = segment;
    const layer = this.engine.createLayer(
      lineLayerOptions(pass.kind, segment, this.engine, this.chart),
    );
    this.fan.push(layer);
    const job = pathJob(
      layer,
      pass.reverse ? [end, start] : [start, end],
      lineJobOptions(pass, segment, run.instant),
    );
    return this.engine.spray(job, run.instant);
  }

  fadeFan(run: Run): void {
    for (const [i, layer] of this.fan.entries()) {
      const age = this.fan.length - 1 - i;
      void this.engine.fadeLayer(
        layer,
        fadeOpacity(age),
        fadeTime(run, TIMING.fade),
        fadeGray(age),
      );
    }
  }

  wipeFan(run: Run): void {
    for (const layer of [...this.fan, ...this.topPoints]) {
      void this.engine
        .fadeLayer(layer, 0, fadeTime(run, TIMING.fanOut))
        .then(() => this.engine.removeLayer(layer));
    }
    this.fan = [];
    this.topPoints = [];
  }

  private pointLayer(index: number, z: number, opacity = 1) {
    const sample = this.samples[index];
    const center = this.chart.point(sample.km, sample.price);
    const layer = this.engine.createLayer({
      color: COLORS.point,
      opacity,
      z,
      bounds: {
        x: center.x - STYLE.pointBox / 2,
        y: center.y - STYLE.pointBox / 2,
        width: STYLE.pointBox,
        height: STYLE.pointBox + DRIP_ROOM.dot,
      },
      anchor: { region: 'chart', from: this.chart.area, pin: center },
    });
    const [minimumLoad, maximumLoad] = STYLE.dot.load;
    return {
      layer,
      center,
      options: {
        width: STYLE.dot.width,
        load: minimumLoad + Math.random() * (maximumLoad - minimumLoad),
      },
    };
  }

  private clipRectangle(kind: LineKind): Rectangle {
    if (kind !== 'diverge') return this.chart.area;
    return { x: -20, y: -20, width: this.engine.width + 40, height: this.engine.height + 40 };
  }
}
