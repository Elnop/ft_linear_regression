import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';
import type { Nozzle } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';
import type { CanPose } from '@/features/graffiti/features/spray-can/SprayCanTypes.ts';

const BASE_TILT = -14;
const PARK_AFTER = 2.5;
const SHAKE = 0.6;
const GRAVITY = 2600;
const SUBSTEP = 1 / 240;

type Fall = { velocityX: number; velocityY: number; spin: number };

export class CanMotion {
  private readonly position: Vec2;
  private readonly velocity = { x: 0, y: 0 };
  private readonly aim: { x: number; y: number; velocityX: number; velocityY: number };
  private angle = BASE_TILT;
  private shake = 0;
  private idle = PARK_AFTER;
  private fall: Fall | null = null;
  private color = '';

  constructor(x: number, y: number) {
    this.position = { x, y };
    this.aim = { x, y, velocityX: 0, velocityY: 0 };
  }

  step(deltaSeconds: number, nozzle: Nozzle | null, canWidth: number, floor: number): CanPose {
    const spraying = nozzle !== null && nozzle.followable;
    if (spraying) this.chase(nozzle, canWidth, deltaSeconds);
    else this.idle += deltaSeconds;
    this.updateFall(spraying);
    this.shake = Math.max(0, this.shake - deltaSeconds);
    const rattle = this.shake > 0 ? Math.sin(this.shake * 30) * (this.shake / SHAKE) : 0;
    const restingAt = floor + canWidth * 3;
    if (this.fall) this.drop(this.fall, deltaSeconds, restingAt);
    else this.follow(deltaSeconds, spraying, rattle);
    const resting = this.fall !== null && this.position.y >= restingAt;
    return {
      x: this.position.x,
      y: this.position.y,
      angle: this.angle,
      rattle,
      spraying,
      resting,
      color: this.color,
    };
  }

  private chase(nozzle: Nozzle, canWidth: number, deltaSeconds: number) {
    this.idle = 0;
    if (nozzle.color !== this.color) {
      this.color = nozzle.color;
      this.shake = SHAKE;
    }
    const target = { x: nozzle.x + canWidth * 0.36, y: nozzle.y - canWidth * 0.1 };
    this.aimVelocity(target, canWidth, deltaSeconds);
    this.aim.x = target.x;
    this.aim.y = target.y;
  }

  private aimVelocity(target: Vec2, canWidth: number, deltaSeconds: number) {
    const { aim } = this;
    const jump = Math.hypot(target.x - aim.x, target.y - aim.y);
    if (this.fall || jump > canWidth * 0.6 || deltaSeconds === 0) {
      aim.velocityX = 0;
      aim.velocityY = 0;
      return;
    }
    const blend = Math.min(1, deltaSeconds * 12);
    aim.velocityX += ((target.x - aim.x) / deltaSeconds - aim.velocityX) * blend;
    aim.velocityY += ((target.y - aim.y) / deltaSeconds - aim.velocityY) * blend;
  }

  private updateFall(spraying: boolean) {
    if (spraying && this.fall) {
      this.land();
    } else if (!spraying && !this.fall && this.idle >= PARK_AFTER) {
      this.fall = this.startFall();
    }
  }

  private land() {
    this.fall = null;
    this.velocity.x = 0;
    this.velocity.y = 0;
    this.angle = BASE_TILT + ((((this.angle - BASE_TILT + 180) % 360) + 360) % 360) - 180;
  }

  private startFall(): Fall {
    return {
      velocityX: this.velocity.x * 0.3 + (Math.random() - 0.5) * 80,
      velocityY: -180,
      spin: (Math.random() < 0.5 ? -1 : 1) * (140 + Math.random() * 120),
    };
  }

  private drop(fall: Fall, deltaSeconds: number, restingAt: number) {
    if (this.position.y >= restingAt) return;
    fall.velocityY += GRAVITY * deltaSeconds;
    this.position.x += fall.velocityX * deltaSeconds;
    this.position.y += fall.velocityY * deltaSeconds;
    this.angle += fall.spin * deltaSeconds;
  }

  private follow(deltaSeconds: number, spraying: boolean, rattle: number) {
    const frequency = spraying ? 26 : 14;
    const feed = spraying ? 1 : 0;
    for (let remaining = deltaSeconds; remaining > 1e-6; remaining -= SUBSTEP) {
      this.integrate(frequency, feed, Math.min(SUBSTEP, remaining));
    }
    const tilt = BASE_TILT + Math.max(-8, Math.min(8, this.velocity.x * 0.008)) + rattle * 6;
    this.angle += (tilt - this.angle) * Math.min(1, deltaSeconds * 6);
  }

  private integrate(frequency: number, feed: number, substep: number) {
    const { position, velocity, aim } = this;
    velocity.x +=
      (frequency * frequency * (aim.x - position.x) +
        2 * frequency * (aim.velocityX * feed - velocity.x)) *
      substep;
    velocity.y +=
      (frequency * frequency * (aim.y - position.y) +
        2 * frequency * (aim.velocityY * feed - velocity.y)) *
      substep;
    position.x += velocity.x * substep;
    position.y += velocity.y * substep;
  }
}
