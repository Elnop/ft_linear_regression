import { CanMotion } from '@/features/graffiti/features/spray-can/lib/CanMotion.ts';
import { canWidthFor } from '@/features/graffiti/features/spray-can/lib/canWidthFor.ts';
import { MistCanvas } from '@/features/graffiti/features/spray-can/lib/MistCanvas.ts';
import { placeCan } from '@/features/graffiti/features/spray-can/lib/placeCan.ts';
import { CAN_START } from '@/features/graffiti/features/spray-can/configs/CanSizeConfig.ts';
import type { Engine } from '@/features/graffiti/shared/features/paint-engine/types/EngineTypes.ts';
import { sceneStore } from '@/shared/features/scene/sceneStore.ts';

const MAX_DELTA_SECONDS = 0.05;

type CanEngine = Pick<Engine, 'nozzle' | 'onActivity'>;

export class SprayCanLoop {
  private readonly engine: CanEngine;
  private readonly element: HTMLElement;
  private readonly mist: MistCanvas;
  private readonly motion: CanMotion;
  private color = '';
  private last = performance.now();
  private frame = 0;

  constructor(engine: CanEngine, element: HTMLElement, canvas: HTMLCanvasElement) {
    const start = sceneStore.getState();
    this.engine = engine;
    this.element = element;
    this.mist = new MistCanvas(canvas);
    this.motion = new CanMotion(
      start.width + CAN_START.offsetRight,
      start.height * CAN_START.heightRatio,
    );
    this.mist.resize(start);
  }

  start() {
    const unsubscribeScene = sceneStore.subscribe((size) => this.mist.resize(size));
    this.wake();
    const unsubscribeActivity = this.engine.onActivity(() => this.wake());
    return () => {
      cancelAnimationFrame(this.frame);
      unsubscribeActivity();
      unsubscribeScene();
    };
  }

  private wake() {
    if (this.frame !== 0) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number) => {
    const deltaSeconds = Math.min(MAX_DELTA_SECONDS, (now - this.last) / 1000);
    this.last = now;
    const scene = sceneStore.getState();
    const canWidth = canWidthFor(scene.width);
    const nozzle = this.engine.nozzle();
    const pose = this.motion.step(deltaSeconds, nozzle, canWidth, scene.height);
    if (pose.color !== this.color) {
      this.color = pose.color;
      this.element.style.setProperty('--paint', pose.color);
    }
    placeCan(this.element, pose, nozzle, canWidth);
    this.mist.draw(scene, pose, nozzle, canWidth);
    this.frame = pose.resting && !nozzle ? 0 : requestAnimationFrame(this.tick);
  };
}
