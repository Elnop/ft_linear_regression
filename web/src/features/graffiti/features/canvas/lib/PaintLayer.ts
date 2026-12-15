import { anchoredRectangle } from '@/features/graffiti/features/canvas/lib/anchoredRectangle.ts';
import { DirtyRectangle } from '@/features/graffiti/features/canvas/lib/DirtyRectangle.ts';
import { FilmSeeder } from '@/features/graffiti/features/canvas/lib/FilmSeeder.ts';
import { filmGrid } from '@/features/graffiti/features/canvas/lib/filmGrid.ts';
import { FilmStorage } from '@/features/graffiti/features/canvas/lib/FilmStorage.ts';
import { hexToRgb } from '@/features/graffiti/features/canvas/lib/hexToRgb.ts';
import { MistFootprint } from '@/features/graffiti/features/canvas/lib/MistFootprint.ts';
import { SplatFootprint } from '@/features/graffiti/features/canvas/lib/SplatFootprint.ts';
import { FILM_SCALE } from '@/features/graffiti/features/canvas/configs/LayerConfig.ts';
import type { Roughness } from '@/features/graffiti/features/canvas/types/RoughnessTypes.ts';
import { DRY_GLOSS } from '@/features/graffiti/shared/features/paint-engine/FlowConfig.ts';
import type { Rgb } from '@/features/graffiti/shared/features/paint-engine/types/ColorTypes.ts';
import type {
  Anchor,
  Layer,
  LayerOptions,
  Regions,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';

const CELL = 1 / FILM_SCALE;

let nextId = 1;

export class PaintLayer extends FilmStorage implements Layer {
  readonly id = nextId++;
  readonly hex: string;
  readonly color: Rgb;
  readonly z: number;
  readonly anchor: Anchor | undefined;
  shown: Rectangle;
  opacity: number;
  gray = 0;
  readonly active = new DirtyRectangle();
  readonly filmDirty = new DirtyRectangle();
  readonly mistDirty = new DirtyRectangle();
  gloss = 1;

  constructor(
    { bounds, color, opacity = 1, z = 0, anchor }: LayerOptions & { bounds: Rectangle },
    roughness: Roughness,
  ) {
    super(filmGrid(bounds));
    this.hex = color;
    this.color = hexToRgb(color);
    this.z = z;
    this.anchor = anchor;
    this.shown = this.bounds;
    this.opacity = opacity;
    new FilmSeeder(this, roughness, this.id).seed();
  }

  depositFilm(pointX: number, pointY: number, mass: number): void {
    const filmX = (pointX - this.bounds.x) / CELL - 0.5;
    const filmY = (pointY - this.bounds.y) / CELL - 0.5;
    if (this.outsideFilm(filmX, filmY)) return;
    this.addBilinear(filmX, filmY, mass / (CELL * CELL));
  }

  depositSplat(pointX: number, pointY: number, radius: number, mass: number): void {
    const footprint = new SplatFootprint(
      {
        x: (pointX - this.bounds.x) / CELL - 0.5,
        y: (pointY - this.bounds.y) / CELL - 0.5,
        radius: radius / CELL,
      },
      this,
    );
    if (footprint.empty) return;
    const total = footprint.totalWeight();
    if (total === 0) return;
    this.spreadSplat(footprint, mass / (CELL * CELL) / total);
    this.active.grow(footprint.x0, footprint.y0, footprint.x1, footprint.y1);
    this.filmDirty.grow(footprint.x0, footprint.y0, footprint.x1, footprint.y1);
  }

  depositMist(pointX: number, pointY: number, amount: number, radius: number): void {
    const footprint = new MistFootprint(
      { x: pointX - this.bounds.x, y: pointY - this.bounds.y, radius },
      this,
    );
    if (footprint.empty) return;
    this.paintMist(footprint, amount * Math.min(1, radius / 0.5) ** 2);
    this.mistDirty.grow(footprint.x0, footprint.y0, footprint.x1, footprint.y1);
  }

  private outsideFilm(filmX: number, filmY: number): boolean {
    const cellX = Math.floor(filmX);
    const cellY = Math.floor(filmY);
    return cellX < 0 || cellY < 0 || cellX >= this.filmWidth - 1 || cellY >= this.filmHeight - 1;
  }

  private addBilinear(filmX: number, filmY: number, density: number): void {
    const cellX = Math.floor(filmX);
    const cellY = Math.floor(filmY);
    const fractionX = filmX - cellX;
    const fractionY = filmY - cellY;
    const k = cellY * this.filmWidth + cellX;
    this.add(k, density * (1 - fractionX) * (1 - fractionY));
    this.add(k + 1, density * fractionX * (1 - fractionY));
    this.add(k + this.filmWidth, density * (1 - fractionX) * fractionY);
    this.add(k + this.filmWidth + 1, density * fractionX * fractionY);
    this.active.grow(cellX, cellY, cellX + 1, cellY + 1);
    this.filmDirty.grow(cellX, cellY, cellX + 1, cellY + 1);
  }

  private spreadSplat(footprint: SplatFootprint, density: number): void {
    for (let y = footprint.y0; y <= footprint.y1; y++) {
      for (let x = footprint.x0; x <= footprint.x1; x++) {
        const distanceSquared = footprint.distanceSquared(x, y);
        if (distanceSquared >= 1) continue;
        this.add(y * this.filmWidth + x, density * (1 - distanceSquared));
      }
    }
  }

  private paintMist(footprint: MistFootprint, strength: number): void {
    for (let y = footprint.y0; y <= footprint.y1; y++) {
      for (let x = footprint.x0; x <= footprint.x1; x++) {
        const coverage = footprint.coverage(x, y);
        if (coverage <= 0) continue;
        const k = y * this.mistWidth + x;
        this.mist[k] = Math.min(255, this.mist[k] + strength * coverage);
      }
    }
  }

  private add(index: number, mass: number): void {
    this.film[index] += mass;
    this.wetMass[index] += mass;
  }

  follow(regions: Regions): void {
    this.shown = this.anchor
      ? anchoredRectangle(this.bounds, this.anchor, regions[this.anchor.region])
      : this.bounds;
  }

  shownColor(): Rgb {
    const [red, green, blue] = this.color;
    const mix = (channel: number) => channel + (0.5 - channel) * this.gray;
    return [mix(red), mix(green), mix(blue)];
  }

  get wet(): boolean {
    return !this.active.empty;
  }

  dry(): void {
    this.wetMass.fill(0);
    this.active.reset();
    this.gloss = DRY_GLOSS;
  }
}
