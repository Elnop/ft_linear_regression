import { makeTexture } from '@/features/graffiti/features/canvas/lib/makeTexture.ts';
import type {
  GpuLayer,
  PixelSource,
} from '@/features/graffiti/features/canvas/types/RendererTypes.ts';
import type {
  CellRectangle,
  Layer,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';

export class LayerTextures {
  private readonly gl: WebGL2RenderingContext;
  private readonly gpu = new Map<number, GpuLayer>();

  constructor(gl: WebGL2RenderingContext) {
    this.gl = gl;
  }

  sync(layer: Layer): GpuLayer {
    const { gl } = this;
    const textures = this.texturesFor(layer);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    this.uploadFilm(layer, textures);
    this.uploadMist(layer, textures);
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0);
    gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0);
    gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
    return textures;
  }

  release(layer: Layer): void {
    const textures = this.gpu.get(layer.id);
    if (!textures) return;
    this.free(textures);
    this.gpu.delete(layer.id);
  }

  destroy(): void {
    for (const textures of this.gpu.values()) this.free(textures);
    this.gpu.clear();
  }

  private texturesFor(layer: Layer): GpuLayer {
    const existing = this.gpu.get(layer.id);
    if (existing) return existing;
    const created = {
      film: makeTexture(this.gl, this.gl.R16F, layer.filmWidth, layer.filmHeight),
      pool: makeTexture(this.gl, this.gl.R16F, layer.filmWidth, layer.filmHeight),
      mist: makeTexture(this.gl, this.gl.R8, layer.mistWidth, layer.mistHeight),
    };
    this.gpu.set(layer.id, created);
    return created;
  }

  private uploadFilm(layer: Layer, textures: GpuLayer): void {
    if (layer.filmDirty.empty) return;
    const dirty = layer.filmDirty;
    const clamped = {
      x0: Math.max(0, dirty.x0),
      y0: Math.max(0, dirty.y0),
      x1: Math.min(layer.filmWidth - 1, dirty.x1),
      y1: Math.min(layer.filmHeight - 1, dirty.y1),
    };
    this.upload(textures.film, clamped, {
      stride: layer.filmWidth,
      type: this.gl.FLOAT,
      data: layer.film,
    });
    this.upload(textures.pool, clamped, {
      stride: layer.filmWidth,
      type: this.gl.FLOAT,
      data: layer.pooled,
    });
    dirty.reset();
  }

  private uploadMist(layer: Layer, textures: GpuLayer): void {
    if (layer.mistDirty.empty) return;
    this.upload(textures.mist, layer.mistDirty, {
      stride: layer.mistWidth,
      type: this.gl.UNSIGNED_BYTE,
      data: layer.mist,
    });
    layer.mistDirty.reset();
  }

  private upload(texture: WebGLTexture, rectangle: CellRectangle, source: PixelSource): void {
    const { gl } = this;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, source.stride);
    gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, rectangle.x0);
    gl.pixelStorei(gl.UNPACK_SKIP_ROWS, rectangle.y0);
    gl.texSubImage2D(
      gl.TEXTURE_2D,
      0,
      rectangle.x0,
      rectangle.y0,
      rectangle.x1 - rectangle.x0 + 1,
      rectangle.y1 - rectangle.y0 + 1,
      gl.RED,
      source.type,
      source.data,
    );
  }

  private free(textures: GpuLayer): void {
    this.gl.deleteTexture(textures.film);
    this.gl.deleteTexture(textures.pool);
    this.gl.deleteTexture(textures.mist);
  }
}
